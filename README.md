# Institute for Applied Research and Training

Landing page for IART, New Delhi. A bound thesis, drawn in 3D, runs through the page: the visitor's topic is stamped on its cover, it opens as they scroll, and it waits beside the enquiry form.

## Change the content

- `config.js` holds the contact details, reviews, people and past work. Sections with no entries stay hidden. No build needed.
- `index.html` holds the rest of the text. No build needed.
- A link can open on one service: add `?for=phd`, `masters`, `research`, `review` or `website`.
- Every push to `main` updates the live site.

## Change the design or motion

`styles.css` needs no build. The scripts in `src/` are bundled into `assets/app.js`, so after changing them run:

    npm install
    npm run build

- `src/enquiry.js` the form, the messages and everything read from `config.js`
- `src/main.js` scrolling, page motion and where the volume sits
- `src/book.js` the 3D volume, `src/pages.js` its cover and printed pages, `src/works.js` the five services and their colours

If a visitor has reduced motion turned on, no 3D support or no JavaScript, the page shows still pictures from `assets/volume/` and all of its text.

## Credits

Fonts: Rozha One, Anek Latin, Tiro Devanagari Sanskrit and Kalam, all under the SIL Open Font License. Libraries: three.js, GSAP and Lenis.
