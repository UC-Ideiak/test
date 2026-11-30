# Implementation Plan: Landing de IMPERIA

Source spec: `SPEC.md` (V1 aprobada)

## Overview

Convertir el starter de Astro en una landing estática de una sola página para una empresa ficticia de impermeabilización, rehabilitación y reformas. Se construye por capas verticales: primero la base (tokens, layout y contenido), después cada sección completa y finalmente una pasada de accesibilidad y ajuste responsive. Cada tarea deja la página en estado compilable y visible.

## Architecture Decisions

- **Un layout, una página, componentes por sección.** `BaseLayout.astro` posee `<head>`, metadatos, skip link, fuentes del sistema y CSS global; `index.astro` solo compone `Header`, `Hero`, `Services`, `Process`, `Contact` y `Footer`. Evita duplicar estructura HTML y mantiene un único `<h1>`.
- **Contenido centralizado y tipado.** `src/data/site.ts` exporta `site`, `services`, `processSteps` y tipos derivados. Los componentes solo renderizan datos; cambiar la identidad ficticia no requiere editar plantillas.
- **CSS con tokens, sin frameworks.** `src/styles/global.css` define reset, paleta petróleo/hormigón/ámbar, escala de espaciado y tipografía. Cada componente usa estilos encapsulados de Astro con BEM ligero; se prohíben estilos inline y valores arbitrarios.
- **Imágenes locales optimizadas.** Se generan cinco imágenes propias y se guardan en `src/assets/`. Se importan en los componentes y se renderizan con el componente `<Image />` de `astro:assets`, con `alt`, `width`/`height` y `loading="lazy"` salvo hero. Sin URLs remotas en producción.
- **Interactividad mínima con JavaScript nativo.** El menú móvil (`aria-expanded`/`aria-controls`, cierre con Escape) y el formulario (validación, `aria-invalid`, mensaje `role="status"`, sin `fetch`) viven en scripts `<script>` locales de sus componentes. Sin librerías ni estado global.
- **Verificación con las herramientas existentes.** `pnpm check` + `pnpm build` tras cada tarea; revisión manual de anclas, teclado y breakpoints. No se instala runner de tests porque la V1 no tiene lógica de negocio que probar.

## Dependency Graph

```text
global.css (tokens)
        │
        ├── BaseLayout.astro ──────────────┐
        │                                  │
site.ts (datos + tipos) ──┬── Hero.astro   │
                          ├── Services.astro
                          ├── Process.astro
                          ├── Contact.astro
                          └── Header.astro / Footer.astro

src/assets/*.webp ──> Hero / Services / Process

Componentes + assets ──> index.astro ──> build
```

Orden de construcción: `global.css` → `site.ts` → `BaseLayout` → secciones → composición en `index.astro` → pulido. Los archivos de datos y las imágenes son hojas independientes y pueden prepararse en paralelo con la base.

## Task List

### Phase 1: Foundation

