# Publishing to the Emrickscents Journal

Each post is a Markdown file in `src/content/journal`. Add one file per article; its filename becomes the URL. For example, `summer-scents.md` is published at `/journal/summer-scents` after deployment.

Start every post with this required information block:

```md
---
title: "Your article title"
excerpt: "A short, appealing summary for the Journal page and Google."
publishedAt: "2026-09-25"
author: "Emrickscents"
category: "Scent Guide"
heroImage: "/images/your-photo.jpg"
---
```

Then write the article below it. The blog supports headings (`## Heading`), paragraphs, bullet lists (`- Item`), pull quotes (`> Quote`), links (`[words](/shop)`), inline images (`![Description](/images/photo.jpg)`), bold (`**words**`), and italic (`*words*`).

## Image workflow

Put a wide cover photo in `public/images`, then refer to it from the frontmatter with `/images/filename.jpg`. Use an image you have permission to publish. A landscape image around 1600 × 900 px works well.

## Twice-weekly routine

1. Create a Markdown file in `src/content/journal` using the template above.
2. Add its cover image to `public/images`.
3. Check the page locally at `/journal` and its article URL.
4. Deploy the site. Posts automatically display newest first based on `publishedAt`.

The Markdown is bundled into the website when it is built. Editing a published post therefore requires a new deployment; there is no admin dashboard or database to maintain.
