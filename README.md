# Daimon

A shared journal: articles, snippets, spotlights, and resources. No admin UI —
you and your co-writer add content directly through the Supabase dashboard,
which behaves like a spreadsheet.

## 1. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com) (or use your
   existing Daimon project).
2. Go to **SQL Editor → New query**, paste the contents of
   `supabase/schema.sql`, and click **Run**. This creates the four tables
   (`articles`, `snippets`, `spotlights`, `resources`) with public read
   access.
3. Go to **Project Settings → API** and copy the **Project URL** and
   **anon public key**.

## 2. Configure the app

```bash
cp .env.local.example .env.local
```

Paste your Project URL and anon key into `.env.local`.

## 3. Run locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. With empty tables, every page renders a clean
empty state instead of erroring — you can deploy before you've written a
single row.

## 4. Deploy to Vercel

1. Push this repo to GitHub.
2. Import it in Vercel.
3. Add the two env vars from `.env.local` in **Vercel → Project → Settings →
   Environment Variables**.
4. Deploy.

## 5. Adding content

Open your Supabase project → **Table Editor** → pick a table → **Insert row**.

### Articles
| field | notes |
|---|---|
| `slug` | URL-safe, e.g. `on-starting-things` → `/articles/on-starting-things` |
| `title` | |
| `dek` | optional one-line subtitle shown under the title |
| `author` | your name |
| `cover_image_url` | optional, paste any public image URL |
| `body` | **Markdown**. `## Heading`, `**bold**`, `- bullet`, blank line between paragraphs |
| `tags` | Supabase array field — click "+" to add multiple string values |
| `published_at` | defaults to now if left blank |

### Snippets
Just `author` and `body` (plain text, no slug needed — snippets don't get
their own page).

### Spotlights
Same shape as articles: `slug`, `name`, `role` (optional), `photo_url`
(optional), `intro` (optional short blurb for the card), `body` (Markdown),
`author`.

### Resources
`title`, `type` (must be exactly `podcast`, `video`, or `article`), `url`,
`source` (optional, e.g. "The Ringer"), `thumbnail_url` (optional),
`description` (optional).

## Writing in Markdown from Google Docs

Write in Google Docs as usual. When you're ready to publish, copy the text
into the `body` field and reformat headings/bold/bullets as Markdown — for
short pieces this takes under a minute. (A Docs-to-Markdown converter
extension can automate this later if it becomes tedious.)

## Project structure

```
app/                route pages (home, articles, snippets, spotlights, resources)
components/         cards, nav, footer, shared UI
lib/                Supabase client, data queries, types, date formatting
supabase/schema.sql run once in the Supabase SQL editor
```
