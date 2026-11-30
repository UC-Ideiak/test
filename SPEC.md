# Spec: Landing de IMPERIA — V1

## Objective

Crear, partiendo del starter Astro del repositorio, una **landing de una sola página** para una empresa ficticia de construcción especializada en impermeabilización, rehabilitación y reformas.

Público objetivo: propietarios de viviendas, comunidades de vecinos y pequeños locales comerciales que buscan un profesional para filtraciones, humedades o reforma integral. La página debe transmitir confianza técnica, explicar qué hace la empresa y facilitar una solicitud de presupuesto.

Ámbito de la V1 (según decisiones del usuario):

1. **Hero** con propuesta de valor clara y dos llamadas a la acción (ver servicios / pedir presupuesto).
2. **Servicios**: tres bloques (impermeabilización, rehabilitación, reformas) con descripción y beneficios concretos.
3. **Proceso de trabajo**: 4–5 pasos numerados, de la inspección a la garantía.
4. **Contacto**: formulario de captación de presupuesto con validación de cliente y confirmación simulada, además de teléfono/email ficticios.

No se incluyen galería de proyectos, testimonios ni FAQ en esta versión (ver *Out of Scope*).

## Tech Stack

- Astro `^7.4.2` (existing), TypeScript `^6.0.3` (existing), `@astrojs/check` `^0.9.12` (existing).
- CSS vanilla con custom properties; sin Tailwind ni librerías de estilos.
- `astro:assets` para imágenes locales optimizadas (incluido en Astro, sin integraciones nuevas).
- El generador de imágenes del entorno no estaba disponible (`Invalid credential`), así que se usan fotografías de Unsplash descargadas y guardadas en `src/assets/`; sin URLs remotas en producción y con atribución en el footer.
- Sin gestor de estado, sin backend, sin dependencias nuevas.

## Commands

```bash
pnpm install          # instalar dependencias
pnpm dev              # servidor de desarrollo en http://localhost:4321
pnpm check            # comprobación de tipos y plantillas Astro
pnpm build            # build de producción en dist/
pnpm preview          # servir el build de producción
```

## Project Structure

```text
SPEC.md                     # esta especificación (fuente de verdad de V1)
tasks/
  plan.md                   # plan técnico (fase 2)
  todo.md                   # tareas y checkpoints (fase 3)
public/
  favicon.svg               # icono vectorial propio
src/
  assets/                   # fotografías locales optimizadas (Unsplash), guardadas en el repo
    hero-obra.webp
    service-impermeabilizacion.webp
    service-rehabilitacion.webp
    service-reformas.webp
    proceso-detalle.webp
  components/
    Header.astro            # navegación + menú móvil
    Hero.astro
    Services.astro
    Process.astro
    Contact.astro
    Footer.astro
    SectionHeading.astro    # patrón compartido de títulos de sección
  data/
    site.ts                 # identidad ficticia, servicios, pasos y textos
  layouts/
    BaseLayout.astro        # <head>, metadatos, fuentes, estilos globales, skip link
  pages/
    index.astro             # composición de las secciones
  styles/
    global.css              # reset, tokens de diseño, tipografía, utilidades
```

La identidad y los textos viven en `src/data/site.ts`: cambiar nombre, teléfono, email o copy no debe requerir tocar componentes.

## Code Style

Componentes Astro con props tipadas, estilos encapsulados y clases semánticas. Ejemplo representativo:

```astro
---
import type { Service } from '../data/site';

interface Props {
  service: Service;
  index: number;
}

const { service, index } = Astro.props;
---

<article class="service">
  <span class="service__index" aria-hidden="true">0{index}</span>
  <h3>{service.title}</h3>
  <p>{service.description}</p>
</article>

<style>
  .service {
    padding: var(--space-6);
    border-top: 2px solid var(--color-accent);
  }
</style>
```

Convenciones:

- `kebab-case` para archivos; `PascalCase` para componentes; `camelCase` para variables.
- BEM ligero (`bloque__elemento`) para clases CSS; **nada de estilos inline** ni valores arbitrarios en px sueltos.
- Espaciado solo con tokens (`--space-1` … `--space-10`, escala de 0.25 rem).
- Colores solo con tokens semánticos (`--color-ink`, `--color-surface`, `--color-accent`, …).
- Un único `<h1>` por página; `<h2>` por sección; `<h3>` por servicio/paso. Sin saltos de nivel.
- Texto en español, sin `lorem ipsum` y sin placeholders genéricos de IA.

## Design Contract

Dirección **industrial sobria**, no plantilla genérica:

