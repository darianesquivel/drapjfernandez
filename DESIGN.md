---
name: Dra. Pamela J. Fernandez
description: Sitio de cirujana general, bariátrica y percutánea, compuesto como un atlas de cirugía impreso en sepia.
colors:
  papel: "#f2ede9"
  lamina: "#eae1da"
  arena: "#dbc2a9"
  trama-clara: "#ac8c6e"
  trama: "#86674b"
  tinta: "#533c27"
  tinta-2: "#6e5440"
  tinta-honda: "#3f2d1d"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
    fontFeature: "\"kern\", \"lnum\""
  headline:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline-closing:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  subtitle:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 500
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  nav:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
  label:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.1em"
    fontFeature: "\"tnum\""
rounded:
  none: "0px"
spacing:
  gutter: "1.25rem"
  gutter-lg: "2.5rem"
  section: "5rem"
  section-lg: "8rem"
  column-gap: "4rem"
  container: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 1.75rem"
    height: "3.5rem"
  button-primary-hover:
    backgroundColor: "{colors.tinta-honda}"
    textColor: "{colors.papel}"
  button-primary-compact:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-primary-on-ink:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.none}"
    padding: "0 1.75rem"
    height: "3.5rem"
  button-primary-on-ink-hover:
    backgroundColor: "{colors.arena}"
    textColor: "{colors.tinta}"
  button-line:
    textColor: "{colors.tinta}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "3rem"
  button-line-hover:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
  plate:
    backgroundColor: "{colors.lamina}"
    rounded: "{rounded.none}"
    padding: "1rem"
  plate-caption:
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
  legend-row:
    textColor: "{colors.tinta}"
    typography: "{typography.body}"
    padding: "0.875rem 0"
  nav-link:
    textColor: "{colors.tinta}"
    typography: "{typography.nav}"
---

# Design System: Dra. Pamela J. Fernandez

## Overview

**Creative North Star: "Lámina de atlas"**

El sitio se lee como un atlas de cirugía impreso en sepia. Cada parte importante es una lámina numerada en romanos (Lám. I a VI): un marco fino de tinta sobre papel apenas más oscuro, con su pie de lámina en versalitas y una leyenda numerada al lado que explica lo que se ve. Los dibujos son esquemas de línea grabada con trama de rayado, no ilustraciones; la foto de la doctora es la Lámina I y se trata con el mismo marco.

La densidad es de libro de consulta, no de folleto: mucho papel, columnas asimétricas sobre una grilla de 12, texto generoso para un público adulto de todas las edades y una sola grotesca en todos los roles. La jerarquía la dan el peso, el tamaño y los filetes, nunca el color: toda la paleta es una escala de un mismo marrón. El único relleno que llama la acción es el botón de turno por WhatsApp.

El movimiento tiene un solo momento autorado: en la Lámina I las líneas guía se dibujan desde la foto hacia la leyenda, y los dibujos de las demás láminas se trazan de arriba hacia abajo al entrar en pantalla. Con movimiento reducido todo aparece quieto y completo.

**Key Characteristics:**
- Láminas numeradas en romanos con filete de tinta (1.5px) y pie de lámina en versalitas.
- Leyendas numeradas con filetes: número tabular en negrita, rótulo, valor.
- Líneas guía de 1px con punto que conectan la imagen con su leyenda.
- Dibujos de línea grabada con trama de rayado a ±38°, en tinta y trama.
- Una sola grotesca autoalojada (Schibsted Grotesk) con numerales de caja alta.
- Esquinas rectas, sin sombras blandas; un único acento relleno.

## Colors

Una escala monocroma de sepia, de papel a tinta: la marca es la escala, no un color de acento.

### Primary
- **Tinta** (tinta): texto principal, filetes de lámina y de leyenda, dibujos, foco visible, fondo de la sección de cierre y relleno del botón de turno. Es el único color que llena una superficie interactiva.
- **Tinta honda** (tinta-honda): solo el hover del botón principal; un paso más oscuro de la misma tinta.

### Neutral
- **Papel** (papel): suelo de todas las páginas, header, barra flotante y texto sobre tinta.
- **Lámina** (lamina): interior de las láminas y fondo de secciones alternas ("Sobre mí", consultorio, equipo bariátrico). También texto secundario sobre tinta.
- **Arena** (arena): hover del botón invertido sobre tinta. Sin otro uso estable.
- **Tinta secundaria** (tinta-2): bajadas, rótulos de leyenda, respuestas de preguntas frecuentes, pies del footer. Derivada de la paleta para llegar a 6:1 sobre papel.
- **Trama** (trama): rayado de los dibujos y la barra de scroll. Como texto, solo en tamaños grandes (4.45:1 sobre papel).
- **Trama clara** (trama-clara): reservada para líneas. Nunca texto (2.7:1 sobre papel).

### Named Rules
**La Regla del Único Relleno.** El único bloque de color relleno interactivo es el botón de turno en tinta. Sobre la sección de tinta se invierte (papel con texto tinta), nunca se agrega un segundo color.

**La Regla de la Trama.** Trama clara es solo línea; trama es línea o texto grande; todo texto de lectura va en tinta o tinta secundaria.

