# Nikhil K Rohidekar

[Live portfolio](https://nikhilrohidekar.vercel.app) · [Interactive demos](https://nikhilrohidekar.vercel.app/explore) · [Research](https://nikhilrohidekar.vercel.app/research)

My portfolio brings together SaaS operations, cloud infrastructure and applied research. Explore the interactive career timeline, try a simulated GitLab deployment, or browse papers and technical projects.

<img src="public/engineering-lab.png" width="480" alt="Engineering lab illustration featuring cloud infrastructure, containers, monitoring and quantum computing">

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. To enable submissions, set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local and restart the server. Web3Forms uses a browser-visible form key. Never put private credentials in NEXT_PUBLIC variables.

## Build

```sh
npm run build -- --webpack
npm start
```

The Next.js App Router pages live in app/. Shared React components live in components/. The portfolio uses TypeScript, Tailwind CSS and Three.js. Vercel reads vercel.json for build settings. The resume is available by request through the contact page.
