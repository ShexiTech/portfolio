# Shahzad Hussain portfolio

## Preview on a separate branch

1. Create a branch from the portfolio source branch (the one with package.json and src). A suitable name is portfolio-refresh.
2. Extract the source ZIP and copy its contents into the repository root on that branch. Allow it to replace matching files. Commit the changes.
3. Run `npm ci`, then `npm start`. The development server prints its local URL.
4. Run `npm run build` to compile the app and prerender the production homepage. The build directory is generated locally. The homepage path is /portfolio/.

The source branch is for review. The existing Pages setting uses gh-pages at the root. The separate Pages ZIP contains the already-built site. To preview those exact files on your computer, extract them into a folder named portfolio, serve its parent with a local HTTP server and open /portfolio/. For example, run `python -m http.server 8000` in the parent and open http://localhost:8000/portfolio/.

After review, an intentional `npm run deploy` from a checked-out source repo with its GitHub remote and push access rebuilds the project and updates gh-pages. Alternatively place the contents of the Pages ZIP at the publishing branch root. Publishing replaces the live version. No remote action was taken while preparing this package.

## Editing

- src/Portfolio.jsx contains the profile, project descriptions, work history, navigation and contact links.
- src/App.css defines responsive layout, type and colours.
- public/media holds the new portrait, social share image and project screenshots.
- public/index.html contains the page title, description, canonical URL, social metadata and ProfilePage structured data. Update these absolute URLs if you change the final domain or GitHub Pages project path. Update package.json homepage as well.
- scripts/prerender.cjs embeds the React content in the production HTML after compilation.
- The project uses the supplied Create React App toolchain and lockfile. Older components from a previous branch can coexist with these files; src/App.js now imports the new portfolio.

## QA and SEO review

| Finding in the original ZIP | Change in this edition |
| --- | --- |
| The resume pointed to # and Twitter pointed to its generic homepage. | Removed placeholder actions. The primary contact uses dev.shahzad.hussain@gmail.com. GitHub and LinkedIn use the profile URLs in the source. |
| The biography focused on personal traits with few examples of the work. | Lead with the role, show client projects and link directly to two sites. End with a specific project enquiry. |
| The beauty store had a campus-management description and the Stay Alert screenshot. | Paired the beauty project with its supplied beauty-store image and Shopify context. |
| Aninu had an incomplete end year. The source also included an undocumented healthcare compliance claim. | Describe the delivered work without guessing dates or asserting certification. |
| The page template included a generic description, a stray angle bracket and links to missing manifest and touch-icon files. | Replaced the template with portfolio-specific metadata, a canonical URL, social image and structured data. |
| The production homepage depended on JavaScript for its content. | Prerender the React page at build time, then hydrate it. Headings, contact links and project disclosures work without JavaScript. |
| The toolchain reports old browser compatibility data and a Node deprecation warning. | Build completed successfully using the locked dependencies. Review toolchain upgrades separately. |

### Checks completed

Production compilation and prerender succeeded. Chromium checks at 320, 390, 768 and 1440 pixels covered heading count, no horizontal overflow, keyboard skip link, work navigation, opening and closing all five project details, contact email and local project image requests. A second pass at 390 pixels disabled JavaScript. No browser errors or failed local responses were observed during these tests. Desktop preview was visually inspected. Safari, Firefox, external email delivery, search indexing and live deployment were not tested.

### Sources and remaining opportunities

- Original owner-supplied portfolio ZIP for six original projects, career and education history, profile links and project imagery.
- Owner confirmation for complete website development of Signage.com and QuickSignage. The public sites describe their products and buyer journeys: https://signage.com/ and https://quicksignage.com/. The Oodie role follows the original portfolio’s description of work with its internal team.
- Owner-provided professional portrait and three AI application names. PromptToInvoice's supplied workspace interface supports the invoice example. No revenue figures, performance gains or client testimonials were supplied.
- The highest-value next addition for proposals is a short, public demo of a real workflow in AI Project Manager or AI Call Studio. Use sample data and add your personal contribution. Once the live portfolio is published, check its canonical URL and social preview and inspect the URL in your Search Console account. Search or AI placement cannot be guaranteed.
