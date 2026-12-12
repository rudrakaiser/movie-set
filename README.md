# Movie Set

A responsive, static movie catalogue landing page built with HTML, CSS and vanilla JavaScript. Ready to deploy on Netlify.

## Run locally

Open `index.html` in a browser, or use a local development server such as VS Code Live Server.

## Add a movie

Open `assets/js/movies.js` and add another object to the `movies` array:

```js
{
  title: "Your Movie Title",
  year: "2026",
  genre: "Drama",
  poster: "https://example.com/poster.jpg",
  driveUrl: "https://drive.google.com/file/d/YOUR_FILE_ID/view"
}
```

Use a publicly accessible direct image URL for `poster`. The site uses a fixed 2:3 poster frame and `object-fit: cover`, so poster thumbnails stay consistent. A source image around 600 × 900 pixels is recommended.

For Google Drive, set the file's General access to **Anyone with the link** if you want visitors to be able to open it. The site sends visitors to the Drive page; it does not host or stream the movie itself.

## Configure Telegram

In `index.html`, replace both instances of:

`https://t.me/YOUR_CHANNEL`

with your actual Telegram channel URL.

## Advertising

The two labelled advertisement areas in `index.html` are placeholders. Add ad-network code only after your site is approved by that provider, and follow its policies. Keep ads clearly separated from the movie cards and do not use deceptive redirects or forced clicks.

## Deploy to Netlify

1. Upload the `movie-set` folder to a Git repository, or drag the folder into Netlify's manual deploy area.
2. Netlify will publish the site from the project root. No build command is required.
3. After deployment, test the page on mobile and desktop.

## Notes

- Add only movies and poster artwork that you own or are authorized to distribute/display.
- Movie data is maintained separately in `assets/js/movies.js`.
- Posters load from their external image URLs; those image hosts must allow public access and hotlinking.


## SEO, analytics and domain setup

1. Replace `YOUR-DOMAIN.com` in `index.html`, `robots.txt`, and `sitemap.xml` with your real custom domain (without `www` if you choose the apex domain).
2. Replace `https://YOUR-DOMAIN.com/assets/images/social-preview.jpg` with a real public 1200 × 630 social preview image URL, or remove the social image tags until you have one.
3. In `assets/js/site-config.js`, set `telegramUrl` to your Telegram channel URL.
4. To enable Google Analytics 4, set `googleAnalyticsId` to your own `G-XXXXXXXXXX` measurement ID. Add any consent notice required by the laws and policies applicable to your visitors before enabling analytics.
5. Add ad-provider code only after your account/site is approved. Paste the exact ad-unit snippet supplied by the provider into `#ad-top` or `#ad-bottom`. Follow the provider's placement and traffic policies; never encourage accidental clicks.

## Custom domain on Netlify

Add your domain from the site's **Domain management** settings in Netlify, then follow the DNS records Netlify displays at your domain registrar. Wait for DNS verification and HTTPS provisioning. After the domain works, replace all `YOUR-DOMAIN.com` placeholders in the project and redeploy.
