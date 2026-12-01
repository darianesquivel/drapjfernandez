# drafernandez.com.ar

Sitio de la Dra. Pamela J. Fernandez, cirujana general, bariátrica y percutánea.

- Stack: Astro 5 + Tailwind 4, estático, deploy en Vercel.
- Datos del producto (fuente de verdad): `PRODUCT.md`. Sistema visual: `DESIGN.md`.
- Datos editables: `src/consts.ts` (contacto, sede, matrícula), `src/data/faq.ts`, `src/data/coberturas.ts`.

## Comandos

| Comando        | Acción                                  |
| :------------- | :-------------------------------------- |
| `pnpm install` | Instala dependencias                    |
| `pnpm dev`     | Servidor local en `localhost:4321`      |
| `pnpm build`   | Build de producción en `./dist/`        |
| `pnpm preview` | Sirve el build local                    |

## Variables de entorno

- `PUBLIC_GA_ID`: ID de medición de GA4 (`G-XXXXXXX`). Vacío = GA4 no se carga.
