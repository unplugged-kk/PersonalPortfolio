# Source resume (PDF)

Place your CV here as:

**`resume.pdf`** (this path is gitignored so the file stays local unless you change `.gitignore`.)

Then run:

```bash
npm run content:extract   # text + heuristic partial JSON (no API key)
npm run content:sync      # same + optional OpenAI structured extraction (--llm)
```

Outputs:

- `extracted-resume.txt` — raw text for review (gitignored)
- `../client/src/data/generated.resume.json` — partial patch merged at build time with defaults in `siteContent.ts`

To ship the same file as the download button, copy or symlink to `client/public/resume.pdf`, or run sync with `--copy-public`.
