# SPEC 01 — Brochure website one-page para residencias geriátricas

> **Estado:** Aprobado
> **Depende de:** —
> **Fecha:** 2026-11-27
> **Objetivo:** Replicar en Astro el one-page de `references/residencia-senor-de-los-milagros.html` (idéntico a los mockups desktop y mobile), con contenido centralizado en `site.config.ts` y cuatro extras del `.md` de referencia.

## Por qué existe este spec

La web es una demo-plantilla: la puerta de entrada a la app ElderlyDayCare.
Debe verse exactamente como los mockups para venderse a clientes.
Para cada cliente nuevo, el contenido debe poder cambiarse editando un solo archivo.

## Fuentes de verdad

- `references/residencia-senor-de-los-milagros.html`: estructura, textos, estilos y efectos (fuente principal).
- `references/desktop-elderly.png` y `references/mobile-elderly-brochure.png`: resultado visual esperado.
- `references/secciones-de-brochure-websites.md`: contexto. Solo entran los extras listados en el alcance.

## Alcance

**Entra:**

- Las 12 secciones del HTML, en el mismo orden: Header/Navbar, Hero, Stats, Nosotros, Servicios, Vida diaria (timeline), Portal de familias, Testimonios, FAQ, CTA final, Contacto y Footer.
- Elementos flotantes: barra de progreso de scroll y botón de WhatsApp (pulso y burbuja a los 8 s).
- Todos los efectos del HTML:
  - reveal fade-up, con entradas laterales solo en desktop;
  - header transparente que pasa a sólido con blur;
  - scroll-spy con un indicador que se desliza;
  - menú móvil a pantalla completa, con stagger y la hamburguesa que se convierte en X;
  - Ken Burns en la ilustración del hero;
  - count-up de stats;
  - íconos SVG que se dibujan;
  - carrusel de servicios con swipe en mobile;
  - timeline que se dibuja;
  - celular que sube y pantallas que rotan cada 3.5 s;
  - acordeón FAQ con una pregunta abierta a la vez;
  - shine en el botón del CTA.
- Ilustraciones SVG del HTML (fachada del hero, tarjeta de cita de Nosotros), idénticas.
- Extras del `.md`:
  1. **Slider de testimonios:** swipe (`scroll-snap`), autoplay lento, flechas, dots y comillas animadas al cambiar de slide. Usa 3 testimonios de ejemplo, marcados con la nota "Testimonios de ejemplo para la demo.".
  2. **Google Maps real:** `<iframe loading="lazy">` en lugar del mapa SVG.
  3. **CTA final con degradado animado:** el fondo se mueve lento, además del shine del botón.
  4. **Clip-path reveal en Nosotros:** la tarjeta de cita se revela como una cortina y reemplaza la entrada lateral `rv-l`.
- Todo el contenido en `src/brochure/site.config.ts`.
- Fuentes self-hosted con `@fontsource/playfair-display` y `@fontsource/nunito-sans`.
- Respeto de `prefers-reduced-motion`, como en el HTML.
- Los links al Portal (navbar, menú móvil, CTA "Ingresar al portal" y footer) van a `https://elderly-daycare.vercel.app/` y abren en otra pestaña.

**Fuera de alcance (specs futuros):**

- Fotos reales o `<Image>` de Astro en lugar de los SVG.
- Formulario de contacto.
- Galería de fotos, feature strip de íconos, parallax y precios publicados (descartados en el `.md`).
- Redes sociales en el footer.
- Páginas reales de "Política de privacidad" y "Libro de reclamaciones" (siguen con `href="#inicio"`, como en el HTML).
- Multi-idioma, SEO avanzado (schema FAQ, Open Graph) y analytics.
- Multi-cliente: más de un `site.config.ts` o selección por variable de entorno.

## Estructura de archivos

```
src/
  brochure/
    site.config.ts
    sections/
      header/        Header.astro, MobileMenu.astro
      hero/          Hero.astro, HeroIllustration.astro
      stats/         Stats.astro
      about/         About.astro
      services/      Services.astro, ServiceIcon.astro
      daily-life/    DailyLife.astro
      portal/        Portal.astro, PhoneMockup.astro
      testimonials/  Testimonials.astro
      faq/           Faq.astro
      final-cta/     FinalCta.astro
      contact/       Contact.astro
      footer/        Footer.astro
    floating/        ScrollProgress.astro, WhatsAppButton.astro
    shared/          Button.astro, SectionHeading.astro, reveal.ts, motion.ts, tokens.css
  layouts/Layout.astro
  pages/index.astro
```

