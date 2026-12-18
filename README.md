# My Angular App

A small Angular 18 learning project: a three-page single-page application built with standalone components, client-side routing, template-driven forms and server-side rendering (Angular SSR with Express).

## Features

- **Home page** (`/`): hero section with a title, subtitle and call-to-action button.
- **About page** (`/about`): grid of cards describing core Angular concepts (components, services, routing, forms, HTTP client, observables), rendered with `*ngFor`.
- **Contact page** (`/contact`): template-driven form (`ngModel`) with name, email and message fields marked as required. On submit, the values are logged to the console, a success message is shown for three seconds and the form is reset.
- Navigation bar with active-link highlighting (`routerLinkActive`) and a wildcard route that redirects unknown URLs to the home page.
- `ExampleService`, an injectable service that manages a list of messages (get all, add, get a random one, clear).
- Server-side rendering via `@angular/ssr` and an Express server (`server.ts`).

## Tech Stack

- Angular 18 (standalone components, Router, Forms)
- Angular SSR with Express
- TypeScript 5.5
- RxJS
- Karma and Jasmine for unit tests

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── hero/          # Home page
│   │   ├── about/         # About page
│   │   └── contact/       # Contact form
│   ├── services/
│   │   └── example.service.ts
│   ├── app.component.*    # Layout: navbar, router outlet, footer
│   ├── app.routes.ts      # Route definitions
│   ├── app.config.ts
│   └── app.config.server.ts
├── main.ts
├── main.server.ts
└── styles.css
server.ts                   # Express server for SSR
```

The repository also contains several learning notes written while building the project (`START_HERE.md`, `ANGULAR_GUIDE.md`, `QUICK_REFERENCE.md`, `SETUP_GUIDE.md` and others).

## Getting Started

### Prerequisites

- Node.js and npm
- Angular CLI (optional; `npx ng` works too)

### Install and run

```bash
npm install
npm start
```

Open `http://localhost:4200/`. The app reloads automatically when you change a source file.

### Other scripts

| Command | Description |
| --- | --- |
| `npm run build` | Production build into `dist/` |
| `npm run watch` | Development build in watch mode |
| `npm test` | Run unit tests with Karma |
| `npm run serve:ssr:my-angular-app` | Serve the SSR build (run `npm run build` first) |

## Usage

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Angular |
| `/contact` | Contact form |
| any other path | Redirects to `/` |
