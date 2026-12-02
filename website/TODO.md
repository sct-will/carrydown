# To do

Indexing was turned on at launch on 1 December 2026. Still open, both manual steps for the owner: submit the sitemap and verify the domain in Search Console.

Details:

- `INDEXING_ENABLED` is in `site.config.mjs` and is true. One flag drives the robots meta tag and `robots.txt`. While it is true, no page has the `noindex, nofollow` tag and `robots.txt` says `Allow: /` with the sitemap line. Setting it to false puts the tag back on every page and writes `Disallow: /`.
- The sitemap is `sitemap-index.xml` in the site root. Submit it in Search Console.
- Verify the domain in Search Console with a DNS TXT record at the registrar. See `docs-setup.md` for the other DNS records.