Se eliminan `src/components/Welcome.astro`, `src/assets/astro.svg` y `src/assets/background.svg`.

## Modelo de datos

```ts
// src/brochure/site.config.ts
export interface SiteConfig {
  brand: { kicker: string; name: string; description: string };
  portalUrl: string;               // 'https://elderly-daycare.vercel.app/'
  contact: {
    whatsapp: string;              // '51993383057' → https://wa.me/51993383057
    phoneDisplay: string;          // '+51 993 383 057'
    email: string;
    address: string;
    hoursInfo: string;
    hoursResidence: string;
    mapEmbedUrl: string;           // https://www.google.com/maps?q=<dirección>&output=embed
    mapDirectionsUrl: string;
    note: string;                  // 'Datos de contacto de ejemplo.'
  };
  nav: { label: string; sectionId: string }[];  // inicio, nosotros, servicios, vida, contacto
  hero: { eyebrow: string; title: string; subtitle: string; primaryCta: string; secondaryCta: string };
  stats: { items: { value: number | string; label: string }[]; note: string };  // number → count-up
  about: { eyebrow: string; title: string; body: string; quote: string; quoteAuthor: string; checklist: string[] };
  services: { eyebrow: string; title: string; items: { icon: ServiceIconName; title: string; text: string }[] };
  dailyLife: { eyebrow: string; title: string; subtitle: string; items: { time: string; title: string; text: string }[] };
  portal: { eyebrow: string; title: string; text: string; benefits: string[]; cta: string };
  testimonials: { eyebrow: string; title: string; note: string; items: { quote: string; author: string; relation: string }[] };
  faq: { title: string; note: string; items: { question: string; answer: string }[] };
  finalCta: { title: string; text: string; cta: string };
  footer: { legalLinks: { label: string; href: string }[]; credit: string };
}

type ServiceIconName = 'nursing' | 'doctor' | 'therapy' | 'nutrition' | 'cognitive' | 'rooms';
```

Convenciones:

- Los valores iniciales son los textos exactos del HTML de referencia.
- Las pantallas del celular (Signos vitales, Fotos, Pagos) son un mock fijo dentro de `PhoneMockup.astro`, no van en el config.
- El enlace de WhatsApp se arma con un helper único a partir de `contact.whatsapp`, sin repetir la URL.
- Tokens CSS en `tokens.css`, con los mismos nombres del HTML: `--p`, `--pd`, `--h`, `--g`, `--gl`, `--gt`, `--l`, `--l2`, `--c`, `--ink`, `--mut`, `--line`. Breakpoint único de desktop: `900px`.

## Plan de implementación

1. **Base.**
   - Instalar `@fontsource/playfair-display` (500, 600, 700) y `@fontsource/nunito-sans` (400, 600, 700, 800).
   - Crear `shared/tokens.css` con las variables, la base, `.w`, `.band`, `.eb`, `.note`, `.rv` y el bloque de reduced-motion del HTML.
   - Actualizar `Layout.astro`: `lang="es"`, título, fuentes, tokens y un script inline que agrega la clase `js` a `<html>`.
   - Borrar Welcome y los assets. `index.astro` renderiza un `<main>` vacío.
   - `npm run build` pasa.
2. **Contenido.** Crear `site.config.ts` con el tipo `SiteConfig` y todos los textos del HTML, más 3 testimonios de ejemplo, `mapEmbedUrl` y `portalUrl`.
3. **Compartidos.**
   - `Button.astro`: variantes `primary`, `outline` y `gold`, prop `shine`, y prop `external` para abrir en otra pestaña.
   - `SectionHeading.astro`: eyebrow, h2 e intro.
   - `motion.ts`: `prefersReducedMotion()`.
   - `reveal.ts`: un solo `IntersectionObserver` para `.rv`, `.it`, `.draw` y `.clip`, inicializado una vez desde el Layout.
