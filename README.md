# Pitside Documentation

## Getting Started with Docusaurus

[Docusaurus Docs](https://docusaurus.io)

### Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/en/download/) 20 or newer
- npm (package managers)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/pitside/pitside-docs.git
cd pitside-docs
```

2. Install the dependencies:

```bash
npm install
```

### Running Docusaurus

To start the development server, run:

```bash
npm run docs:dev
```

To build the static site into `build/` and preview it, run:

```bash
npm run docs:build
npm run docs:preview
```

### Project layout

- `docs/` - documentation pages (Markdown/MDX), served from the site root
- `sidebars.ts` - docs sidebar
- `src/pages/` - standalone pages, including the home page
- `src/css/custom.css` - theme colors and global styles
- `static/` - files copied as-is, such as the logos
- `docusaurus.config.ts` - site configuration
