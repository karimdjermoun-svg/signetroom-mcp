# signetroom-mcp

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-karimdjermoun-svg-signetroom-mcp-0c4a71b2/badge.svg)](https://www.tensorblock.co/mcp/servers/github-karimdjermoun-svg-signetroom-mcp-0c4a71b2)

<!-- live-badge-marketplace-mesh -->
[![SignetRoom Live Trust Badge](https://signetroom.com/badge/signetroom.com.svg)](https://signetroom.com/badges) [![GitHub Marketplace](https://img.shields.io/badge/GitHub%20Marketplace-SignetRoom%20Crypto%20Posture%20Action-2088FF?logo=githubactions&logoColor=white)](https://github.com/marketplace/actions/signetroom-cryptographic-posture-check)

> **Embed your own live badge:** [Generate a free SVG trust badge at signetroom.com/badges](https://signetroom.com/badges) · **CI/CD Gate:** [Install from GitHub Marketplace](https://github.com/marketplace/actions/signetroom-cryptographic-posture-check)
<!-- /live-badge-marketplace-mesh -->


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

## Run in CI + Live Badge

Use the matching [signetroom-cli GitHub Action](https://github.com/karimdjermoun-svg/signetroom-cli) to gate CI, and this MCP server (`npx -y signetroom-mcp`) to run the same checks from Cursor, Claude Code, or Windsurf:

```yaml
name: SignetRoom Cryptographic Posture Check
on: [push, pull_request]
jobs:
  signetroom:
    runs-on: ubuntu-latest
    steps:
      - uses: karimdjermoun-svg/signetroom-cli@v0.1.0
        with:
          domain: acme.com
          min-score: "80"
```

Show a live badge in your README (the image shows the latest stored result for that target, or 'Check Score' if none is stored yet):

```markdown
[![SignetRoom trust posture rating](https://signetroom.com/badge/signetroom.svg?size=micro)](https://signetroom.com/t/signetroom)
```

Create your own badge at [signetroom.com/badges](https://signetroom.com/badges). SignetRoom is a technical posture check, not an AICPA/ISO auditor, not legal counsel, and not SOC 2 or ISO 27001 certification (see disclaimer above).

## Live Research & Free Browser Tools

- **2026 Primary Research:** [B2B SaaS Trust Center Index](https://signetroom.com/benchmarks/b2b-trust-center-index) — Across 75 B2B SaaS vendors, **62.7%** operate a public Trust Center and **69.3%** publish an RFC 9116 `/.well-known/security.txt` file.
- **Free Browser Utilities:**
  - [RFC 9116 security.txt Generator](https://signetroom.com/tools/security-txt-generator) — Generate a spec-compliant `/.well-known/security.txt` with expiration and PGP fields.
  - [Subprocessor List Diff Tool](https://signetroom.com/tools/subprocessor-diff) — Compare GDPR Art. 28 vendor subprocessor lists and produce clean change summaries.
- **Live Keyless Scanner:** [signetroom.com](https://signetroom.com) — Instant B2B Trust Posture verification across TLS, HSTS, CSP, DMARC, CAA, DNSSEC, and `security.txt`.
