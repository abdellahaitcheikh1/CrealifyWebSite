# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```

## Vidéos

Les fichiers MP4 sont volumineux et **ne sont pas dans git** (voir `.gitignore`).

- En local : placez-les dans `public/videos/` (`pyjama_femme.mp4`, `bestef.mp4`, `serrur_service.mp4`) et `public/videos2/` (`lghazi.mp4`, `pandauniform-sanslogo.mp4`, `Para_WearBamabo.mp4`, `produit_temu.mp4`, `tod-nouhaila.mp4`).
- En production : hébergez-les sur un CDN/stockage (Cloudflare R2, Bunny, S3…) en gardant les mêmes chemins `/videos/...` et `/videos2/...`, puis définissez `VITE_VIDEO_BASE_URL=https://votre-cdn.com` au build.
- Conseil : MP4 H.264 + AAC, 720×1280, < 8 Mo chacun, `-movflags +faststart`.
