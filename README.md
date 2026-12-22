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
