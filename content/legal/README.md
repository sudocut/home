# Legal documents

`content/legal/<locale>/terms.md` → `/<locale>/terms`
`content/legal/<locale>/privacy.md` → `/<locale>/privacy`

The markdown file is the source document; `src/content/docs.ts` parses it. (The
product help library that shared this parser was removed in the lab
reorganisation of 2026-12, so its authoring notes now live here.)

1. **The slugs are fixed.** There is no index page and no `generateStaticParams`;
   `app/[locale]/terms` and `app/[locale]/privacy` name their file directly.
   These URLs are recorded outside this repository — the Google OAuth consent
   screen stores both, and `sudocut/web` links to them — so they are not free to
   move. Adding a third legal document means adding a third route on purpose.
2. **English is the authority.** The Korean files are translations of the English
   ones and say so in their opening lines; for Korean users the Korean text is
   what applies. Change one and change the other in the same commit, or the two
   versions promise different things.

Bump `updated:` whenever the text changes materially — the pages print it, and
since 2026-12 both documents say that a change takes effect on the date shown
and never before it is posted. They no longer promise an email: the founders
decided (2026-12) that there is no email announcement.

## Frontmatter

```markdown
---
title: Terms of Service
summary: One line, used as the page's meta description.
order: 1
updated: 2026-12-11
---
```

`title` is the page's `<h1>`, so start body headings at `##`. `updated` is
`YYYY-MM-DD` and is shown verbatim. Values may be quoted. This is a deliberate
subset of YAML: one `key: value` per line, no nesting, no lists.

## Markdown

CommonMark plus GitHub tables, strikethrough and task lists (`remark-gfm`). Raw
HTML is **not** rendered; it is escaped — so an HTML comment shows up as text.

Links to the other legal document are locale-absolute: `[Privacy Policy](/en/privacy)`.

`remark-gfm` autolinks any bare literal starting `www.`, and it takes the rest of
the run with it — `**www.example.com**` becomes a link whose href includes the
closing asterisks, and in Korean the attached particle too. Write such domains as
an explicit `[text](url)` link.
