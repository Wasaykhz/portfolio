# Abdul Wasy Khanzada · Portfolio

A static portfolio with nine interactive illustrations, a liquid cursor effect, and responsive layouts. The animations run in JavaScript and CSS. No installation, build command, or API key is required.

## Preview locally

Clone this repository or extract its ZIP, then open `index.html` in a browser. Keep all the files together.

## Publish on GitHub Pages

1. Review the email address, LinkedIn link, and GitHub link in `index.html`. The edited portrait is a downloadable asset on the published site.
2. Check that GitHub Pages is available for the repository’s visibility and your account plan.
3. Keep the portfolio files together in the root of the `main` branch.
4. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then click **Save**. If you used another branch, select that branch instead.
5. When deployment finishes, open the site link in **Settings → Pages**. Test the portrait, navigation, all three categories, and the Rotate and Pause controls.

[GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Edit the portfolio

| File | Contents |
| --- | --- |
| `index.html` | Page structure, introduction, education, contact links, Karachi clock, and inline SVG artwork |
| `studio.css` | Colours, layout, portrait styling, ink highlights, and responsive rules |
| `portrait.svg` | Transparent monochrome portrait in a blazer. The original PNG is embedded as a data URL in the SVG. To replace it with a PNG file, update the image path in `index.html`. |
| `geometry.js` | Project, skill, and achievement text, 3D shapes, and scene drawing functions |
| `scenes.js` | Scene selection, animation, resizing, drag rotation, keyboard focus, and reduced motion |
| `ink.js` | Liquid ink trail, speed response, droplet separation, and idle fade |
| `.nojekyll` | Static hosting marker for GitHub Pages |

Keep the script order in `index.html` when editing. On desktop, move the mouse across the heading to see the ink trail. It is disabled with reduced motion, on touch input, and while the motion control is paused.

The local asset paths are relative so they also work under a repository subdirectory.
