---
name: Dra. Pamela J. Fernandez
description: Sitio de cirujana general, bariátrica y percutánea en Nordelta; consultorio sutil y profesional en papel, arena y tinta, orientado a pedir turno por WhatsApp.
colors:
  papel: "#f2ede9"
  lamina: "#eae1da"
  arena: "#dbc2a9"
  trama: "#86674b"
  tinta: "#533c27"
  tinta-2: "#6e5440"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
    fontFeature: "\"kern\", \"lnum\""
  headline:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.375
  body:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  button:
    fontFamily: "Schibsted Grotesk, Schibsted Fallback, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  card: "1.5rem"
  pill: "9999px"
spacing:
  gutter: "1.25rem"
  gutter-lg: "2.5rem"
  section: "5rem"
  section-lg: "7rem"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 2rem"
    height: "3.5rem"
  button-primary-hover:
    backgroundColor: "{colors.trama}"
    textColor: "{colors.papel}"
  button-primary-on-ink:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pill}"
  button-primary-on-ink-hover:
    backgroundColor: "{colors.lamina}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3rem"
  card:
    backgroundColor: "{colors.papel}"
    rounded: "{rounded.card}"
  card-soft:
    backgroundColor: "{colors.lamina}"
    rounded: "{rounded.card}"
  chip:
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.375rem 0.875rem"
  icon-badge:
    textColor: "{colors.tinta}"
    rounded: "{rounded.pill}"
    size: "3rem"
---

# Design System: Dra. Pamela J. Fernandez

## Overview

**Creative North Star: "El consultorio sereno"**

El sitio se siente como la sala de espera de un consultorio privado bien cuidado: papel cálido, arena suave, tinta marrón para todo lo que se lee y un único gesto de acción, el botón píldora para pedir turno por WhatsApp. Es la versión anterior del sitio, pulida: profesional y cercana, sin conceptos de autor. Lo que da profundidad no son ilustraciones sino superficies redondeadas que flotan apenas sobre el fondo y un movimiento 3D contenido que hace que las tarjetas entren girando levemente y respondan al mouse.

La densidad es baja y la lectura, rápida: cada sección abre con un título centrado y una bajada en tinta secundaria, y debajo una grilla de tarjetas. La foto real de la doctora, recortada en círculo con un aro de profundidad detrás, es la única imagen protagonista. Los íconos son de línea, del mismo grosor en todo el sitio, siempre dentro de un círculo arena.

Rechazos confirmados por la usuaria: el héroe médico genérico de stock y los mundos conceptuales (la dirección "Lámina de atlas", con grabados y dibujos de anatomía, se construyó y se descartó por no parecer de una doctora ni profesional).

**Key Characteristics:**
- Paleta monocroma cálida: papel, lámina, arena, trama y tinta; nada fuera de esa familia.
- Fondos de sección en degradés verticales suaves entre tonos vecinos, sin cortes duros.
- Tarjetas redondeadas (1.5rem) con sombra difusa y tintada, sin borde.
- Botones píldora: primario en tinta, secundario con contorno.
- Schibsted Grotesk en seminegrita para títulos, regular para texto.
- Movimiento 3D: entrada del hero, revelado al hacer scroll con giro en X, inclinación con puntero fino; todo apagado con movimiento reducido.

## Colors

Una sola familia de marrones cálidos, del papel a la tinta; el contraste viene del valor, no del tono.

### Primary
- **Tinta** (`tinta`): todo el texto principal, el botón primario, el monograma PF, los números de pasos, el pin del mapa, el foco visible y la selección. También el fondo de la sección de cierre (en degradé desde Tinta secundaria).

### Secondary
- **Trama** (`trama`): estado hover del botón primario, pulgar de la barra de scroll y el aro detrás de la foto del hero (a 35% de opacidad). No se usa para texto de cuerpo.

### Neutral
- **Papel** (`papel`): fondo base del sitio, del header, del menú celular, de la barra flotante y de las tarjetas. Texto y botón sobre tinta.
- **Lámina** (`lamina`): fondo de secciones alternas (vía degradé), de las preguntas abiertas o en hover y del hover del botón sobre tinta.
- **Arena** (`arena`): siempre mezclada con transparencia: fondo de chips (40%), de los círculos de íconos (45%), hover del botón de contorno (35%), el resplandor radial del hero (50%) y el pie del degradé de la sección consultorio (60%).
- **Tinta secundaria** (`tinta-2`): bajadas, descripciones, etiquetas de datos y texto de apoyo. Contraste 6:1 sobre papel (AA). Es el inicio del degradé del cierre.

