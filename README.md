# Showroom Party — Sitio Web

Landing page de **Showroom Party**, colectivo de emprendedores locales en Tecate, B.C. Construida con [Astro](https://astro.build) como sitio 100% estático.

## Estructura

```text
/
├── public/
│   ├── images/          # Imágenes de productos (WebP optimizado) + og-image
│   └── robots.txt
├── src/
│   ├── components/      # Secciones de la página (Header, Hero, Gallery, etc.)
│   │   └── icons/       # Íconos SVG reutilizables (WhatsApp, Instagram, Facebook)
│   ├── data/
│   │   └── catalog.json # Datos del negocio: productos, categorías, contacto, horarios
│   ├── layouts/
│   │   └── Layout.astro # <head> con SEO, JSON-LD, botón flotante de WhatsApp
│   ├── pages/
│   │   └── index.astro
│   ├── styles/
│   │   └── global.css   # Design system (variables CSS, botones, cards, animaciones)
│   └── utils/
│       └── whatsapp.ts  # Helper para generar enlaces wa.me
└── astro.config.mjs     # ⚠️ Actualiza `site` con el dominio real antes de publicar
```

## Edición de contenido

Todo el contenido del negocio (teléfono, dirección, horarios, redes sociales, productos y precios) vive en `src/data/catalog.json`. Cambiarlo ahí actualiza todo el sitio — no hay que tocar componentes.

## Comandos

| Comando           | Acción                                        |
| :---------------- | :-------------------------------------------- |
| `npm install`     | Instala dependencias                          |
| `npm run dev`     | Servidor de desarrollo en `localhost:4321`    |
| `npm run build`   | Genera el sitio estático en `./dist/`         |
| `npm run preview` | Previsualiza el build antes de publicar       |

## Antes de publicar

1. Cambia `site` en `astro.config.mjs` por el dominio real (afecta canonical, og:image y sitemap).
2. Actualiza la URL del sitemap en `public/robots.txt`.
3. Si el hosting lo permite (Netlify/Vercel/Cloudflare), agrega cabeceras de seguridad (CSP, `X-Content-Type-Options: nosniff`).
