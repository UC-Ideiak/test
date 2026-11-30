# Tasks: Landing de IMPERIA — V1

Plan técnico: `tasks/plan.md` · Especificación: `SPEC.md`

## Phase 1: Foundation

- [x] **Task 1 — Tokens de diseño, reset y layout base**
  - Acceptance: `global.css` con paleta petróleo/hormigón/ámbar y escala de espaciado; `BaseLayout.astro` con `lang="es"`, meta description, viewport, skip link y estilos globales; `index.astro` usa el layout; `favicon.svg` propio.
  - Verify: `pnpm check` y `pnpm build` sin errores; la página raíz renderiza.
  - Files: `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `public/favicon.svg`.

- [x] **Task 2 — Modelo de contenido**
  - Acceptance: `site.ts` exporta identidad ficticia, 3 servicios, 4–5 pasos del proceso y contacto, con tipos TS; textos realistas en español.
  - Verify: `pnpm check`.
  - Files: `src/data/site.ts`.

## Checkpoint: Foundation

- [x] `pnpm check` y `pnpm build` limpios.
- [x] Base lista antes de añadir secciones.

## Phase 2: Core Sections

- [x] **Task 3 — Header y hero**
  - Acceptance: anclas a las 4 secciones; menú móvil con `aria-expanded`/`aria-controls` y cierre con Escape; hero con un único `<h1>`, dos CTA y foto local con `alt`.
  - Verify: `pnpm check`, `pnpm build`, revisión a 320 px sin overflow y con teclado.
  - Files: `src/components/Header.astro`, `src/components/Hero.astro`, `src/pages/index.astro`, `src/assets/hero-obra.webp`.

- [x] **Task 4 — Servicios**
  - Acceptance: `SectionHeading.astro` reutilizable; 3 servicios desde `site.ts` con `<h3>`, descripción, beneficios e imagen local optimizada.
  - Verify: `pnpm check`, `pnpm build`, rejilla revisada a 320/768/1024 px.
  - Files: `src/components/SectionHeading.astro`, `src/components/Services.astro`, `src/pages/index.astro`, `src/assets/service-*.webp` (3).

- [x] **Task 5 — Proceso de trabajo**
  - Acceptance: 4–5 pasos numerados desde `site.ts` en `<ol>`, con línea conectora y estilo coherente.
  - Verify: `pnpm check`, `pnpm build`, lectura correcta en móvil.
  - Files: `src/components/Process.astro`, `src/pages/index.astro`, `src/assets/proceso-detalle.webp`.

## Checkpoint: Core Sections

- [x] Hero + servicios + proceso visibles y navegables.
- [x] Sin desbordamiento horizontal a 320/768/1024 px (verificado en navegador en Task 7).

## Phase 3: Capture and Polish

- [x] **Task 6 — Contacto y footer**
  - Acceptance: datos ficticios y formulario con validación accesible (`aria-describedby`, `aria-invalid`), confirmación `role="status"`, `:focus-visible` y sin peticiones de red; footer con ancla de volver arriba.
  - Verify: `pnpm check`, `pnpm build`, probar envío inválido/válido con DevTools (Network sin peticiones).
  - Files: `src/components/Contact.astro`, `src/components/Footer.astro`, `src/pages/index.astro`.

- [x] **Task 7 — Accesibilidad y responsive final**
  - Acceptance: encabezados ordenados, alt text, etiquetas, contraste ≥ 4.5:1, foco visible, teclado completo, sin overflow a 320/768/1024/1440 px, imágenes con espacio reservado.
  - Verify: `pnpm check`, `pnpm build`, revisión con la checklist de accesibilidad disponible.
  - Files: ajustes puntuales en `src/styles/global.css` y componentes afectados (≤ 5).

## Checkpoint: Complete

- [x] Todos los criterios de éxito de `SPEC.md` verificados.
- [x] Build final correcto y listo para revisión.

## Resultado de la verificación en navegador (Task 7)

- [x] `pnpm check` y `pnpm build` sin errores.
- [x] Sin desbordamiento horizontal a 320 / 768 / 1024 / 1440 px (320 px corregido con `minmax(0, 1fr)` y `overflow-wrap: anywhere`).
- [x] Un único `h1`; jerarquía `h1 → h2 → h3`; anclas sin destinos rotos; imágenes con `alt` y visibles sin errores de carga.
- [x] Menú móvil: `aria-expanded` y visibilidad correctos; Escape cierra y devuelve el foco al botón.
- [x] Formulario: 5 errores accesibles en envío vacío, foco en el primer campo inválido, mensaje de éxito en envío válido y **0 peticiones de red**.
- [x] axe-core 4.13 (WCAG 2.0/2.1/2.2 A+AA): 0 violaciones tras ajustar `--color-accent-dark` a `#96520a` y el eyebrow de la sección oscura.
- [x] Consola del navegador sin errores.

## Correcciones de la revisión independiente