### Named Rules
**The Una Familia Rule.** Ningún color fuera de papel, lámina, arena, trama y tinta. Los matices se obtienen con `color-mix` o alfa de estos mismos valores, nunca con un tono nuevo.

**The Tinta Lee Rule.** El texto va en Tinta o Tinta secundaria. Trama y Arena nunca llevan texto de cuerpo.

**The Degradé Sin Corte Rule.** Las secciones pasan de un fondo al siguiente con degradés verticales entre tonos vecinos (papel a lámina, lámina a arena 60%, tinta secundaria a tinta), y cada sección arranca en el color en que terminó la anterior.

## Typography

**Display Font:** Schibsted Grotesk (variable 400–900, recortada a latín; fallback métrico sobre Arial, luego system-ui)
**Body Font:** Schibsted Grotesk

**Character:** Una sola grotesca, clara y algo editorial, que separa jerarquías solo por peso y tamaño: seminegrita ajustada para títulos, regular aireada para leer. Cifras de caja alta (`lnum`) en todo el sitio.

### Hierarchy
- **Display** (600, 2.5rem en celular a 3.75rem en escritorio, 1.05, -0.03em): el h1 de cada página (nombre de la doctora en la home, título de especialidad, centros, 404).
- **Subtitle** (400, 1.25rem a 1.5rem, en Tinta secundaria): la especialidad y zona debajo del nombre, dentro del mismo h1.
- **Headline** (600, 1.875rem a 3rem, -0.02em): títulos de sección, siempre centrados sobre su bajada.
- **Title** (600, 1.25rem a 1.5rem): títulos de tarjeta.
- **Body** (400, 1.125rem, 1.625): bajadas y párrafos; respuestas de preguntas limitadas a 62ch, bajadas a 42rem.
- **Label** (600, 0.875rem): etiquetas de datos clave, chips, encabezados chicos dentro de tarjetas. En minúscula natural, sin versalitas ni tracking abierto.

### Named Rules
**The Peso No Grito Rule.** La jerarquía sale de peso 600 y tamaño; nunca de mayúsculas sostenidas, tracking abierto ni pesos 800–900.

**The Título Equilibrado Rule.** h1–h3 llevan `text-wrap: balance` y tracking negativo; los párrafos, `text-wrap: pretty`.

## Layout

Contenedor centrado de 1200px con márgenes laterales de 1.25rem en celular y 2.5rem desde 62.5rem (el único breakpoint propio, `lg`). Las secciones tienen 5rem de aire vertical en celular y 7rem en escritorio. Cada sección abre con un bloque de título y bajada centrado (máx. 42rem) y sigue con una grilla: tres columnas para especialidades, cuatro para los pasos de la primera consulta, 7/5 sobre 12 para consultorio y mapa, dos para sobre mí. En celular todo apila en una columna y los botones ocupan el ancho completo.

El hero es una grilla de dos columnas en escritorio (texto a la izquierda, foto circular a la derecha); en celular la foto va arriba, chica, y el texto centrado. El panel de datos clave flota entre el hero y especialidades. Las páginas internas usan un hero centrado de 48rem con ícono en círculo, h1 y un botón primario.

El header es fijo, se esconde al bajar y reaparece al subir, al acercar el mouse arriba o con foco de teclado. En celular aparece una barra inferior fija con el botón de turno, oculta mientras el hero o el cierre (que ya tienen su botón) están a la vista.

Las secciones bajo el pliegue usan `content-visibility: auto`, nunca en secciones con hijos `position: fixed`. `main` recorta el desborde horizontal (`overflow-x: clip`) para que las tarjetas en perspectiva no generen scroll lateral; en `body` no sirve porque se propaga a la ventana.

## Elevation & Depth

Sistema de superficies que flotan apenas: sombras difusas, grandes y tintadas en tinta (nunca negras), con dispersión negativa para que la sombra quede debajo y no alrededor. Sumado a eso, profundidad real en 3D: contenedores con `perspective`, tarjetas que entran girando y responden al puntero, y la foto del hero separada en Z de su aro.

