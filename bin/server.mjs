#!/usr/bin/env node
/**
 * signetroom-mcp v0.1.0 (MIT, zero dependencies, Node >=18)
 * Stdio JSON-RPC 2.0 Model Context Protocol server.
 * Tools:
 *   1. check_trust_posture        -> GET https://signetroom.com/api/check?domain=&ref=mcp
 *   2. generate_subprocessor_rss  -> Deterministic GDPR Art. 28 RSS 2.0 XML generator (offline)
 *   3. get_trust_center_checklist -> Deterministic B2B Trust Room readiness checklist (offline)
 */

import readline from "node:readline";

const VERSION = "0.1.0";
const API_URL = process.env.SIGNETROOM_API_URL || "https://signetroom.com/api/check";
const DISCLAIMER = "Technical evidence tooling only. SignetRoom is not an AICPA/ISO auditor, legal counsel, or SOC 2 / ISO 27001 certification.";

const TOOLS = [
  {
    name: "check_trust_posture",
    description: "Run a live keyless cryptographic posture check on any B2B domain (TLS, HSTS, CSP, SPF, DMARC, CAA, DNSSEC, security.txt) via signetroom.com/api/check.",
    inputSchema: {
      type: "object",
      properties: {
        domain: { type: "string", description: "Target domain, e.g. acme.com" },
      },
      required: ["domain"],
    },
  },
  {
    name: "generate_subprocessor_rss",
    description: "Generate a valid RSS 2.0 XML GDPR Article 28 subprocessor change feed from a structured vendor list.",
    inputSchema: {
      type: "object",
      properties: {
        company: { type: "string", description: "Company name" },
        trustRoomUrl: { type: "string", description: "Public Trust Room URL, e.g. https://trust.acme.com" },
        objectionEmail: { type: "string", description: "Privacy objection email, e.g. privacy@acme.com" },
        noticeDays: { type: "number", description: "Contractual prior notice days (default 30)" },
        subprocessors: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string" },
              purpose: { type: "string" },
              region: { type: "string" },
              effectiveDate: { type: "string" },
            },
            required: ["name", "purpose"],
          },
        },
      },
      required: ["company", "trustRoomUrl", "subprocessors"],
    },
  },
  {
    name: "get_trust_center_checklist",
    description: "Return a structured B2B Customer Trust Center launch checklist tailored to company stage (pre-soc2, soc2, enterprise).",
    inputSchema: {
      type: "object",
      properties: {
        stage: { type: "string", enum: ["pre-soc2", "soc2", "enterprise"], description: "Company compliance stage" },
      },
    },
  },
];

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildRss(args) {
  const company = args.company || "Company";
  const baseUrl = (args.trustRoomUrl || "https://signetroom.com").replace(/\/$/, "");
  const objection = args.objectionEmail || "privacy@example.com";
  const noticeDays = Number(args.noticeDays) || 30;
  const nowRfc = new Date().toUTCString();
  const list = Array.isArray(args.subprocessors) ? args.subprocessors : [];

  const items = list
    .map((s, idx) => {
      const slug = String(s.name || `vendor-${idx}`).toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const eff = s.effectiveDate || new Date().toISOString().slice(0, 10);
      return `    <item>
      <title>Authorized Subprocessor: ${escapeXml(s.name)} (${escapeXml(s.purpose)})</title>
      <link>${escapeXml(baseUrl)}#subprocessors</link>
      <guid isPermaLink="false">subprocessor-${escapeXml(slug)}-${escapeXml(eff)}</guid>
      <pubDate>${nowRfc}</pubDate>
      <description>Entity: ${escapeXml(s.name)} | Purpose: ${escapeXml(s.purpose)} | Region: ${escapeXml(s.region || "Global")} | Effective: ${escapeXml(eff)} | Objections: ${escapeXml(objection)}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(company)} — Authorized Subprocessor Change Log</title>
    <link>${escapeXml(baseUrl)}</link>
    <description>GDPR Article 28 subprocessor change notifications (${noticeDays}-day contractual notice).</description>
    <language>en-us</language>
    <lastBuildDate>${nowRfc}</lastBuildDate>
    <atom:link href="${escapeXml(baseUrl)}/subprocessors.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;
}

function buildChecklist(stage = "soc2") {
  const base = [
    "Verify live cryptographic posture: TLS, HSTS, CSP, X-Frame-Options, SPF, DMARC, CAA, DNSSEC, /.well-known/security.txt",
    "Publish public security overview, encryption-at-rest/in-transit summary, and architecture diagram",
    "Publish GDPR Article 28 subprocessor registry with RSS/JSON change feed and objection contact",
    "Configure counsel-approved clickwrap NDA text with immutable SHA-256 acceptance receipts",
    "Embed live cryptographic SVG Trust Badge (/badge/:slug.svg) on pricing and /security pages",
  ];
  if (stage === "pre-soc2") {
    base.push("Upload pen-test executive summary, DPA template, and SOC 2 readiness letter behind clickwrap NDA");
  } else if (stage === "soc2") {
    base.push("Upload SOC 2 Type I/II PDF and completed SIG-Lite / CAIQ-Lite Q&A vault export behind clickwrap NDA");
    base.push("Map custom domain trust.company.com via CNAME");
  } else {
    base.push("Configure multi-product Trust Rooms, domain auto-approval allowlists, and SIEM/webhook audit log export");
    base.push("Enable daily automated upstream subprocessor diff monitoring");
  }
  return { stage, checklist: base, launchUrl: "https://signetroom.com", disclaimer: DISCLAIMER };
}

async function handleToolCall(name, args = {}) {
  if (name === "check_trust_posture") {
    const clean = String(args.domain || "").replace(/^https?:\/\//, "").split("/")[0].toLowerCase();
    if (!clean || !clean.includes(".")) {
      return { isError: true, content: [{ type: "text", text: "Invalid domain parameter." }] };
    }
    const url = new URL(API_URL);
    url.searchParams.set("domain", clean);
    url.searchParams.set("ref", "mcp");
    const res = await fetch(url.toString(), {
      headers: { accept: "application/json", "user-agent": `signetroom-mcp/${VERSION}` },
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) {
      return { isError: true, content: [{ type: "text", text: `API returned HTTP ${res.status}` }] };
    }
    const data = await res.json();
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }

  if (name === "generate_subprocessor_rss") {
    const xml = buildRss(args);
    return { content: [{ type: "text", text: xml }] };
  }

  if (name === "get_trust_center_checklist") {
    const result = buildChecklist(args.stage || "soc2");
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }

  return { isError: true, content: [{ type: "text", text: `Unknown tool: ${name}` }] };
}

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    return;
  }

  const { id, method, params } = req;
  if (method === "notifications/initialized") return;

  try {
    if (method === "initialize") {
      send({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "signetroom-mcp", version: VERSION },
        },
      });
    } else if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    } else if (method === "tools/call") {
      const result = await handleToolCall(params?.name, params?.arguments);
      send({ jsonrpc: "2.0", id, result });
    } else {
      send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
  } catch (err) {
    send({ jsonrpc: "2.0", id, error: { code: -32603, message: err?.message || String(err) } });
  }
});