4. **Header.**
   - `Header.astro`: navbar desde `nav`, botón Portal a `portalUrl`, header sólido al hacer scroll y scroll-spy con indicador.
   - `MobileMenu.astro`: pantalla completa con stagger, cierre con Esc, bloqueo del scroll del body y `aria-expanded`.
   - `ScrollProgress.astro`: barra de progreso.
5. **Hero.** `Hero.astro` + `HeroIllustration.astro`, con el SVG exacto, Ken Burns y el texto escalonado (`--d`).
6. **Stats.** `Stats.astro`: grilla de 2 columnas en mobile y 4 en desktop. Count-up con easing cúbico en 1.4 s, solo para valores numéricos.
7. **Nosotros.** `About.astro`: split con checklist. La tarjeta de cita usa `clip-path: inset(0 100% 0 0)` → `inset(0)` al entrar en pantalla. El texto entra desde la derecha en desktop.
8. **Servicios.**
   - `Services.astro`: carrusel `scroll-snap` en mobile, con flechas, teclado y la pista "Desliza para ver más →". En desktop, grilla de 3 columnas.
   - `ServiceIcon.astro`: los 6 SVG del HTML con `pathLength="1"` y efecto draw.
9. **Vida diaria.** `DailyLife.astro`: la timeline se renderiza en el servidor (no con `innerHTML`), en 1 columna en mobile y 2 en desktop. La línea y el punto se dibujan con delay alternado.
10. **Portal.**
    - `Portal.astro`: beneficios y CTA a `portalUrl`.
    - `PhoneMockup.astro`: 3 pantallas con crossfade cada 3.5 s y dots. Sin rotación si hay reduced-motion.
11. **Testimonios.** `Testimonials.astro`:
    - track `scroll-snap`, 1 testimonio visible y flechas prev/next;
    - dots clicables y autoplay cada 6 s;
    - el autoplay se pausa en hover, foco o touch, y se desactiva con reduced-motion;
    - las comillas hacen un fade+scale al cambiar de slide;
    - debajo, la nota de ejemplo.
12. **FAQ.** `Faq.astro`: acordeón renderizado en el servidor, con la primera pregunta abierta, `grid-template-rows` animado, "+" que rota a "×" y `aria-expanded`/`aria-controls`.
13. **CTA final.**
    - `FinalCta.astro`: botón gold con shine que lleva a WhatsApp.
    - Fondo: un pseudo-elemento con un degradado de `--p` a `--pd` se desplaza con `transform: translateX` en un loop de unos 12 s. Se anima solo `transform`, nunca `background-position`.
14. **Contacto.** `Contact.astro`:
    - datos de contacto y nota;
    - `<iframe>` de Maps con `loading="lazy"`, `title` y `referrerpolicy="no-referrer-when-downgrade"`, misma altura y radio que el placeholder;
    - botón "Cómo llegar" a `mapDirectionsUrl`.
15. **Footer.** `Footer.astro`: 3 columnas en desktop (marca, Navegación, Familias), Portal a `portalUrl`, links legales y la línea de copyright.
16. **WhatsApp flotante.** `WhatsAppButton.astro`: aparece al pasar el 60 % del hero y tiene un anillo de pulso. La burbuja sale una vez a los 8 s y se cierra con ×.

Cada paso agrega su componente a `index.astro` y deja el sitio compilando (`npm run build`).

## Criterios de aceptación

