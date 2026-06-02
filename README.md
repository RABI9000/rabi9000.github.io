# Portfolio — Rabi Shaikh

This is the code behind my personal site, the one I send people when they ask what I actually do. I'm Rabi, a software engineer based in Doha, and I built this because I wanted something that felt like me instead of another template with my name pasted on top.

**Live:** https://rabi9000.github.io

## Why it looks the way it does

I spent three years running editorial and marketing teams before I went all-in on engineering, so I'm a little particular about how things read. I wanted the site to feel like a printed magazine spread that happens to move: lots of breathing room, big confident type, ink on paper, and exactly one accent colour doing all the talking. There's a Spline robot in the hero, hand-drawn SVG mockups for each project instead of screenshots, and a bunch of small motion details that you probably only catch the second time you scroll through. None of it is a stock component. That was the whole point.

It also had to hold up on a phone. The desktop version is the fun one, but most people will open this from a link on their phone, so I spent real time making the mobile layout feel just as considered, down to the social dock that tucks itself out of the way while you read and slides back when you scroll up.

## What's in here

- **The projects I keep coming back to** — AquaSense (my final-year smart-irrigation system, which actually ran on a 1.2-acre farm in Ahmednagar), Flow, a DevSecOps scanner, and a couple of machine-learning builds for fraud detection and churn.
- A short bit about where I studied (Information Technology at VJTI Mumbai) and how I got here.
- The quickest ways to reach me.

## Stack

I kept the dependency list deliberately short:

- **React + Vite** for the app and the build
- **Framer Motion** for the animation and scroll reveals
- **Spline** for the 3D robot in the hero
- **Lenis** for the smooth scrolling
- **Plain CSS**, written by hand. No UI kit, no Tailwind — I wanted full control over every line.

## Run it locally

You'll need Node 18 or newer.

```bash
npm install
npm run dev
```

The dev server comes up at http://localhost:5173.

To build the production bundle and preview it the way it ships:

```bash
npm run build
npm run preview
```

## How it deploys

Every push to `main` kicks off a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds the site and publishes it straight to GitHub Pages. I don't touch anything by hand — I push, and a minute later the live site has the change.

## Say hello

- Email — mohammad.rabi100@gmail.com
- LinkedIn — https://www.linkedin.com/in/rabishaikh/

I'm in Doha on a valid QID and available to start right away, so if any of this is interesting to you, just reach out.
