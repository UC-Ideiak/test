# Agent Skills (OpenCode)

This project uses skills installed under `.opencode/skills/` (or a compatible path).

## Core Rules

- If a task matches a skill, invoke it with the `skill` tool before acting.
- Skills are located in `.opencode/skills/<skill-name>/SKILL.md`.
- Follow the skill workflow strictly; do not partially apply it.
- Never skip required steps such as spec, plan, or test when a skill demands them.

## Intent → Skill Mapping

Map the user's intent to the matching skill automatically:

- Feature / new functionality → `spec-driven-development`, then `incremental-implementation` and `test-driven-development`
- Planning / breakdown → `planning-and-task-breakdown`
- Bug / failure / unexpected behavior → `debugging-and-error-recovery`
- Code review → `code-review-and-quality`
- Refactoring / simplification → `code-simplification`
- API or interface design → `api-and-interface-design`
- UI work → `frontend-ui-engineering`

## Execution Model

For every request:

1. Determine if any skill applies (even a small chance).
2. Load the skill with `skill({ name: "<skill-name>" })`.
3. Follow the skill workflow exactly.
4. Only proceed to implementation once required steps are complete.

## Project quick context

- **Stack:** Astro 7 (static), TypeScript, pnpm 12 (`packageManager` fijado), Node ≥ 22. Sin framework de UI; dependencias solo `astro`, `@astrojs/check`, `typescript`.
- **Comandos:** `pnpm dev`, `pnpm check`, `pnpm build`, `pnpm preview`.
- **Estructura:** textos e identidad en `src/data/site.ts` (`site`, `copy`, `navItems`, `services`, `processSteps`); tokens en `src/styles/global.css`; componentes en `src/components/`; fotos WebP locales en `src/assets/` vía `astro:assets`.
- **Alcance V1:** una landing en español para la marca ficticia IMPERIA. El formulario de contacto es una maqueta: valida en navegador y muestra confirmación simulada, sin backend ni peticiones de red.
- **Publicación:** https://www.ucideiak.com/test/ (GitHub Pages, repo público `UC-Ideiak/test`; `https://uc-ideiak.github.io/test/` redirige al dominio propio). `astro.config.mjs` usa `site: https://www.ucideiak.com` y `base: /test`. Workflows en `.github/workflows/`.
- **Git/auth:** `gh` no está instalado; la clave SSH autentica como `UC-Ideiak`. Con GitHub Free, Pages no funciona en repos privados; el sitio publicado es público aunque el repo sea privado.

## Gotchas aprendidos en esta sesión

- En Astro 7, `import.meta.env.BASE_URL` es `/test` **sin** barra final: hay que añadirla al concatenar (el favicon quedó `/testfavicon.svg`).
- Sin dominio de despliegue conocido, mejor no emitir `<link rel="canonical">`: apuntaba a `localhost`.
- Contraste de foco: el ámbar `#e0902c` no llega a 3:1 sobre fondos claros; usar `#96520a` en claros y ámbar en secciones oscuras.
- El overflow a 320 px venía de `min-width: auto` en un item de grid: `minmax(0, 1fr)` + `overflow-wrap: anywhere` lo resolvió.
- `ImageMetadata` es un tipo global en Astro 7: importarlo desde `astro:assets` rompe `astro check`.
- No hay Chrome ni MCP de DevTools en el entorno; se usó Playwright vía `pnpm dlx` con librerías extraídas en `/tmp/opencode/libs/root/usr/lib/x86_64-linux-gnu` (`LD_LIBRARY_PATH=...`). Los scripts de verificación en `/tmp/opencode/` son efímeros.
- El generador de imágenes falló con `Invalid credential`; las fotos son de Unsplash, guardadas localmente y atribuidas en el footer.
- `actions/deploy-pages` falla con 404 si Pages no está habilitado: hay que elegir Source = GitHub Actions en Settings → Pages y relanzar el workflow.
