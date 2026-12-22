# signetroom-mcp

Zero-dependency stdio JSON-RPC 2.0 MCP server for B2B SaaS engineering teams and AI coding assistants.

> **Disclaimer:** Technical evidence tooling only. SignetRoom is **not** an AICPA/ISO auditor, **not** legal counsel, and **not** SOC 2 or ISO 27001 certification.

## Exposed Tools
1. `check_trust_posture` — Live keyless check via `GET https://signetroom.com/api/check?domain=&ref=mcp`
2. `generate_subprocessor_rss` — Deterministic GDPR Article 28 RSS 2.0 XML builder
3. `get_trust_center_checklist` — Stage-specific B2B Trust Center launch checklist (`pre-soc2`, `soc2`, `enterprise`)

## Usage
```json
{
  "mcpServers": {
    "signetroom": {
      "command": "npx",
      "args": ["-y", "signetroom-mcp"]
    }
  }
}
```

## Live Research & Free Browser Tools

- **2026 Primary Research:** [B2B SaaS Trust Center Index](https://signetroom.com/benchmarks/b2b-trust-center-index) — Across 75 B2B SaaS vendors, **62.7%** operate a public Trust Center and **69.3%** publish an RFC 9116 `/.well-known/security.txt` file.
- **Free Browser Utilities:**
  - [RFC 9116 security.txt Generator](https://signetroom.com/tools/security-txt-generator) — Generate a spec-compliant `/.well-known/security.txt` with expiration and PGP fields.
  - [Subprocessor List Diff Tool](https://signetroom.com/tools/subprocessor-diff) — Compare GDPR Art. 28 vendor subprocessor lists and produce clean change summaries.
- **Live Keyless Scanner:** [signetroom.com](https://signetroom.com) — Instant B2B Trust Posture verification across TLS, HSTS, CSP, DMARC, CAA, DNSSEC, and `security.txt`.