**La Regla de la Paleta Fija.** Los seis valores de marca (papel, lámina, arena, trama clara, trama, tinta) son un compromiso del cliente. Los derivados (tinta secundaria, tinta honda) se obtienen oscureciendo la misma tinta, nunca cambiando de matiz.

## Typography

**Display Font:** Schibsted Grotesk (con Schibsted Fallback, Arial con métricas ajustadas, y system-ui)
**Body Font:** Schibsted Grotesk
**Label/Mono Font:** Schibsted Grotesk en versalitas espaciadas, numerales tabulares

**Character:** Una grotesca de periódico, firme y clara, con peso variable 400–900 en un único archivo latino autoalojado. Hace de titular de atlas en negrita compacta y de texto de lectura cómodo en regular.

### Hierarchy
- **Display** (700, 2.75rem en celular hasta 5.25rem en escritorio ancho, interlínea 0.98, -0.035em): solo el nombre de la doctora en el h1.
- **Subtitle** (500, 1.25rem a 1.625rem, interlínea 1.375): la línea de especialidad y zona dentro del h1, en tinta secundaria.
- **Headline** (700, 2.25rem a 3.75rem, -0.025em): títulos de sección. El cierre sube a 3rem–4.5rem.
- **Title** (700, 1.875rem a 2.75rem): título de cada especialidad junto a su lámina.
- **Lead** (400, 1.125rem a 1.25rem, interlínea 1.625): bajadas, máximo ~34rem de ancho.
- **Body** (400, 1.125rem, interlínea 1.625): texto corrido y respuestas, máximo 62ch.
- **Label** (600, 0.8125rem, 0.1em, mayúsculas, tabulares): pies de lámina y encabezados de columna del footer.
- **Nav** (600, 0.9375rem): enlaces del header.

### Named Rules
**La Regla de la Grotesca Única.** Una sola familia para todo. La jerarquía sale de peso y tamaño; no se suma una serif ni una mono.

**La Regla del Numeral Tabular.** Todo número que ordena (leyendas, láminas, matrículas, teléfono) va en numerales tabulares y en negrita.

**La Regla del Texto Generoso.** Ningún texto de lectura baja de 1.125rem; las etiquetas de 0.8125rem son solo rótulos en mayúsculas.

## Layout

Contenedor de 1320px máximo con margen lateral de 1.25rem en celular y 2.5rem desde 1000px (único breakpoint estructural, `lg` = 62.5rem). Las secciones respiran con 5rem de padding vertical en celular y 8rem en escritorio (7rem en el cierre).

En escritorio la grilla es de 12 columnas con 4rem de separación, siempre asimétrica: título en 4–5 columnas, contenido desde la columna 6 o 7. Las láminas de especialidad ocupan 5 columnas y alternan de lado; el texto, 6. El héroe parte 5/7 (9/11 desde 1280px) con la Lámina I a la izquierda ocupando dos filas. Desde 1280px las líneas guía (4.5rem) cruzan el hueco hacia la leyenda; entre 1000 y 1279px la leyenda cae debajo de la lámina y las guías no se dibujan.

En celular todo apila en una columna: nombre, especialidad, bajada y botón arriba del pliegue; lámina y leyenda debajo. Las líneas guía se ocultan. Una barra fija inferior con el botón de turno aparece solo cuando no hay otro botón de turno a la vista.

Secciones alternas sobre lámina y separadores de 1px en tinta al 20% marcan el ritmo entre partes.

## Elevation & Depth

El sistema es plano, como una página impresa. La profundidad se arma con tono (papel, lámina, tinta) y con filetes, nunca con sombras. El header fijo y la barra flotante se separan del contenido con un filete inferior o superior de 1px en tinta al 22%, que aparece al hacer scroll.

### Named Rules
**La Regla de la Página Impresa.** Sin sombras blandas, sin blur, sin elevación. Lo que se separa, se separa con un filete o con un cambio de tono.

## Shapes

Esquinas rectas en todo rectángulo: láminas, botones, monograma del logo, mapa. Los círculos existen solo como piezas del grabado: el punto de las líneas guía (6px), los rótulos numerados dentro de los dibujos y el pin del mapa.

Los bordes son el lenguaje formal. Hay tres pesos:
- **Filete de lámina** (1.5px tinta): marco de lámina, borde superior de cada leyenda, contorno del botón secundario y del monograma.
- **Filete de fila** (1px tinta al 25%): separación entre filas de leyenda y pie de lámina.
- **Filete de sección** (1px tinta al 20–22%): divisiones entre secciones, header y barra flotante.

Los íconos de interfaz son trazos (flecha, menú, más/menos) de 1.5–1.8px, dibujados en SVG o con pseudo-elementos, nunca íconos rellenos. El de WhatsApp es la única marca de terceros.

## Components

