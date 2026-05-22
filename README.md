# KAIZEN FUSION — Chef Takahashi

Landing page de alta cocina japonesa fusión. Proyecto estático en HTML5, CSS3 y JavaScript vanilla, sin dependencias de build.

## Estructura del proyecto

```
/
├── index.html
├── README.md
│
├── assets/
│   ├── images/
│   │   ├── hero/        # Imagen principal del hero
│   │   ├── dishes/      # Platos destacados
│   │   ├── chef/        # Retrato del chef
│   │   └── gallery/     # Reservado para futura galería propia
│   ├── icons/           # Iconografía local (vacío — Font Awesome via CDN)
│   └── fonts/           # Fuentes locales (vacío — Google Fonts via CDN)
│
├── css/
│   ├── variables.css    # Tokens de diseño + fuentes
│   ├── reset.css        # Reset y normalización
│   ├── base.css         # Tipografía, contenedores y utilidades
│   ├── components.css   # Botones, formulario, modal
│   ├── sections.css     # Estilos por sección (nav, hero, intro, etc.)
│   └── responsive.css   # Media queries
│
└── js/
    ├── navigation.js    # Estado scrolled del navbar
    ├── animations.js    # Reveal on scroll + parallax hero
    ├── scroll.js        # Smooth scroll para anchors
    ├── gallery.js       # Modal de menú + envío de formulario
    └── main.js          # Orquestador (bootstrap on DOMContentLoaded)
```

## Ejecución local

Abre `index.html` directamente en el navegador o sirve la carpeta con cualquier servidor estático:

```bash
npx serve .
# o
python -m http.server 8000
```

## Despliegue

El proyecto es 100 % estático y compatible con:

- **GitHub Pages** — sube el repo y activa Pages en la rama principal.
- **Netlify** — drag & drop de la carpeta o conexión vía Git.
- **Vercel** — `vercel deploy` desde la raíz.

No requiere variables de entorno ni paso de build.

## Stack

- HTML5 semántico
- CSS3 con custom properties (sin preprocesador)
- JavaScript vanilla (sin frameworks)
- Google Fonts: Inter + Playfair Display
- Font Awesome 6 para iconos sociales
