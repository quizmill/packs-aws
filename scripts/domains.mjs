#!/usr/bin/env node
// Make sure every pack in PACKS is served at https://<directory>.quizmill.dev:
// the name is a custom domain of the pack's Cloudflare Pages project, and a
// proxied CNAME for it points at the project's pages.dev address.
//
//   PACKS='[{"dir":"aws-saa","project":"aws-saa"}]' node scripts/domains.mjs
//
// PACKS is the output of scripts/plan.mjs. The domain is always the
// directory name; `project` is the Pages project (deploy.json override, else
// the directory).
//
// Safe to run on every deploy. A domain that is attached and active costs
// one read and nothing else. DNS is only looked at while a domain is not
// active yet, and a record that already exists under the name is left as it
// is, whatever it points at.
//
// This never fails the deploy: anything that goes wrong is a `::warning::`
// in the run, naming the token permission to add when that is the cause, and
// the exit code is 0. The token is only ever sent in the Authorization
// header and is never printed.
//
// Token permissions (CLOUDFLARE_API_TOKEN):
//   Account · Cloudflare Pages · Edit     attach the domain
//   Zone · Zone · Read   on quizmill.dev  look up the zone
//   Zone · DNS · Edit    on quizmill.dev  create the CNAME

const ZONE = 'quizmill.dev';
const API = 'https://api.cloudflare.com/client/v4';
const PAGES_EDIT = '"Account · Cloudflare Pages · Edit"';
const ZONE_READ = `"Zone · Zone · Read" on ${ZONE}`;
const DNS_EDIT = `"Zone · DNS · Edit" on ${ZONE}`;

const token = process.env.CLOUDFLARE_API_TOKEN;
const account = process.env.CLOUDFLARE_ACCOUNT_ID;

// A workflow command is one line; API messages are folded onto it.
const warn = (message) => console.log(`::warning title=Custom domain::${String(message).replace(/\s+/g, ' ')}`);

// One API call. Never throws: a network error or a non-JSON body comes back
// as { ok: false } like any API error.
async function cf(method, path, body) {
  try {
    const res = await fetch(`${API}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = await res.json().catch(() => null);
    const errors = json?.errors ?? [];
    return {
      ok: res.ok && json?.success === true,
      status: res.status,
      result: json?.result,
      // 401/403, or Cloudflare's "Authentication error" (10000) / "Unauthorized" (9109) codes.
      denied: res.status === 401 || res.status === 403 || errors.some((e) => e.code === 10000 || e.code === 9109),
      message: errors.map((e) => `${e.message} (${e.code})`).join('; ') || `HTTP ${res.status}`,
    };
  } catch (err) {
    return { ok: false, status: 0, denied: false, message: err.message };
  }
}

// The quizmill.dev zone id, looked up once and only if a record is needed.
// null when the token cannot see the zone.
let zone;
async function zoneId() {
  if (zone !== undefined) return zone;
  const res = await cf('GET', `/zones?name=${ZONE}`);
  zone = res.ok ? (res.result?.[0]?.id ?? null) : null;
  if (!zone) {
    warn(
      res.ok || res.denied
        ? `The deploy token cannot see the ${ZONE} zone, so DNS records were not checked. Add ${ZONE_READ} and ${DNS_EDIT} to CLOUDFLARE_API_TOKEN.`
        : `Could not look up the ${ZONE} zone: ${res.message}`,
    );
  }
  return zone;
}

// A proxied CNAME <domain> -> <project's pages.dev address>, created only if
// no record of any type exists under the name. Returns true when it made one.
async function ensureRecord(domain, project) {
  const id = await zoneId();
  if (!id) return false;

  const existing = await cf('GET', `/zones/${id}/dns_records?name.exact=${domain}`);
  if (!existing.ok) {
    warn(
      existing.denied
        ? `The deploy token cannot read DNS records in ${ZONE}, so ${domain} has no record yet. Add ${DNS_EDIT} to CLOUDFLARE_API_TOKEN.`
        : `Could not read the DNS records for ${domain}: ${existing.message}`,
    );
    return false;
  }
  if (existing.result.length > 0) {
    const [r] = existing.result;
    console.log(`${domain}: DNS record exists (${r.type} -> ${r.content}), left as it is`);
    return false;
  }

  // The project's pages.dev address is <project>.pages.dev unless that name
  // was taken when the project was made, so ask.
  const info = await cf('GET', `/accounts/${account}/pages/projects/${project}`);
  const target = info.result?.subdomain ?? `${project}.pages.dev`;

  const created = await cf('POST', `/zones/${id}/dns_records`, {
    type: 'CNAME',
    name: domain,
    content: target,
    proxied: true,
    ttl: 1, // automatic
    comment: 'Pack app on Cloudflare Pages (packs-aws deploy workflow)',
  });
  if (created.ok) {
    console.log(`${domain}: created proxied CNAME -> ${target}`);
    return true;
  }
  // Someone else made it between the read and the write: fine.
  if (/already exists/i.test(created.message)) {
    console.log(`${domain}: DNS record exists, left as it is`);
    return false;
  }
  warn(
    created.denied
      ? `The deploy token cannot create DNS records in ${ZONE}, so ${domain} does not resolve yet. Add ${DNS_EDIT} to CLOUDFLARE_API_TOKEN, or add a proxied CNAME ${domain} -> ${target} by hand.`
      : `Could not create the CNAME ${domain} -> ${target}: ${created.message}`,
  );
  return false;
}

async function ensureDomain({ dir, project }) {
  const domain = `${dir}.${ZONE}`;
  const path = `/accounts/${account}/pages/projects/${project}/domains`;

  let current = await cf('GET', `${path}/${domain}`);
  if (current.ok) {
    console.log(`${domain}: attached to Pages project ${project} (${current.result?.status})`);
  } else if (current.denied) {
    warn(`The deploy token cannot read the custom domains of Pages project ${project}. Add ${PAGES_EDIT} to CLOUDFLARE_API_TOKEN.`);
    return;
  } else {
    // Not attached to this project (a 404), or the read failed some other
    // way: attaching tells which. A refusal here is reported as Cloudflare
    // words it, e.g. when the name belongs to another project.
    const added = await cf('POST', path, { name: domain });
    if (added.ok) {
      console.log(`${domain}: attached to Pages project ${project}`);
      current = added;
    } else {
      warn(
        added.denied
          ? `The deploy token cannot attach ${domain} to Pages project ${project}. Add ${PAGES_EDIT} to CLOUDFLARE_API_TOKEN.`
          : `Could not attach ${domain} to Pages project ${project}: ${added.message}`,
      );
      return;
    }
  }

  // An active domain already resolves; nothing to do in DNS.
  if (current.ok && current.result?.status === 'active') return;

  // Attaching through the API does not add the DNS record (the dashboard
  // does that as part of its own flow), so make sure one exists.
  if (await ensureRecord(domain, project)) {
    // Ask Pages to look again now, rather than on its own schedule.
    await cf('PATCH', `${path}/${domain}`);
  }
}

async function main() {
  if (!token || !account) {
    warn('CLOUDFLARE_API_TOKEN or CLOUDFLARE_ACCOUNT_ID is not set; custom domains were not checked.');
    return;
  }
  for (const pack of JSON.parse(process.env.PACKS ?? '[]')) {
    try {
      await ensureDomain(pack);
    } catch (err) {
      warn(`${pack.dir}.${ZONE}: ${err.message}`);
    }
  }
}

main()
  .catch((err) => warn(err.message))
  .finally(() => {
    process.exitCode = 0;
  });
