# Mosab Abdirahman — Portfolio

A responsive personal portfolio for Mosab Abdirahman, a student developer in Somalia. It is built with semantic HTML, CSS, and vanilla JavaScript, with no framework or build step.

## Run locally

Open `index.html` directly in a modern browser, or serve the project folder with a simple local server. For example, from this folder:

```powershell
py -m http.server 8000
```

Then open <http://localhost:8000>.

## Project structure

```text
index.html          Main page and portfolio content
css/style.css       Responsive layout, themes, and visual styles
js/script.js        Mobile navigation, theme toggle, and email draft form
assets/profile.jpg  Profile photo supplied for this portfolio
```

## Content notes

The page presents Mosab as a student developer and includes the supplied contact details and learning areas. The four project cards are clearly marked as placeholders because project names, descriptions, screenshots, and links were not provided. Replace their placeholder copy with real project information when it is available.

The contact form validates its fields in the browser and prepares an email draft addressed to `monasarm242@gmail.com`. It does not send data to a server. Direct email and WhatsApp links are also provided.

The site uses HTML5, CSS3, and vanilla JavaScript. Google Fonts are loaded remotely when a connection is available; the CSS includes system font fallbacks.
