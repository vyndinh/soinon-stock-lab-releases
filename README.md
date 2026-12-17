# Soinon Stock Lab Releases

This is the public, binary-only release repository for **Soinon Stock Lab**
(`vnt`), a local-first terminal workbench for stock-market research.
The application source repository is private and no public source-code license
is granted here.

[Download RC12](https://github.com/vyndinh/soinon-stock-lab-releases/releases/tag/v0.2.0-rc.12), an unsigned prerelease for limited testing.
Verify your archive against `checksums.txt` on the release page.
**Upgrading from RC9 or RC10?** [Back up your database before opening RC12](docs/user-guide/upgrades/rc12.md#before-upgrading).
The upgrade changes the database from schema 79 to 80.

Read the [RC12 guide](docs/user-guide/upgrades/rc12.md) for Strategy preview, paper trading,
[AI spending limits and repeat approvals](docs/user-guide/safety-and-data.md#free-evidence-and-paid-requests).
New here? Try [your first 15 minutes](docs/user-guide/getting-started.md) and [your first paper trade](docs/user-guide/first-paper-trade.md).
The [illustrated user guide](docs/user-guide/README.md) covers the current version and links to archived walkthroughs.
Run `vnt version` before using model features. Some [RC9 and RC10 shortcuts](docs/user-guide/safety-and-data.md#shortcuts-that-can-send-immediately)
can send a paid request immediately.

## Download website

Check the version on the [download site](https://vyndinh.github.io/soinon-stock-lab-releases/).
If it shows an earlier version, use the RC12 release link above.
Only download archives from this repository’s releases.

## Policies and notices

Free prerelease use is governed by the effective
[binary-use terms](TERMS.md). Open-source component attribution, licenses, and
the bundled-asset inventory are published in
[third-party notices](THIRD_PARTY_NOTICES.md). These policy links are live
before the first release; their presence does not mean a binary has been
published.

## Support

Use [public Issues](https://github.com/vyndinh/soinon-stock-lab-releases/issues)
for installation problems and reproducible application defects. Read
[SUPPORT.md](SUPPORT.md) before posting and remove private data from diagnostics.

Do not report vulnerabilities publicly. Use the repository Security tab's
private **Report a vulnerability** action and follow [SECURITY.md](SECURITY.md).

## Product boundaries

- Soinon Stock Lab is research software, not investment, financial, legal, or
  tax advice.
- Public/no-key market and news feeds may be delayed, incomplete, unavailable,
  or changed by their providers.
- The application does not place real broker orders or request broker
  credentials.
- Product data is local-first and telemetry is off by default.
- A binary is supported only when its release notes record the relevant
  platform verification.

## Release integrity

Official artifacts will use immutable version tags. Published files will never
be silently replaced at the same URL. Verify the archive against the release's
`checksums.txt` before installation. Revoked versions will be identified in the
release metadata and release notes.
