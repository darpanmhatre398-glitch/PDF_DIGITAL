Put PDF files in this folder, then run:

```bash
npm run prepare:magazines
```

The script generates `manifest.json`, which the app uses to load the default PDF, build the table of contents, power search, and keep parsed link metadata.

PDFs in this folder are preferred over legacy PDFs in `public/`. To open a specific PDF from the manifest, use:

```text
http://127.0.0.1:8082/?magazine=my-magazine
http://127.0.0.1:8082/?magazine=my-magazine.pdf
```

If a PDF does not have embedded bookmarks and you want an exact TOC, add a JSON file beside it:

```text
my-magazine.pdf
my-magazine.toc.json
```

The TOC file should be an array of entries:

```json
[
  { "title": "Cover", "page": 1 },
  {
    "title": "Section",
    "page": 2,
    "children": [{ "title": "Article", "page": 3 }]
  }
]
```

`npm run dev` and `npm run build` run the generator automatically.
