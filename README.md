# Abdul Wasy Khanzada · Portfolio

I’m an artificial intelligence student at FAST-NUCES Karachi. This portfolio presents my projects, skills, and achievements through nine interactive 3D illustrations, including a rotating cube inspired by my first-semester C and raylib project.

**[Live portfolio](https://wasaykhz.vercel.app)** · [GitHub](https://github.com/Wasaykhz) · [LinkedIn](https://www.linkedin.com/in/wasaykhz)

## Explore the site

- Choose **Projects**, **Skills**, or **Achievements**, then hover, tap, or focus on an item to change the illustration.
- Drag a model to turn it, or use the **Rotate** button.
- Select **Pause motion** to stop automatic movement and the liquid cursor effect. The site also respects the device’s reduced-motion preference.

## Run locally

Clone this repository or download and extract the ZIP. Open `index.html` in your browser. The site uses HTML, CSS, JavaScript, SVG, and Canvas. It needs no package installation, environment variables, or build step.

## Deploy on Vercel

Import [Wasaykhz/portfolio](https://github.com/Wasaykhz/portfolio) in [Vercel](https://vercel.com/new) and use the following settings.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | Other |
| Root directory | Repository root (`./`) |
| Build command | Enable Override and leave the field empty |
| Output directory | Keep the default (repository root) |

Select **Deploy**. Once the deployment finishes, open the preview and check the portrait, the three categories, and the rotation controls.

[Vercel documentation for static sites](https://vercel.com/docs/builds/configure-a-build#skip-build-step)

## Source files

| File | Purpose |
| --- | --- |
| `index.html` | Introduction, navigation, education, contact links, and Karachi clock |
| `studio.css` | Typography, responsive layout, and interactive highlights |
| `portrait.svg` | Portrait with the original PNG embedded as a data URL |
| `geometry.js` | Portfolio entries, 3D shapes, and drawing functions |
| `scenes.js` | Scene selection, animation, dragging, keyboard controls, and reduced motion |
| `ink.js` | Mouse trail, ink droplets, and fade effect |

To edit a project description, find its entry in the `content` array in `geometry.js`. Keep the scripts in their current order in `index.html` so the scene controls load after the drawing functions.
