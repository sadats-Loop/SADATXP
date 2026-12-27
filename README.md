# Sadat Shafin — Sadat XP Portfolio

A lightweight Windows XP-inspired portfolio workspace built with Next.js App Router, React, JavaScript, CSS, and Lucide icons.

## Experience flow

1. On the first visit in a browser profile, a Windows XP-inspired startup screen appears. Its blue loading strip animates for about 3 seconds, then advances automatically to login. The app stores the first-visit flag in localStorage. Returning visits go directly to login. Choosing Restart deliberately replays startup.
2. The login screen presents the Sadat Shafin user account.
3. A single click on the Sadat Shafin account opens a short blue welcome screen and plays a locally synthesized, original welcome chime (if sound is enabled). Browser autoplay restrictions are respected because the sound is triggered by the click.
4. The desktop opens after the welcome screen. The user can explore the desktop, applications, Start menu, taskbar, system tray, and right-click context menu.

## Device behavior

The desktop metaphor is retained on all viewport sizes. Phones and tablets do not switch to a generic mobile app launcher. Instead, the desktop wallpaper, left-side shortcuts, Start menu, taskbar, system tray and app windows remain present and adapt their dimensions and controls to the available space. On compact screens, application windows open in a readable desktop-style panel while preserving the desktop shortcuts and taskbar.

## Requirements

- Node.js 20.9 or newer
- npm

## Run on Windows

Extract the ZIP into a new folder, stop any older Sadat XP development server, then double-click `start.bat`. On the first run, it installs dependencies and starts the development server. The script checks whether port 3000 is already occupied and clears the old `.next` cache before starting, to avoid accidentally testing an older build. Open http://localhost:3000.

The server binds to `0.0.0.0`, so you can also test on a phone connected to the same Wi-Fi by opening `http://YOUR-PC-IP:3000`. Use `ipconfig` on Windows to find the PC's local IPv4 address. Windows Firewall may ask you to allow Node.js on a private network.

## Manual commands

```bash
npm install
npm run dev
```

Production static export:

```bash
npm run build
```

Next.js generates the deployable static website in the `out/` directory. To preview that export locally, run:

```bash
npx serve out
```

The regular `start.bat` workflow uses the Next.js development server for local editing.

## Personalization

Edit `data/portfolio.js` to update the name, role, introduction, photo path, email, GitHub, Instagram, Facebook, LinkedIn, résumé, projects, skills, GTM pillars, and field notes.

- Add your profile image at `public/assets/profile.jpg` and set `profile.photo` to `/assets/profile.jpg`.
- Add your real résumé PDF under `public/documents/` and set `profile.resume` to its public path.
- Verify project status, contribution, technologies, links, screenshots and outcome claims before publishing.
- Current project entries are candidates for case studies, not claims that every project is complete or deployed.

## Desktop controls

- Click a desktop shortcut to open an application.
- Drag the blue title bar to move a window.
- Use the title-bar controls to minimize, maximize/restore or close.
- Resize from the lower-right corner on desktop/tablet where space allows.
- Click taskbar application buttons to restore or minimize windows.
- Click Start for a classic two-column XP-style menu: pinned portfolio applications and All Programs on the left, demo social links, Recently Used and system shortcuts on the right, plus Log Off and Shut Down.
- Right-click or long-press the desktop for Arrange Icons By, Refresh Desktop, Show Desktop, Check Version, CRT Effect, Fullscreen and shortcuts.
- The system tray has network status, sound toggle, workspace information, Show Desktop and the Bangladesh-local clock.
- `Alt + 1` through `Alt + 8` opens portfolio applications; `Escape` closes open menus.
- The terminal is simulated and accepts portfolio commands only. It does not execute operating-system commands.

## Startup animation troubleshooting

The boot indicator uses a lightweight CSS marquee animation (no JavaScript animation library or image sequence). Version 1.2.2 fixes the actual freeze: an `!important` declaration on the animated element's `left` property had been overriding the keyframes, pinning the loader in place even though the animation timeline was running. The animated `left` value is now allowed to interpolate, and the final reduced-motion override preserves the short essential startup indicator. The first-visit boot phase runs for about 3 seconds and includes a Skip startup button. The CSS marquee was checked in Chromium with both normal and reduced-motion preferences; its computed position changed while the animation was running.


## Deploy to Cloudflare Pages

This project is configured for a static Next.js export. It does not currently require server-side rendering, API routes, server actions, a database, or runtime secrets.

1. Push the project to the `main` branch of GitHub.
2. In Cloudflare, open **Workers & Pages** and choose **Create application**.
3. Choose **Pages** / **Import an existing Git repository**.
4. Connect GitHub and select `sadats-Loop/SADATXP`.
5. Choose the **Next.js (Static HTML Export)** framework preset.
6. Confirm these build settings:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npx next build` |
| Build output directory | `out` |
| Root directory | `/` (repository root) |

Cloudflare builds the site and publishes the contents of `out/` to a `*.pages.dev` address. Future pushes to `main` trigger production deployments automatically.

If a build fails, open the deployment's **Build log** and check the first error. Do not switch to the Next.js Workers/SSR preset for this project unless server-side features are deliberately added later.

Official guide: https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/

## Notes

The welcome sound is an original Web Audio synthesis, not a copy of Microsoft's Windows XP sound asset. The interface is XP-inspired and independently implemented. The wallpaper is an original SVG in `public/assets/sadat-xp-wallpaper.svg`. No database, backend, remote audio, or external wallpaper request is required for the first release.

Run `npm run build` before deployment. Verify the site on actual target browsers and devices, especially touch interactions and narrow viewport layouts.


## Contact details and demo social links

Your public email is configured as `helloworld.sadat@gmail.com`. The Contact Me application opens a visitor's default email application using a `mailto:` link.

The Start menu and Contact Me application currently use demo social destinations. Before publishing, replace these values in `data/portfolio.js` with your own profile URLs:

- `github`
- `instagram`
- `facebook`
- `linkedin`

The demo destinations currently point to each platform's homepage so the links work during local review. They are not profile links.


## First-visit startup behavior

- The animated startup screen appears only on the first visit in a browser profile.
- The site records this preference in `localStorage` using `sadat-xp-boot-seen-v1`.
- Returning visits go directly to the login screen, including after closing and reopening the browser.
- The startup animation runs for about 3 seconds on the first visit.
- Choosing **Restart Sadat XP** still deliberately replays the startup sequence.
- Clearing this website's stored data resets the first-visit experience. Private browsing keeps the preference only for that private session.

To replay the first-visit animation while testing, open the browser developer console on the site and run:

```js
localStorage.removeItem("sadat-xp-boot-seen-v1");
location.reload();
```

This is browser-side persistence, not HTTP cache. No additional network request, service worker, or background process is introduced. The moving boot segment uses a CSS transform to reduce layout work, and the animation is not mounted on returning visits.