### Buttons
- **Shape:** rectángulo de esquinas rectas (0px).
- **Primary:** relleno tinta, texto papel, 700, 1.125rem, alto mínimo 3.5rem, padding horizontal 1.75rem, ícono de WhatsApp a la izquierda. Es el botón de turno y no se usa para otra cosa.
- **Hover / Focus:** hover a tinta honda en 0.2s; al presionar baja 1px. Foco con contorno de 2px tinta a 3px de distancia (papel sobre tinta).
- **Compacto (header):** misma pieza con alto 2.75rem, padding 1.25rem y 1rem de texto.
- **Invertido (sobre tinta):** relleno papel con texto tinta; hover a arena.
- **Secundario de línea:** contorno de 1.5px en el color actual, 700, alto 3rem, padding 1.25rem, flecha de trazo al final. En hover se rellena de tinta con texto papel (de papel sobre fondos de tinta). Lleva a las páginas de especialidad.

### Links
- **Estilo:** subrayado de 1px a 0.25em, en el color actual al 45%; en hover el subrayado llega al 100%. Se usan para acciones secundarias ("Pedir teleconsulta", cobertura) y enlaces del footer.

### Lámina (Signature Component)
- **Corner Style:** recta.
- **Background:** lámina; en "Sobre mí", donde la sección ya es lámina, el interior pasa a papel.
- **Border:** filete de lámina de 1.5px en tinta.
- **Internal Padding:** 0.75rem a 1rem en celular, 1rem a 2rem en escritorio.
- **Pie de lámina:** etiqueta en versalitas, a los extremos: "Lám. [romano]" a la izquierda, tema a la derecha, separado del contenido por un filete de fila. La numeración romana es única en el sitio y las páginas de especialidad reutilizan la de su lámina de inicio.

### Leyenda numerada
- **Estructura:** filete de lámina arriba, filas en grilla de 2rem + resto (3rem en pasos grandes), padding vertical 0.875rem, filete de fila abajo.
- **Número:** negrita tabular; los elementos complementarios sin número usan una raya en tinta secundaria.
- **Héroe:** en escritorio pasa a tres columnas (número, rótulo en mayúsculas de 0.875rem, valor) y cada fila recibe su línea guía.

### Línea guía
- **Estilo:** línea de 1px en tinta, 4.5rem de largo, con un punto de 6px en el extremo de la lámina. Solo en escritorio.
- **Movimiento:** se dibuja con clip-path de izquierda a derecha en 1.1s (curva ease-out-expo), con 0.35s de demora; el punto aparece después. Es el único momento autorado del sitio.

### Grabado
- **Estilo:** SVG de línea en tinta, trazos de 0.9 a 2px, tono con trama de rayado en trama a +38° y -38° recortada a cada órgano. Rótulos numerados en círculos de papel con borde tinta que corresponden a la leyenda HTML.
- **Movimiento:** se revela de arriba hacia abajo con clip-path en 1.2s al entrar en pantalla, solo con JS y sin movimiento reducido.

### Navigation
- **Header:** fijo, fondo papel, 4rem de alto (4.5rem en escritorio). Monograma "PF" en cuadro con filete y nombre a la izquierda; enlaces 0.9375rem semibold y botón compacto a la derecha. Enlaces con subrayado de 1.5px a 0.4em que aparece en hover y en la página actual. Se esconde al bajar y vuelve al subir, al acercar el mouse arriba o con foco de teclado.
- **Celular:** botón de menú de tres trazos que se cruzan; el menú cae con clip-path sobre papel, enlaces de 1.25rem con filete al 20% y botón de turno al final.

### Preguntas frecuentes
- **Estilo:** lista con filete de lámina arriba y filete de fila entre preguntas; pregunta en 700 de 1.125–1.25rem, ícono más/menos de trazo de 1.5px que rota; respuesta en tinta secundaria, máximo 62ch.

## Do's and Don'ts

### Do:
- **Do** presentar cada imagen o esquema principal como una lámina: filete de 1.5px en tinta, fondo lámina y pie "Lám. [romano] · tema" en versalitas.
- **Do** explicar lo que muestra una lámina con una leyenda numerada al lado, con números tabulares en negrita.
- **Do** dejar el botón de turno como el único relleno de tinta en cada pantalla, e invertirlo a papel sobre fondos de tinta.
- **Do** usar tinta o tinta secundaria para todo texto de lectura, a 1.125rem o más.
- **Do** separar con filetes y cambios de tono (papel, lámina, tinta), y mantener todas las esquinas rectas.
- **Do** componer en la grilla de 12 de forma asimétrica, con título angosto y contenido desplazado.
- **Do** dibujar ilustraciones nuevas como grabado de línea con trama de rayado en tinta y trama.

### Don't:
- **Don't** usar sombras blandas, blur ni tarjetas con esquinas redondeadas.
- **Don't** armar filas de tarjetas con íconos ni el héroe médico genérico de foto con titular aspiracional.
- **Don't** agregar un segundo color de acento ni rellenar otro botón con tinta.
- **Don't** poner texto en trama clara, ni texto de lectura chico en trama.
- **Don't** usar la etiqueta en versalitas como antetítulo encima de un título de sección; vive en el pie de lámina y en encabezados de columna.
- **Don't** sumar otra familia tipográfica ni íconos rellenos de librería.
- **Don't** animar texto desde transparente; el movimiento es de líneas y dibujos, y respeta prefers-reduced-motion.
