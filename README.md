# IMPERIA — landing de demostración

Landing estática de una empresa **ficticia** de impermeabilización, rehabilitación y reformas. El formulario es una maqueta: valida en el navegador y muestra una confirmación simulada, sin enviar datos ni hacer peticiones de red.

## Requisitos

- Node.js 22 o superior
- pnpm 12 (`packageManager` fijado en `package.json`)

## Comandos

```bash
pnpm install
pnpm dev        # servidor local
pnpm check      # comprobación de tipos y Astro
pnpm build      # genera dist/
pnpm preview    # sirve dist/ localmente
```

## Estructura

- `src/data/site.ts`: identidad, textos y datos de contacto (ficticios).
- `src/styles/global.css`: tokens de diseño y estilos globales.
- `src/components/`: cabecera, hero, servicios, proceso, contacto y footer.
- `src/assets/`: fotografías locales de Unsplash, optimizadas por `astro:assets`.
- `SPEC.md`, `tasks/plan.md`, `tasks/todo.md`: especificación y seguimiento del proyecto.

## Despliegue

Publicado con GitHub Pages en **https://www.ucideiak.com/test/** (la URL `https://uc-ideiak.github.io/test/` redirige a ella por el dominio personalizado configurado en la cuenta).

- `astro.config.mjs` define `site: https://www.ucideiak.com` y `base: '/test'` porque Pages sirve los proyectos en una subruta. Las rutas internas y el favicon respetan ese prefijo.
- `.github/workflows/deploy.yml` compila y despliega en cada push a `main` mediante la acción oficial de Astro y `actions/deploy-pages`.
- `.github/workflows/ci.yml` ejecuta `pnpm check` y `pnpm build` en pull requests y pushes a `main`.
- El repositorio debe ser **público** para usar Pages con GitHub Free. GitHub publica el sitio en internet aunque el repositorio sea privado si el plan lo permite.

Para desplegar en otro dominio, cambia `site` en `astro.config.mjs` y ajusta `base` si la raíz del sitio deja de ser `/test/`. Para publicar en la raíz de un dominio propio, usa un repo `<owner>.github.io` y elimina `base`.
