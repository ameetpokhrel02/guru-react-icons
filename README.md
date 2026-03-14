# Guru Icons Monorepo

Professional monorepo containing the Guru React icon library and its preview website.

## 🏗️ Structure

- **`packages/guru-react-icons`**: The core React icon library.
- **`apps/guru-icons-site`**: Next.js preview gallery and documentation site.

## 🚀 Getting Started

### Prerequisites

- [pnpm](https://pnpm.io/) (v10+)
- [Node.js](https://nodejs.org/) (v18+)

### Installation

```bash
pnpm install
```

### Development

Run the preview site locally:

```bash
pnpm run dev
```

### Building

Build both the library and the site:

```bash
pnpm run build
```

### Generating Icons

If you add new SVGs to `packages/guru-react-icons/src/icons`:

```bash
pnpm run generate-icons
```

## 📦 Publishing

To publish the icon library to npm:

```bash
cd packages/guru-react-icons
npm publish --access public
```

## 📄 License

MIT © [ameetpokhrel02](https://github.com/ameetpokhrel02)