- [ ] `npm run build` termina sin errores ni warnings de TypeScript.
- [ ] La consola del navegador no muestra errores al cargar ni al recorrer la página.
- [ ] A 1280 px de ancho, la página coincide visualmente con `desktop-elderly.png`: mismo orden, colores, tipografías, textos y distribución en columnas.
- [ ] A 390 px de ancho, la página coincide visualmente con `mobile-elderly-brochure.png`.
- [ ] A 390 px no hay scroll horizontal en ninguna sección.
- [ ] Cambiar un texto o el número de WhatsApp en `site.config.ts` lo actualiza en todos los lugares donde aparece.
- [ ] Ningún componente de `sections/` contiene textos de contenido hardcodeados, salvo el mock fijo de `PhoneMockup.astro`.
- [ ] Todos los links al Portal apuntan a `https://elderly-daycare.vercel.app/` y abren en otra pestaña.
- [ ] Todos los links de WhatsApp apuntan a `https://wa.me/51993383057`.
- [ ] El header es transparente arriba y sólido con blur después de 10 px de scroll.
- [ ] El indicador del navbar se desliza al link de la sección visible.
- [ ] En mobile, la hamburguesa abre el menú a pantalla completa con stagger y Esc lo cierra.
- [ ] Los números de los stats suben de 0 al valor final al entrar en pantalla.
- [ ] En mobile, el carrusel de servicios responde al swipe y a las flechas. En desktop se ve una grilla de 3×2.
- [ ] La timeline dibuja su línea y sus puntos al entrar en pantalla.
- [ ] Las pantallas del celular rotan cada 3.5 s y los dots acompañan el cambio.
- [ ] El slider de testimonios avanza solo cada 6 s, se pausa en hover y responde al swipe, a las flechas y a los dots.
- [ ] En la FAQ, abrir una pregunta cierra la anterior y el "+" rota.
- [ ] El fondo del CTA final se mueve y el botón muestra el shine.
- [ ] El iframe de Google Maps no se carga hasta acercarse por scroll (`loading="lazy"`).
- [ ] El botón de WhatsApp aparece después del hero y la burbuja sale una sola vez a los 8 s.
- [ ] Con `prefers-reduced-motion: reduce`, no hay ninguna animación y todo el contenido es visible.
- [ ] La página no hace requests a `fonts.googleapis.com`.
- [ ] Todos los elementos interactivos se pueden usar con teclado y muestran un `:focus-visible` dorado.

## Decisiones

- **Sí:** HTML y mockups como fuente principal, más 4 extras del `.md` elegidos explícitamente.
- **No:** el resto de los extras del `.md` (fotos con Ken Burns, redes en el footer, pulso cada 4–5 s). Quedan fuera para no desviarse de los mockups.
- **Sí:** `site.config.ts` único. Permite usar la web como plantilla, cambiando un archivo por cliente.
- **No:** textos hardcodeados en los componentes. Impediría reutilizar la web.
- **Sí:** CSS scoped de Astro con tokens globales. Se reutiliza el CSS del HTML tal cual y no se agregan dependencias.
- **No:** Tailwind. Obligaría a traducir todo el CSS y agrega una dependencia.
- **Sí:** Screaming Architecture con `src/brochure/sections/<sección>/`, `floating/` y `shared/`.
- **Sí:** SVG del HTML, sin fotos. Así coincide con los mockups.
- **Sí:** `@fontsource`, sin el CDN de Google. Es más rápido y no depende de terceros.
- **Sí:** scripts vanilla en `<script>` de Astro, más un solo `IntersectionObserver` de reveal compartido. Sin frameworks ni librerías de animación.
- **Sí:** timeline y FAQ renderizadas en el servidor. Así funcionan sin JS y evitan el `innerHTML` del HTML original.
- **Sí:** todos los links al Portal van a la URL de la app, también el del navbar, por pedido explícito.
- **Sí:** los links al Portal abren en otra pestaña (`target="_blank" rel="noopener noreferrer"`), por pedido explícito. Así la web sigue abierta.
- **Sí:** el degradado del CTA se anima con `transform` sobre un pseudo-elemento, por la regla de animar solo `transform` y `opacity`.
- **Sí:** testimonios de ejemplo marcados como tales, según la advertencia del `.md`.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| El iframe de Maps no carga (bloqueador o sin red). | El contenedor tiene fondo `--l2`, así que queda un bloque neutro. El botón "Cómo llegar" sigue funcionando. |
| El autoplay del slider molesta o mueve la página. | Se pausa con hover, foco o touch. Con reduced-motion no hay autoplay. Solo hace scroll dentro del track, nunca de la página. |
| El clip-path o las entradas laterales generan scroll horizontal en mobile. | `overflow-x: clip` en `body`, como en el HTML. Las entradas laterales solo se aplican a partir de 900 px. |
| Los scripts por componente duplican listeners de scroll. | Cada script registra un solo listener `passive`, y el reveal se centraliza en `reveal.ts`. |

## Lo que **no** está en este spec

- Fotos reales en lugar de las ilustraciones SVG.
- Formulario de contacto.
- Redes sociales y páginas legales reales.
- SEO avanzado, analytics y multi-idioma.
- Soporte de múltiples clientes en el mismo repo.

Cada uno de estos puntos, si se hace, va en su propio spec.
