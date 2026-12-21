# h-dw.github.io

Personal research homepage for **Dawei Huang (黄达威)**, covering generative AI,
agentic systems and AI for Science.

[中文](https://h-dw.github.io/) · [English](https://h-dw.github.io/?lang=en)

## Editing the site

Edit `contents/site.zh.yml` and `contents/site.en.yml` together. The page
loads these files directly. Keep keys and project IDs consistent across languages.

- Keep research entries under `research.tracks[].stages` to a short goal.
  The shared heading describes the contributor role.
- Place papers under `publications.items`. Use a DOI
  or a verified public URL. Titles, author lists and the introduction support inline Markdown.
- Each product has one screenshot with intrinsic dimensions and localized alt text.
- Keep personal documents outside this public repository. Files and comments are
  accessible even when there is no visible link. Review the staged changes before publishing.

The layout lives in `index.html` and `css/site.css`. The renderer is in
`js/site.js` and the research animation in `js/protein-denoise.js`.

## Previewing locally

The page fetches its content at runtime, so opening `index.html` straight from
the file system will not work — the browser blocks the fetch. Serve the folder
instead:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Publishing with GitHub Pages

This repository is configured as the GitHub Pages **user site** for `H-Dw`.
Its repository name matches `<username>.github.io`, so GitHub publishes it at
the account root domain without a base-path rewrite. The site uses relative
asset paths and needs no build step. The included `.nojekyll` file keeps GitHub
Pages from applying Jekyll processing to the static assets.

Publish the root of the `main` branch. Confirm the remote points to
`H-Dw/h-dw.github.io` before pushing.

## Credits

Photographs taken at Jade Dragon Snow Mountain, Lijiang.

The protein cartoon is based on the deposited Rop homodimer structure
[PDB 1ROP](https://www.rcsb.org/structure/1ROP) and was rendered with
[NGL Viewer](https://nglviewer.org/).

Rebuilt in 2026 from a fork of
[Yixin Huang's personal homepage template](https://github.com/Yixin0313/personal-homepage-template),
itself based on [Sen Li's academic template](https://github.com/senli1073/senli1073.github.io).
The layout, styling and rendering code have been rewritten; the MIT licence from
the original template is retained.

Vendored libraries: [marked](https://github.com/markedjs/marked) (MIT),
[js-yaml](https://github.com/nodeca/js-yaml) (MIT).
