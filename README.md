# dev.iptc.org

The developer landing page for IPTC standards: for each standard, links to its Confluence space, its
iptc.org/std/ specifications and schemas, its GitHub repositories and its discussion list.

It replaces the old EditMe wiki, whose content moved to Confluence (iptc.atlassian.net) in December 2026.

## Editing

The standards and their links are in [`src/data/standards.ts`](src/data/standards.ts). The page layout is in
`src/pages/index.astro` and `src/components/StandardCard.astro`.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

Pushing to `main` deploys the site (`.github/workflows/deploy.yml`).

## What is not here

- **Redirects from old wiki URLs** (604 of them, e.g. `/rNews` → its Confluence page) are answered by a CloudFront
  Function before a request reaches this site. Their source is `terraform/dev-iptc-redirects.tsv` in the
  `iptc.org-server` repo; edit it there and run `terraform apply`.
- **Hosting**: S3 bucket `iptc-dev-iptc-org-site` behind a CloudFront distribution, both in `iptc.org-server`
  (`terraform/dev-iptc-site.tf`), together with the IAM role the deploy job assumes.