- Paleta: petróleo oscuro (`#12232b`), gris hormigón, blanco roto y ámbar de seguridad (`#e0902c`) como único acento. Sin degradados ni purple/indigo.
- Tipografía: sans-serif condensada/robusta para titulares (p. ej. `Arial Narrow` / system stack con `font-stretch`), sans-serif legible para cuerpo. Sin fuentes remotas: se usa la pila del sistema.
- Jerarquía: titulares grandes y apretados, cuerpo cómodo (máx. ~70 caracteres por línea), mucho contraste entre sección clara y sección oscura.
- Layout: hero a dos columnas en escritorio, servicios en rejilla de 3, proceso como lista numerada con línea conectora, contacto dividido entre datos y formulario.
- Radios de esquina pequeños (2–4 px), bordes y reglas visibles, sombras casi inexistentes.
- Estado interactivo: `:focus-visible` con contorno ámbar de 2–3 px, hover con cambio de color/borde, sin animaciones que dependan de librerías.
- Imágenes con `alt` descriptivo, `aspect-ratio` reservado y `loading="lazy"` salvo la del hero; tratadas con ligero filtro/decoloración para uniformar el conjunto.
- Se rechazan: tarjetas uniformes con sombras apiladas, degradados, iconos de stock, texto de relleno y secciones que no aporten información al visitante.

## Testing Strategy

El proyecto **no tiene runner de tests** y la V1 no añade uno. Verificación obligatoria antes de dar por terminada cada tarea:

1. `pnpm check` → sin errores de tipos ni de plantillas.
2. `pnpm build` → build de producción correcto; las imágenes se optimizan sin errores.
3. Revisión manual con `pnpm dev` en 320, 768, 1024 y 1440 px: sin desbordamiento horizontal, menú móvil usable, formulario validable, todos los enlaces de ancla funcionan.
4. Revisión de accesibilidad estática: un solo h1, orden de encabezados, `alt` en imágenes, etiquetas en campos, foco visible, contraste ≥ 4.5:1 en texto normal y ≥ 3:1 en titulares, navegación completa con teclado.

Cobertura automatizada: **no aplica en V1** (sin lógica de negocio fuera del formulario maqueta). Si en el futuro se añade lógica, se añadirá también su test con el runner que se acuerde.

## Boundaries

- **Always:** ejecutar `pnpm check` y `pnpm build` antes de dar una tarea por terminada; usar los tokens de `global.css`; centralizar textos en `src/data/site.ts`; validar el formulario antes de mostrar el mensaje de éxito; revisar foco y contraste de cada elemento interactivo.
- **Ask first:** añadir cualquier dependencia, cambiar la paleta o la identidad acordadas, incluir secciones fuera del ámbito V1, conectar el formulario a un servicio real, cambiar la estructura de `src/`.
- **Never:** commitar secretos ni datos reales de contacto; dejar imágenes remotas como dependencia de producción; desactivar `astro check`; eliminar o saltar comprobaciones para que el build pase; usar texto de relleno.

## Success Criteria

- [ ] `pnpm check` y `pnpm build` terminan con código de salida 0.
- [ ] `/` contiene, en orden: header, hero, servicios, proceso, contacto y footer.
- [ ] El `<h1>` describe la propuesta de valor; cada sección tiene un `<h2>` y el orden de encabezados es correcto.
- [ ] Los tres servicios y los 4–5 pasos del proceso están escritos en español realista y concreto (sin `lorem ipsum`).
- [ ] La navegación incluye un *skip link* y anclas que llegan a cada sección; el menú móvil se abre, cierra y es manejable con teclado.
- [ ] El formulario marca campos inválidos, muestra errores accesibles (`aria-describedby` / `aria-invalid`) y muestra un mensaje de éxito **sin realizar ninguna petición de red**.
- [ ] Sin desbordamiento horizontal a 320, 768, 1024 y 1440 px; las imágenes reservan su espacio antes de cargar.
- [ ] Todas las imágenes son locales, tienen `alt` y se sirven desde `src/assets/`.
- [ ] Contraste verificado y `:focus-visible` presente en enlaces, botones y campos.
- [ ] No se han añadido dependencias ni archivos de configuración nuevos.

## Out of Scope (Deferred)

- Galería de proyectos/casos de éxito — no seleccionada para V1.
- Testimonios y FAQ — no seleccionados para V1.
- Páginas adicionales (sobre nosotros, blog, legal) — la V1 es una sola landing.
- Envío real del formulario (email/CRM/endpoint) — se prefiere maqueta en V1.
- CMS, i18n, modo oscuro, analítica y banner de cookies — fuera del alcance de una landing estática.
- Librería de animaciones o de iconos — se prioriza peso y dependencias mínimas.

## Open Questions

- Ninguna bloqueante. La identidad IMPERIA y sus datos de contacto son ficticios y están centralizados en `src/data/site.ts` para sustituirlos por los reales cuando se disponga de ellos.
