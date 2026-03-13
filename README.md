# X-Fit | Entrená más fuerte

¡Bienvenido al repositorio de la landing page de **X-Fit**! Esta es una aplicación web moderna, diseñada para representar un gimnasio premium enfocado en musculación y fuerza. Cuenta con una estética oscura (dark mode nativo), toques cinematográficos de iluminación roja (efecto neón) y una experiencia de usuario optimizada orientada a la conversión.

## 🚀 Tecnologías Principales

El proyecto está construido usando el ecosistema más reciente de desarrollo frontend:

- **Framework:** [Next.js 16/15 (App Router)](https://nextjs.org/)
- **Librería UI:** [React 19](https://react.dev/)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Tipado:** [TypeScript](https://www.typescriptlang.org/)
- **Optimizaciones:** Fuentes de Google (`next/font`) y compilador nativo integrado (`babel-plugin-react-compiler`).

## 🎨 Diseño y Secciones

El sitio fue diseñado inicialmente usando Stitch y luego estructurado de forma modular. Cuenta con un tema oscuro principal (`bg-brand-black` y `brand-red` como acento).

Las secciones que componen la single-page application (`src/app/page.tsx`) son:

1. **Header (Navbar):** Barra de navegación fija transparente con efecto desenfoque (backdrop-blur). Incluye un menú interactivo tipo hamburguesa animado en mobile.
2. **Hero:** Pantalla principal de gran impacto (`min-h-screen`) con botones de llamados a la acción, métricas en vivo y gradientes oscuros.
3. **About (Nosotros):** Descripción de la filosofía y el enfoque del gimnasio.
4. **Beneficios:** Tarjetas con las principales ventajas exclusivas, usando efectos de elevación (`card-hover`).
5. **Servicios:** Galería de servicios (Musculación, Rutinas Personalizadas, Conexión Wi-Fi) estructurado en grid con efectos de zoom sutil en imágenes generadas por IA.
6. **Entrenadores:** Tarjetas de presentación del staff técnico, usando imágenes en escala de grises que recuperan el color al hacer "hover".
7. **Galería:** Collage visual asimétrico que destaca las instalaciones premium.
8. **Planes:** Lista de abonos (Mensual vs Trimestral). Destaca especialmente la tarjeta de mayor conversión mediante sombra de neón roja y botón de acción directa.
9. **Testimonios:** Reseñas de los socios actuales.
10. **Contacto & Ubicación:** Área interactiva inferior con detalles de contacto, horarios extendidos, embed dinámico de OpenStreetMap y enlace directo de enrutamiento a Google Maps.
11. **CTA Final:** Último botón robusto con integración web a WhatsApp en un hero inferior rojo intenso.

## 📱 Funcionalidades Clave

- **Integración fluida con WhatsApp** en todos los planes y botones principales. El clic en "Seleccionar" en un plan de gimnasio ya te redirige a charlar al `+54 387 605-1991` con el mensaje preparado para la tarifa que elegiste.
- **Microinteracciones y Efectos:** Efectos CSS ultra precisos (`red-glow`, transparencias en SVG, transición natural de menú mobile a X, escala sutil en fotografía en las tarjetas).
- **Responsive Design Integral:** Pensado bajo la filosofía "mobile responsive", cada sección muta naturalmente en grillas (grids) según el tipo de pantalla en la cual se esté viendo.

## 🛠️ Instalación y Uso Local

Para correr el proyecto en tu máquina y empezar el entorno de desarrollo:

1. Asegúrate de tener **Node.js** instalado (se recomienda v20.x o superior).
2. Instala las dependencias del proyecto:
   ```bash
   npm install
   ```

3. Inicia el servidor local de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre tu navegador y navega hacia [http://localhost:3000](http://localhost:3000).

## 🗂 Estructura de Carpetas (Highlights)

```text
├── public/                 # Imágenes, íconos y assets curados del sitio (e.g., trainer_1.png)
├── src/
│   ├── app/                # Root del Next.js app router 
│   │   ├── layout.tsx      # Contenedor envolvente base, inyecta Space Grotesk Font 
│   │   └── page.tsx        # Integrador principal y punto de entrada visual
│   ├── components/
│   │   ├── layout/         # Componentes transversales: Header y Footer
│   │   └── sections/       # Aislación de lógica y vista por sección de la Landing
│   └── styles/
│       └── globals.css     # Inyección de tema v4 y helpers CSS utilities exclusivos
```

---
*Hecho para los que entrenan en serio.*
