# Landing Page Generator

An AI-powered landing page generator that enables users to quickly create **modern, responsive, and customizable landing pages** with real-time preview, smooth animations, and clean UI patterns.

🔗 **Live Demo:** [https://landing-page-generator-taupe.vercel.app/](https://landing-page-generator-taupe.vercel.app/)

---

## ✨ Features

* ⚡ Generate landing pages instantly
* 🎨 Customizable themes & color palettes
* 🌗 Light / Dark mode toggle
* 🧩 Reusable and scalable component structure
* 🎥 Smooth animations using Framer Motion
* 📱 Fully responsive (mobile, tablet & desktop)
* 🔄 Real-time preview while editing

---

## 🛠️ Tech Stack

* **React** – Component-based UI development
* **TypeScript** – Type safety and maintainability
* **Tailwind CSS** – Utility-first styling
* **Framer Motion** – Animations and transitions
* **Vite** – Fast build tool and dev server

---

## 📂 Project Structure

```
src/
├── assets/        # Images, icons, and static files
├── components/    # Reusable UI components
├── pages/         # Page-level components
├── styles/        # Global styles (if any)
├── types/         # TypeScript type definitions
├── App.tsx
└── main.tsx
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Idraezy/Landing-Page-Generator.git
```

### 2. Navigate into the project directory

```bash
cd Landing-Page-Generator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

---

## 🧪 Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## 🎯 Use Cases

* Startup landing pages
* SaaS product showcases
* Portfolio landing pages
* Marketing and campaign pages

---

## 🧠 Future Improvements

* Export generated landing pages
* AI content generation for copy
* SEO optimization controls
* Template library
* Authentication & saved projects

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the project
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📄 License

This project is open-source and available under the **MIT License**.

---

## 💚 Credits

Built with 💚 by **Idraezy**

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
