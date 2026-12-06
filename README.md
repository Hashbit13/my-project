# Portfolio

A static personal site for an inspector who also does automation, coding, and CAD / SolidWorks work. No build step. It hosts as plain files on GitHub Pages or Vercel.

The name on the site is **Joshua Bray**. The three projects are example stories, written so the pages look finished. Replace them before you publish.

## Preview

Open `index.html` in a browser. Case studies are linked from the project cards.

If the browser blocks local script files, serve the folder instead:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Change your name and contact details

Edit `js/site.js`:

- `name`
- `tagline`
- `email`
- `linkedinUrl`
- `linkedinLabel`

The page fills those in when it loads. The same words also appear in the HTML so the first paint matches. If you change the name, update the visible fallback in `index.html`, `project.html`, and `404.html` (the `<title>`, the brand, the main heading, and the footer).

## Replace the projects

All project content lives in `js/projects.js`. Edit an object, or copy one and change it.

Each project uses these fields:

| Field | What it is |
| --- | --- |
| `id` | URL slug. Lowercase letters, numbers, and hyphens. The page is `project.html?id=your-id`. |
| `title` | Project name. |
| `category` | `Automation`, `Coding`, or `CAD / SolidWorks`. |
| `summary` | One sentence at the top of the case study. |
| `description` | Card text on the homepage. |
| `tools` | List of tools, shown as tags. |
| `problem` | Case study section. |
| `approach` | Case study section. |
| `built` | Case study section. |
| `builtPoints` | Optional list under What I Built. |
| `outcome` | What changed. |
| `demonstrates` | What the project says about how you work. |

Write plain text. A blank line starts a new paragraph. The filter buttons in `index.html` match the three categories. If you rename a category, change it in `CATEGORIES`, in the project, and on the matching filter button.

## Host it

Paths are relative, so the site works at `username.github.io/repo-name/` and on a Vercel domain.

### GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repo, open Settings, then Pages.
3. Deploy from the branch you pushed, folder `/` (root).
4. Wait for the site URL. `.nojekyll` is already included so Pages serves the files as they are.

### Vercel

1. Import the repository.
2. Leave the framework preset as Other.
3. Leave the build command empty.
4. Use the project root as the output.

`404.html` is the not-found page for both hosts.

## Contact form

The form opens the visitor's email app with the message filled in. It does not need a server. The email address comes from `js/site.js`. The address is also written on the page, so people can copy it.

To collect messages in a form service later, replace the form's `action` in `index.html` and remove the submit handler in `js/main.js` (`initContactForm`).
