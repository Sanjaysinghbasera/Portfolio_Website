# Sanjay Singh Basera — Portfolio

An editorial portfolio built around the idea “Still Becoming.” It uses Next.js App Router, TypeScript, SCSS, GSAP, and Lenis. The page content is server rendered; motion is a progressive enhancement and is disabled when reduced motion is requested.

## Run locally

Use Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Set `NEXT_PUBLIC_SITE_URL` to the deployed origin before deployment so canonical metadata and the sitemap use the public URL.

## Update content

Edit `app/data.ts` for the navigation, skills, education, and contact details. The machine-readable summaries live in `public/llms.txt` and `public/llms-full.txt`; keep them in sync with any profile updates.

The downloadable CV is `public/Sanjay_Singh_Basera_CV.pdf`.

## Publish free with GitHub Pages

This project is configured to publish on GitHub Pages using a public repository. The included GitHub Actions workflow builds and publishes the site whenever you add or change files on `main` or `master`. It automatically handles either a project repository (such as `Portfolio_Website`) or a user-site repository named `<your-GitHub-username>.github.io`.

To publish without using a terminal:

1. Install GitHub Desktop and sign in to your GitHub account.
2. Choose **File → Add Local Repository** and select this project folder.
3. Choose **Publish repository** and make it public. You can keep your chosen repository name.
4. On GitHub.com, open the repository's **Settings → Pages** and set **Source** to **GitHub Actions**.
5. Open the **Actions** tab and wait for “Publish portfolio to GitHub Pages” to finish successfully. For a project repository named `Portfolio_Website`, your address will be `https://<your-GitHub-username>.github.io/Portfolio_Website/`.

To update the live site later, edit files and commit/push them with GitHub Desktop, or edit a file on GitHub.com and commit the change. The workflow will publish the update automatically.

The repository and website are public, including the downloadable CV and its contact details.