- [x] Eliminado `<link rel="canonical">` que apuntaba a `localhost` al no existir dominio de despliegue (`src/layouts/BaseLayout.astro`).
- [x] Indicador de foco ámbar oscuro (`#96520a`) en fondos claros y ámbar (`#e0902c`) en cabecera/hero/footer oscuros: ≥ 3:1 contra el fondo adyacente (WCAG 2.2 SC 1.4.11).
- [x] Todo el texto visible migrado a `site.ts` (`copy`) para cumplir el contrato de centralización del contenido.
- [x] Validación de teléfono corregida: exige 9 dígitos reales, no 9 caracteres de formato.
- [x] `tabindex="-1"` en `<main id="contenido">` para fiabilidad del skip link en Safari.
- [x] CSS muerto eliminado (`.button--outline`, `.sr-only`).
- [x] Verificación final repetida: `pnpm check` / `pnpm build` limpios, axe-core 0 violaciones, 0 peticiones de red y foco con los colores esperados.

- [ ] Auditoría con lector de pantalla real (VoiceOver/NVDA): **no ejecutada** en este entorno; queda como verificación manual pendiente para el revisor.

## Publicación (GitHub Pages)

- [x] `astro.config.mjs` con `site: https://www.ucideiak.com` y `base: /test` para la subruta de Pages (la URL `uc-ideiak.github.io/test/` redirige al dominio propio).
- [x] Favicon y rutas de assets bajo `/test/`; verificado con preview en `http://127.0.0.1:4322/test/`.
- [x] `.github/workflows/deploy.yml` con la acción oficial de Astro y `actions/deploy-pages`.
- [x] `.github/workflows/ci.yml` con `pnpm check` y `pnpm build`.
- [x] `README.md` con requisitos, comandos y despliegue.
- [x] Verificación en navegador bajo `/test/`: sin overflow, imágenes y favicon cargados, menú y formulario correctos, 0 peticiones de red y 0 violaciones de axe-core.
- [x] Repositorio `UC-Ideiak/test` hecho público y Pages habilitado con Source = GitHub Actions (acciones manuales del propietario).
- [x] Deploy verificado: workflow `Deploy to GitHub Pages` en verde y sitio en vivo con HTTP 200 en `https://www.ucideiak.com/test/`.
- [x] Verificación en la URL pública: sin overflow a 320/768/1024/1440, sin anclas ni imágenes rotas, consola sin errores, menú y formulario correctos, 0 peticiones de red y 0 violaciones de axe-core.

## Handoff para la siguiente sesión

**Alcance y decisiones aceptadas:** V1 cerrada según `SPEC.md` (hero + servicios + proceso + contacto maqueta), estilo industrial petróleo/ámbar sin gradientes, español, una sola página. El usuario aprobó `SPEC.md` y `tasks/plan.md` con «adelante». Tras fallar el generador de imágenes eligió fotos de Unsplash descargadas; para publicar eligió hacer el repo público. Todo eso ya está ejecutado.

**Estado actual:** V1 terminada, revisada y publicada. No hay tareas de implementación pendientes. Árbol de trabajo limpio; `main` rastrea `origin/main` en `a4c5090`. Los cambios están commiteados y pusheados (no hay nada sin subir).

**Único pendiente:** auditoría manual con lector de pantalla real (VoiceOver/NVDA). No se pudo ejecutar en este entorno; requiere revisor humano. Si se hace, conviene repetir también el recorrido de teclado en Safari, no solo Chromium.

**Comandos de verificación y resultados exactos:**
- `pnpm check` → 0 errores, 0 warnings. `pnpm build` → 1 página, 15 variantes WebP, sin errores.
- Verificación con Playwright + axe-core 4.13: sin overflow a 320/768/1024/1440 px; 1 solo `h1`; jerarquía `h1 → h2 → h3`; 0 anclas rotas; 0 imágenes rotas; 0 errores de consola; menú con `aria-expanded` y Escape que devuelve el foco; formulario con 5 errores accesibles, foco en el primer inválido, confirmación `role="status"` y **0 peticiones de red**; **0 violaciones** WCAG 2.0/2.1/2.2 A+AA.
- En vivo: `curl -sL https://www.ucideiak.com/test/` → 200; favicon y CSS bajo `/test/` → 200; ambos workflows (`CI`, `Deploy to GitHub Pages`) en verde para `a4c5090`.
- Los scripts `/tmp/opencode/verify*.mjs` son efímeros: si no existen, recrearlos; el detalle de cómo arrancar Chromium está en `AGENTS.md`.

**Riesgos / rarezas observadas:**
- `https://api.github.com/repos/UC-Ideiak/test/pages` devolvió 404 incluso con Pages funcionando; no tomarlo como señal de que esté desactivado. El criterio fiable es el workflow en verde y el HTTP 200 en la URL pública.
- Existe un dominio personalizado a nivel de cuenta que redirige `uc-ideiak.github.io/*` a `www.ucideiak.com/*`. Si cambia, actualizar `site` en `astro.config.mjs` y el README.
- No hay `gh` CLI ni token; las operaciones de GitHub se hicieron por SSH o API pública. Cambiar visibilidad o activar Pages requirió acción manual del propietario.
- No se han tocado secretos ni datos reales: identidad y contacto son ficticios (`.example`).

**Qué hacer al empezar:** leer `AGENTS.md`, `SPEC.md`, `tasks/plan.md`, este archivo y ejecutar `git status -sb` antes de asumir cualquier estado. No inferir aprobaciones nuevas de esta conversación: si aparece un cambio de alcance, preguntar.
