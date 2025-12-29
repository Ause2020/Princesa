# Princesa de Piel Tostada

Un disco sobre la luz que irradias.

## 🎵 Descripción

Sitio web interactivo para el álbum "Princesa de Piel Tostada" con reproductor de música integrado y narrativas poéticas.

## 🚀 Instalación y Desarrollo

**Prerrequisitos:** Node.js 20+ y npm

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Ejecutar en modo desarrollo:
   ```bash
   npm run dev
   ```

3. El sitio estará disponible en `http://localhost:3000`

## 📦 Build para Producción

Para crear la versión de producción:

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`.

Para previsualizar el build de producción:

```bash
npm run preview
```

## 🌐 Despliegue

El proyecto está listo para ser desplegado en cualquier servicio de hosting estático como:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

Simplemente apunta el servicio a la carpeta `dist/` después de ejecutar `npm run build`.

## 📁 Estructura del Proyecto

```
├── public/
│   ├── canciones/      # Archivos de audio
│   └── cubierta/       # Imagen de portada
├── components/         # Componentes React
├── App.tsx            # Componente principal
└── constants.ts       # Datos del álbum y canciones
```

## 🎨 Tecnologías

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## 📝 Licencia

Privado - Todos los derechos reservados
