# Product

<!-- impeccable:product-schema 1 -->

Fuente de verdad del sitio drafernandez.com.ar. Datos confirmados por el
responsable del sitio el 2026-12-01. Lo que figura como **PENDIENTE** no se
completa con supuestos: se pregunta.

## Platform

web

## Users

- **Paciente potencial** (adulto, Zona Norte del GBA o CABA) que busca una
  cirujana para obesidad (cirugía bariátrica), una patología de cirugía general
  (vesícula, hernias, pared abdominal) o un procedimiento percutáneo. Llega
  desde Google o por recomendación, mayormente desde el celular, y quiere saber
  rápido: quién es, qué trata, dónde atiende, si le sirve su cobertura y cómo
  pedir turno.
- **Familiar o derivador** que verifica nombre, matrícula y lugares de atención
  antes de recomendarla.

## Product Purpose

Sitio profesional de la Dra. Pamela Judith Fernandez. Su único trabajo es
convertir visitas en consultas por WhatsApp para pedir turno, con información
clara, verificable y sin promesas. Éxito = más mensajes de WhatsApp para turno
(evento `generate_lead`).

## Positioning

Cirujana con formación UBA en cirugía general (residencia en el Hospital Eva
Perón, ex Castex), fellowship en cirugía bariátrica (Hospital de Clínicas) y
diplomatura en radiología intervencionista (USAL): reúne cirugía general,
bariátrica y percutánea en una misma profesional. Integra el equipo
interdisciplinario Bariátrica Integral. Atiende en consultorio privado en
Nordelta y en hospital público.

## Operating Context

- **Nombre profesional:** Dra. Pamela J. Fernandez (nombre legal: Pamela Judith
  Fernandez). **Siempre sin tilde en "Fernandez".**
- **Especialidad:** Cirugía General, Bariátrica y Percutánea.
- **Matrícula:** MN 167712 · MP 456054. Visible al menos en el footer y en
  "Sobre mí".
- **Consultorio privado (sede principal):** Sanatorio Las Lomas – Sede Nordelta,
  Av. de los Lagos 6785, Nordelta, Tigre (CP 1670), Buenos Aires. Miércoles de
  8:00 a 11:30 hs.
- **Hospital público:** Hospital Interzonal General de Agudos "Eva Perón" (ex
  Castex), Av. Dr. Ricardo Balbín 3200, General San Martín. Solo se informa que
  atiende ahí; sin días ni horarios publicados. CTA: "Consultar días por
  WhatsApp".
- **Modalidad:** presencial y **teleconsulta** (se coordina por WhatsApp).
- **Turnos:** **solo por WhatsApp** al +54 9 11 2880-8666 (wa.me/5491128808666),
  con mensaje pre-escrito. No hay teléfono para llamadas como canal de turnos,
  ni email, ni sistema de turnos online.
- **Dónde opera:** Sanatorio Las Lomas (San Isidro, Nordelta, Hills), Clínica
  Ángelus, IMAC, Clínica del Sol, Sanatorio Finochietto, Clínica Providencia,
  Hospital Bocalandro (lista de /centros, vigente).
- **Equipo de cirugía bariátrica** (Bariátrica Integral) listado en
  /cirugia-bariatrica: vigente.

## Capabilities and Constraints

- Stack: Astro 5 + Tailwind 4, estático, deploy en Vercel (DNS en Vercel).
  Sin migrar de framework.
- Dominio canónico: `https://drafernandez.com.ar` (sin www); www redirige 308.
- Sin formularios que pidan datos de salud o síntomas. El contacto es solo para
  turnos y consultas administrativas, por WhatsApp.
- **Cobertura:** atiende particulares. No se publica ninguna obra social ni
  prepaga; se invita a consultar la cobertura por WhatsApp.
- **PENDIENTE:** días de atención en el Hospital Eva Perón (no se publican).
- No tiene redes sociales ni perfil de Google Business verificado: no hay
  `sameAs`. La doctora no va a hacer la verificación por video de Google
  Business Profile.

## Brand Commitments

- **Paleta beige/marrón: se mantiene** (#f2ede9, #eae1da, #dbc2a9, #ac8c6e,
  #86674b, #533c27).
- Logo actual: provisorio, **se puede rediseñar**.
- Tipografía: **se puede cambiar** por una moderna, profesional y adecuada a
  salud (autoalojada).
- Voz: español rioplatense, **de vos**. Profesional, clara y cálida.

- **Estilo (decisión del 2026-12-01):** sutil y profesional, en el espíritu
  de la versión anterior del sitio (fondos beige suaves, tarjetas redondeadas,
  foto circular, tipografía liviana). Sin dibujos de anatomía. Se descartó la
  dirección "Lámina de atlas" por no parecer de una doctora.

## Evidence on Hand

- Una sola foto real de la doctora: `public/hero-image.webp` (599×718, fondo
  circular). No hay fotos del consultorio.
- Formación (UBA, residencia Eva Perón, fellowship Hospital de Clínicas,
  diplomatura USAL) y matrículas.
- Preguntas frecuentes en `src/data/faq.ts`: aprobadas por la doctora.
- Logos de Sanatorio Las Lomas y Bariátrica Integral.
- **No existen** testimonios, reseñas, casos, estadísticas, años de
  experiencia ni resultados. No se inventan ni se sugieren.

## Product Principles

1. **Claridad en segundos:** quién es, qué trata, dónde atiende, con qué
   cobertura y cómo pedir turno, sin tener que buscar.
2. **WhatsApp siempre a mano:** un solo canal de turno, presente en cada sección
   sin tapar contenido.
3. **Sitio regulado:** sin promesas de curación ni resultados garantizados, sin
   antes/después, sin lenguaje sensacionalista.
4. **Verificable:** nombre, especialidad y matrícula visibles; datos
   consistentes entre web, JSON-LD y Google.
5. **Liviano:** rápido en celulares de gama media y redes móviles.

## Accessibility & Inclusion

WCAG 2.2 AA: contraste AA en todo texto, foco visible, un solo h1, nombres
accesibles que incluyan el texto visible, prefers-reduced-motion respetado.
Público adulto de todas las edades: tamaños de texto generosos.
