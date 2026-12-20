# Pitside Documentation

## Getting Started with Docusaurus

[Docusaurus Docs](https://docusaurus.io)

### Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/en/download/) 20 or newer
- [pnpm](https://pnpm.io/installation) (the version is pinned in `package.json`)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/pitside/pitside-docs.git
cd pitside-docs
```

2. Install the dependencies:

```bash
pnpm install
```

This also installs [Lefthook](https://lefthook.dev/) and sets up the git hooks defined in `lefthook.yml`, which format and lint the code before each commit. If the hooks aren't running, install them manually:

```bash
pnpm exec lefthook install
```

### Running Docusaurus

To start the development server, run:

```bash
pnpm docs:dev
```

To build the static site into `build/` and preview it, run:

```bash
pnpm docs:build
pnpm docs:preview
```

### Project layout

- `docs/` - documentation pages (Markdown/MDX), served from the site root
- `sidebars.ts` - docs sidebar
- `src/pages/` - standalone pages, including the home page
- `src/css/custom.css` - theme colors and global styles
- `static/` - files copied as-is, such as the logos
- `docusaurus.config.ts` - site configuration

### Deploying

Pushes to `main` deploy automatically through the
[Deploy workflow](.github/workflows/deploy.yaml), which builds the site and
deploys `build/` to Cloudflare Workers with the [`cf` CLI](https://github.com/cloudflare/cf).
Worker settings live in `cloudflare.config.ts`.

To deploy by hand, build first and then deploy (`cf` asks you to log in if
`CLOUDFLARE_API_TOKEN` isn't set):

```bash
pnpm docs:build
pnpm docs:deploy
```
