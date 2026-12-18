# NutriFront

Frontend del sitio **NutriJavi**: landing page de asesoría nutricional construida con React 18 + Vite 6 y Framer Motion.

## Estructura

```
NutriFront/
├── index.html            # Punto de entrada HTML (fuentes de Google)
├── public/imgs/          # Imágenes estáticas (fotos, logos)
├── src/
│   ├── main.jsx          # Montaje de React
│   ├── App.jsx           # Composición de secciones
│   ├── components/       # Header, Hero, About, Proceso, Footer, BackToTop, SocialButton (CSS Modules)
│   ├── services/api.js   # Cliente HTTP hacia NutriBack
│   └── styles/           # Estilos globales y tokens de diseño
└── vite.config.js        # Config de Vite + proxy /api hacia el backend
```

## Uso

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
npm run preview
```

## Conexión con el backend

El backend vive en el repositorio [NutriBack](https://github.com/Boriss-tech/NutriBack).

- **Desarrollo:** Vite redirige `/api/*` a `http://localhost:3001` (cambiable con `BACKEND_URL`).
- **Producción:** copia `.env.example` a `.env` y define `VITE_API_URL` con la URL pública del backend.
