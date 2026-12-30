# Security Policy

Thank you for helping keep **IPKB.in** safe.

## Reporting a Vulnerability or Unsafe Listing

Please **do not** open a public GitHub issue for security vulnerabilities.

Instead, report privately via either:

- **Email:** [legal@ipkb.in](mailto:legal@ipkb.in?subject=IPKB%20Security%20Report) *(include `IPKB Security Report` in the subject)*
- **GitHub Private Security Advisory:** `Security → Advisories → Report a vulnerability` on [github.com/pkbehera-dev/ipkb.in](https://github.com/pkbehera-dev/ipkb.in)

## In Scope

- Vulnerabilities on `https://ipkb.in` (XSS, injection, header/config issues)
- Malicious or compromised links listed in `docs/directory/data/*.yaml`
- Unsafe or obfuscated commands in `docs/guides/**/*.md`
- GitHub Actions workflow issues (`.github/workflows/`)
- Security issues in IPKB.in's own open-source apps (e.g., [Money Manager](https://github.com/pkbehera-dev/Money-manager))

## Out of Scope

- Third-party websites or software linked from the Directory (report those directly to their respective maintainers; let us know if a listing should be removed or flagged)
- Missing non-critical headers or theoretical issues with no realistic impact
- Spam, social engineering, or automated volumetric DoS testing

## Response Expectations

- **Acknowledgement:** Within **72 hours**
- **Triage & fix:** As soon as verified (unsafe directory links or commands are removed promptly)

## Safe Harbor

Good-faith security research that respects user privacy, avoids destructive testing, and follows this policy is welcomed and appreciated.
