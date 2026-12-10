# Logo artwork

The official seal is installed here as `logo.webp` — the owner's artwork,
cropped to a perfect circle with a transparent surround, 512 × 512.

Rules the site follows:

- Any image in this folder (`.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`) becomes the
  logo automatically — `src/brand.ts` globs this directory (note: path is
  `./assets/brand/…`, relative to `src/brand.ts`).
- If several are present, the alphabetically first filename wins, so a
  dropped-in `logo.png` overrides the current `logo.webp`.
- Remove every file here to fall back to the vector seal at `public/logo.svg`.
- `public/favicon.png` and `public/apple-touch-icon.png` are derived from the
  same artwork; regenerate them if the seal changes.