- [ ] **Task 1:** Tokens de diseño, reset y layout base.
  - Acceptance: `global.css` con paleta/escala; `BaseLayout.astro` con `lang="es"`, meta description, viewport, skip link y estilos globales; `index.astro` usa el layout; `favicon.svg` propio.
  - Verify: `pnpm check`, `pnpm build`, la página raíz renderiza sin errores.
  - Files: `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `public/favicon.svg`.
- [ ] **Task 2:** Modelo de contenido de la identidad ficticia.
  - Acceptance: `site.ts` exporta identidad, tres servicios, 4–5 pasos del proceso y datos de contacto, con tipos TS; textos en español concreto, sin relleno.
  - Verify: `pnpm check`.
  - Files: `src/data/site.ts`.

### Checkpoint: Foundation

- [ ] `pnpm check` y `pnpm build` limpios.
- [ ] Estructura base y tokens visibles en la página antes de añadir secciones.

### Phase 2: Core Sections

- [ ] **Task 3:** Header y hero.
  - Acceptance: navegación con anclas a las cuatro secciones, menú móvil accesible con botón `aria-expanded` y cierre con Escape; hero con un `<h1>`, subtítulo, dos CTA y foto local con `alt`.
  - Verify: `pnpm check`, `pnpm build`, revisión manual a 320 px (menú usable, sin overflow).
  - Files: `src/components/Header.astro`, `src/components/Hero.astro`, `src/pages/index.astro`, `src/assets/hero-obra.webp`.
- [ ] **Task 4:** Sección de servicios.
  - Acceptance: `SectionHeading.astro` reutilizable; tres servicios renderizados desde `site.ts`, cada uno con `<h3>`, descripción, beneficios e imagen local optimizada.
  - Verify: `pnpm check`, `pnpm build`, revisión de rejilla a 320/768/1024 px.
  - Files: `src/components/SectionHeading.astro`, `src/components/Services.astro`, `src/pages/index.astro`, `src/assets/service-*.webp` (3).
- [ ] **Task 5:** Sección de proceso de trabajo.
  - Acceptance: 4–5 pasos numerados desde `site.ts`, con orden semántico (lista `<ol>`), línea conectora y detalle visual coherente con la paleta.
  - Verify: `pnpm check`, `pnpm build`, revisión manual de lectura en móvil.
  - Files: `src/components/Process.astro`, `src/pages/index.astro`, `src/assets/proceso-detalle.webp`.

### Checkpoint: Core Sections

- [ ] Hero + servicios + proceso visibles y navegables en la página única.
- [ ] Sin desbordamiento horizontal a 320/768/1024 px.

### Phase 3: Capture and Polish

- [ ] **Task 6:** Contacto y footer.
  - Acceptance: bloque con teléfono/email ficticios y formulario (nombre, teléfono/email, tipo de trabajo, mensaje); validación con mensajes accesibles, `:focus-visible`, confirmación `role="status"` y **cero peticiones de red**; footer con identidad y ancla de volver arriba.
  - Verify: `pnpm check`, `pnpm build`, envío inválido y válido probado manualmente con DevTools (pestaña Network sin peticiones).
  - Files: `src/components/Contact.astro`, `src/components/Footer.astro`, `src/pages/index.astro`.
- [ ] **Task 7:** Accesibilidad y responsive final.
  - Acceptance: orden de encabezados correcto, alt text, etiquetas de formulario, contraste ≥ 4.5:1, foco visible, navegación completa con teclado, sin overflow a 320/768/1024/1440 px, imágenes con espacio reservado.
  - Verify: `pnpm check`, `pnpm build`, revisión guiada por la checklist de accesibilidad de la skill `accessibility-engineering` (o revisión manual si no hay herramientas de auditoría disponibles).
  - Files: ajustes puntuales en `src/styles/global.css` y componentes afectados (≤ 5).

### Checkpoint: Complete

- [ ] Todos los criterios de éxito de `SPEC.md` comprobados.
- [ ] `pnpm build` final correcto y lista para revisión del usuario.

## Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Las fotografías de stock descargadas no encajan en el estilo industrial | Med | Elegir imágenes con descripción coherente, recortarlas a un formato común y decolorarlas con CSS para uniformar. |
| Astro 7 / `astro:assets` con API distinta a la esperada | Med | Verificar la API con `pnpm check` en cuanto se introduzca la primera imagen (Task 3) y ajustar antes de replicar al resto. |
| Menú móvil con overflow o foco perdido | Med | Usar `hidden`/`aria-expanded`, probar a 320 px y con Tab/Escape desde la primera implementación. |
| Formulario accesible solo en apariencia | High | Usar etiquetas reales, `aria-describedby`, `aria-invalid` y `role="status"`; confirmar que no se envía nada por red. |
| Sin runner de tests, regresiones silenciosas | Low | Ejecutar check/build en cada tarea y revisión manual en los checkpoints; no añadir dependencias solo para testear. |

## Parallelization Opportunities

- Las cinco fotografías se pueden descargar en paralelo mientras se escriben `global.css` y `site.ts`.
- Los componentes de sección son independientes entre sí **después** de que existan tokens y datos; se construyen en orden para mantener coherencia visual.
- La revisión de accesibilidad puede ejecutarse en paralelo con el build final.

## Open Questions

- Ninguna. El plan deriva directamente de la V1 aprobada en `SPEC.md`.