### Shadow Vocabulary
- **Tarjeta** (`box-shadow: 0 18px 40px -28px rgb(83 60 39 / 0.35)`): toda tarjeta de contenido.
- **Panel flotante** (`box-shadow: 0 1px 0 rgb(255 255 255 / 0.6) inset, 0 24px 50px -30px rgb(83 60 39 / 0.45)`): el panel de datos clave, con un filo de luz arriba.
- **Botón** (`box-shadow: 0 12px 24px -16px rgb(83 60 39 / 0.8)`): botón primario.
- **Header con scroll** (`box-shadow: 0 8px 24px -20px rgb(83 60 39 / 0.6)`): aparece solo después de bajar 8px, junto a un borde inferior de tinta al 12%.
- **Barra flotante** (`box-shadow: 0 -10px 24px -18px rgb(83 60 39 / 0.5)`): la barra de turno en celular, hacia arriba.

### Motion
- **Entrada del hero**: texto y foto suben 14px y aparecen en 0.9s con `cubic-bezier(0.16, 1, 0.3, 1)`; la foto con 0.12s de demora. También el hero de las páginas internas.
- **Revelado 3D al hacer scroll** (`data-reveal`): la tarjeta parte con opacidad 0, `translate: 0 28px` y `rotate: x 14deg`, y llega a su lugar en 0.9s (opacidad en 0.7s), escalonada 90ms por hermano. Usa las propiedades individuales `rotate` y `translate` para no pisar el `transform` de la inclinación. Solo se oculta si hay JS (`.js`) y siempre termina en opacidad 1.
- **Inclinación con puntero** (`data-tilt="N"`, N = grados máximos, 4–8): `rotateX/rotateY` siguiendo el mouse; vuelve en 0.5s al salir. Solo corre con `(hover: hover) and (pointer: fine)`; en celular no.
- **Perspectiva**: el contenedor de las tarjetas reveladas lleva `perspective` entre 1100px y 1400px.
- **Movimiento reducido**: con `prefers-reduced-motion: reduce` no hay entrada, ni revelado, ni inclinación; las transiciones bajan a 0.01ms y el contenido se ve quieto y completo.

### Named Rules
**The Sombra Tintada Rule.** Toda sombra es `rgb(83 60 39 / α)` con dispersión negativa. Nunca negro puro, nunca sombras duras desplazadas.

**The 3D Con Freno Rule.** El giro es leve (14° de entrada, 4–8° de inclinación), siempre termina en reposo plano y desaparece con movimiento reducido o puntero grueso. Cada contenedor con tarjetas 3D lleva `perspective`, y `main` mantiene `overflow-x: clip`.

## Shapes

Formas blandas y sin aristas: tarjetas y paneles con esquinas de 1.5rem, botones, chips, íconos, monograma y foto en círculo o píldora completa. No hay bordes de contorno en las tarjetas; la separación la dan la sombra y el cambio de tono. Las líneas que aparecen son finas y en tinta con alfa (12–20%): divisores del panel de datos, filas del menú celular, el borde de 1.5px de los botones de contorno (45% del color del texto) y el aro del hero.

## Components

### Buttons
Píldoras firmes y táctiles; el texto del botón dice la acción completa.
- **Shape:** píldora completa (`pill`).
- **Primary:** fondo Tinta, texto Papel, 600 a 1.0625rem, alto mínimo 3.5rem, 2rem de padding lateral, ícono de WhatsApp a la izquierda. Es el único llamado a la acción principal: pedir turno.
- **Hover / Focus:** pasa a Trama y sube 1px (0.25s); vuelve a 0 al presionar. Foco: contorno de 2px en Tinta con 3px de separación (en Papel sobre fondos de tinta).
- **Secundario de contorno:** transparente, borde de 1.5px al 45% del color del texto, alto 3rem; en hover el borde se completa y aparece un fondo arena al 35%. Para acciones alternativas (teleconsulta, ver especialidad, cómo llegar, consultar cobertura).
- **Sobre tinta:** en el cierre el primario se invierte a Papel con texto Tinta; hover a Lámina.
- **Compacto de header:** el mismo primario con alto 2.75rem y texto de 1rem.

