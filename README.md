# Santo Rosario

Web instalable para rezar el rosario paso a paso, en español, inglés y portugués. Funciona sin internet y no usa servidor ni cuentas: las preferencias y el avance se guardan en el dispositivo.

## Comandos

```bash
npm install       # una sola vez
npm run dev       # desarrollo, en http://localhost:5173
npm test          # pruebas de la lógica del rezo
npm run build     # versión final, en dist/
npm run preview   # revisar la versión final
```

## Publicación

Se publica en https://rosario.urdalab.dev con Cloudflare (Workers, solo archivos estáticos), según `wrangler.jsonc`. Con el repositorio conectado en el panel de Cloudflare, cada `git push` a `main` actualiza la web:

- Comando de compilación: `npm run build`
- Comando de despliegue: `npx wrangler deploy`

El contenido de `dist/` también sirve en cualquier otro hosting estático con HTTPS, en la raíz de un dominio. Si cambia el dominio, se cambia también en `src/pages/meta.ts` y `public/robots.txt`.

## Dónde está cada cosa

- `src/content/es.ts`, `en.ts`, `pt.ts`: todos los textos y oraciones.
- `src/content/media.ts`: pinturas y audios. Los archivos van en `public/`.
- `src/lib/steps.ts`: el orden de las oraciones.
- `src/lib/mysteries.ts`: misterios de cada día y jaculatorias de cada motivo.
- `src/lib/theme.ts`: colores y tamaños de letra.
- `src/components/`: las pantallas.
- `src/pages/`: las páginas en español para el buscador (cómo rezar, misterios dolorosos, letanías y difuntos). Se convierten en HTML al compilar; su dirección, título y descripción están en `meta.ts`. Cada una tiene además su carpeta con un `index.html` en la raíz.
- `public/compartir.png`: la imagen que aparece al compartir un enlace.

## Contenido pendiente

- Citas bíblicas: todas en inglés y portugués (`quote` vacío). Las de español son una adaptación propia de la traducción de Félix Torres Amat; falta que las revise un sacerdote.
- Pinturas: las 20 (`image` vacío; el nombre de la pintura aparece al poner la imagen). Revisar la licencia de cada archivo.
- Audios de reflexión: el reproductor aparece solo donde haya uno.
- Revisión de las oraciones en los tres idiomas.
