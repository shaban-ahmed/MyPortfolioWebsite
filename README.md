# shaabanahmed.com

My portfolio website. It is plain HTML, CSS and JavaScript. There is nothing to install or build: open `index.html` in a browser to see the site.

## Before you edit

1. Open the whole folder in [VS Code](https://code.visualstudio.com/), not one file.
2. Make one change and save.
3. Double-click the page to open it in the browser. If it looks the same, refresh with **Ctrl + Shift + R** (Mac: **Cmd + Shift + R**).
4. Check it on a narrow window too, for phones.
5. Commit. Changes on the `main` branch go live in a few minutes.

## Where things are

```
index.html          homepage
blog.html           blog page, with a card for each article
blog/               one file per article
portfolio/          one folder per sample page, with its pictures in img/
assets/
  css/
    base.css        colours, fonts, spacing
    layout.css      sections, menu, footer, up button
    components.css  buttons, cards, tags
    home.css        homepage only
    blog.css        blog page and articles
    case-study.css  sample pages
  js/
    main.js         phone menu and up button (every page)
    contact-form.js sends the homepage form
    image-viewer.js opens the large maps (CLEAR, customer service)
    demo-dialog.js  opens the demo window (GROW)
    demo-video.js   plays the header video (xAPI)
  img/
    home/           homepage pictures
    blog/           article covers and pictures
    next/           small pictures for "Next sample" cards
```

Please leave these as they are:

- `spanish-learning-analytics/` and `.github/`: the live Spanish dashboard. It updates itself every hour.
- Small files such as `portfolio/keto-diet.html`: they send old links to the new site.
- The script article in `blog/` with a space in its name: it sends the old link to the new file.
- `CNAME`: the website address.
- `.nojekyll`: tells GitHub to publish the files exactly as they are.

## Common edits

### Change a colour, font or spacing

Open `assets/css/base.css`. The settings are at the top.

- **The blue:** change `--color-accent`. Solid buttons use a darker blue, `--color-button`. Links use a darker blue, `--color-link`.
- **Dark mode:** some colours have a second value under "Dark mode". Change both.

The drawn blog covers (`assets/img/blog/cover-*.svg`) have their own colours inside.

### Change a text

| Text | File |
| --- | --- |
| Homepage: summary, services, About, project cards, contact | `index.html` |
| Article | its file in `blog/` |
| Sample page | its `index.html` in `portfolio/` |

Change only the words between the tags. Write `&amp;` for the & sign.

### Change the menu or footer

Each page has its own copy, so change all of them together:

1. In VS Code, press **Ctrl + Shift + H** (Mac: **Cmd + Shift + H**) to search and replace in all files.
2. **To rename a link,** for example Contact: search for `#contact">Contact</a>` and replace it with `#contact">Get in touch</a>`.
3. **To add a link** after Contact: search for `#contact">Contact</a></li>` and replace it with the same text plus the new link. Use the full address, so it works from every folder:
   ```html
   #contact">Contact</a></li><li><a href="https://shaabanahmed.com/cv.html">CV</a></li>
   ```
4. Check the list of results, then press **Replace All**.

### Change a picture

Put the new picture in the same folder. In the HTML, change `src`, `alt` (what the picture shows), `width` and `height` (its real size in pixels). If the tag also has `srcset`, change the names there too: these are the same picture in other sizes.

## Add an article

1. **Copy** `blog/training-and-performance.html` (Arabic) or `blog/sbi-feedback-builder.html` (English). Name it in small English letters with dashes, such as `blog/my-new-article.html`.
2. **At the top of the file,** change the title, the description and the page address. Each one appears twice: once for Google, and once in the `og:` lines for sharing.
3. **In the page,** change the `<h1>`, the date (in the text and in `datetime`) and the article. Use plain tags: `<h2>`, `<p>`, `<ul>`, `<blockquote>`. For a picture:
   ```html
   <img class="article__image" src="../assets/img/blog/my-picture.jpg" alt="What it shows" width="1440" height="810" loading="lazy">
   ```
4. **At the end,** choose two related posts. Copy a card from the "related" part of another article. If the cover is cut badly, change the first number in `object-position: 85% 50%` (0% is left, 100% is right).
5. **Add its card:** put the cover (1200 × 627 pixels) in `assets/img/blog/`. In `blog.html`, copy an `<li>` under "All posts", paste it in date order, and change the cover, date, language, link, title and text.

The "Featured" part of `blog.html` always has 3 posts. To change one, swap its `<li>` with one from "All posts".

## Add a sample page

1. **Copy the folder** `portfolio/employee-onboarding/` for a short sample, or `portfolio/leadership-simulations/` for a full case study. Give it a name in small letters with dashes.
2. **Put your pictures** in its `img/` folder and delete the old ones.
3. **In its `index.html`,** change the title, description, page address and `og:` lines at the top. Then change the content, section by section.
4. **At the end,** change the "Next sample" card.
5. **Add its card:** in `index.html`, copy an `<a class="card project-card">` block and change the link, picture, title, text and tags.

## For developers

- **Class names** follow [BEM](https://getbem.com/): `post-card` is a block, `post-card__cover` is a part of it, `card--wide` is a variant. Classes that JavaScript adds start with `is-`.
- **CSS order** on every page: `base`, `layout`, `components`, then one page file. The page file may override the ones before it.
- **Paths are relative** and scripts are classic `defer` scripts, so pages work from `file://` without a server.
- **The menu and footer are repeated on purpose.** This keeps the site free of a build step. They sit between `MENU` and `FOOTER` comments.
- **Services:** Google Analytics (in each page's `<head>`), Formspree (the form's `action` in `index.html`), Google Fonts, GitHub Pages.