### Chips
- **Style:** píldora de fondo Arena al 40%, sin borde, texto Tinta 600 a 0.875rem, padding 0.375rem 0.875rem.
- **Uso:** datos breves y listas cortas de procedimientos dentro de una tarjeta, y la matrícula. No son interactivos.

### Cards / Containers
- **Corner Style:** 1.5rem.
- **Background:** Papel (tarjeta) o Lámina mezclada 70% con Papel (tarjeta suave, para preguntas y subítems).
- **Shadow Strategy:** sombra de tarjeta para la tarjeta; la tarjeta suave no lleva sombra.
- **Border:** ninguno.
- **Internal Padding:** 1.5rem a 2rem (hasta 2.5rem en páginas internas).
- **Movimiento:** las tarjetas de contenido llevan revelado 3D y la mayoría inclinación con puntero.

### Icon Badge
Ícono de línea (trazo 1.7, puntas redondeadas, basado en Tabler) dentro de un círculo de 3rem con fondo Arena al 45% y trazo Tinta; 3.5rem en tarjetas de especialidad, 4rem en el hero de páginas internas.

### Navigation
- **Escritorio:** header fijo de 4.5rem en Papel, monograma PF y nombre a la izquierda, enlaces de 0.9375rem 500 con subrayado que aparece en hover y en la página actual, y el botón primario compacto al final.
- **Celular:** header de 4rem con botón de menú de tres líneas que se transforma en cruz; el menú cubre la pantalla bajo el header y se abre con un recorte vertical de 0.4s. Enlaces grandes (1.25rem) separados por líneas de tinta al 15%, y el botón primario al pie.

### Panel de datos clave
Signature de la home: un único panel Papel de 1.5rem con sombra de panel flotante que asoma al pie del hero, con cuatro datos (matrícula, consultorio, horario, cobertura), cada uno con su icon badge, etiqueta en Tinta secundaria y valor en 500. Separadores finos de tinta al 12% entre columnas, o entre filas en celular. Revela en 3D al entrar.

### Foto del hero
Retrato real recortado en círculo, con un aro de 1.5px en Trama al 35% detrás, desplazado -30px en Z, y la foto adelantada 40px en Z dentro de un contenedor con `perspective: 1100px` e inclinación de 8°. Sobre un resplandor radial de Arena.

### Preguntas frecuentes
Acordeón nativo (`details`) sobre tarjeta suave; la pregunta en 1.125rem 600 y un signo más dibujado con dos trazos de 1.5px que gira a menos al abrir. Abierta o en hover, la tarjeta pasa a Lámina.

## Do's and Don'ts

### Do:
- **Do** usar el botón primario en Tinta para pedir turno por WhatsApp, y el de contorno para cualquier acción secundaria; ambos en píldora.
- **Do** apoyar las tarjetas en Papel con radio de 1.5rem y la sombra tintada `0 18px 40px -28px rgb(83 60 39 / 0.35)`.
- **Do** pasar de una sección a la siguiente con degradés verticales entre tonos vecinos de la paleta.
- **Do** poner los íconos de línea dentro de un círculo Arena al 45%, con trazo 1.7.
- **Do** darle `perspective` al contenedor de cualquier grupo de tarjetas con `data-reveal` o `data-tilt`, y mantener `overflow-x: clip` en `main`.
- **Do** desactivar entrada, revelado e inclinación con `prefers-reduced-motion: reduce`, y la inclinación con puntero grueso.
- **Do** escribir el texto de apoyo en Tinta secundaria y el principal en Tinta.

### Don't:
- **Don't** usar fotos genéricas de stock médico ni ilustraciones conceptuales (grabados, láminas, dibujos de anatomía); la única imagen protagonista es la foto real de la doctora.
- **Don't** introducir colores fuera de la familia papel, lámina, arena, trama y tinta, ni sombras en negro.
- **Don't** poner texto de cuerpo en Trama ni en Arena.
- **Don't** usar mayúsculas sostenidas, tracking abierto ni etiquetas tipo antetítulo sobre los títulos de sección.
- **Don't** usar esquinas rectas ni bordes duros de contorno en tarjetas.
- **Don't** girar las tarjetas más de 14° en la entrada ni más de 8° con el puntero, ni dejar contenido oculto si el JS no corre.
