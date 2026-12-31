# sobrearede

Web de A Rede Comunicación · [sobrearede.com](https://sobrearede.com)

Sitio estático en Astro, bilingüe (galego en `/`, castelán en `/es/`), pensado para Netlify.

## Editar textos

Todo o copy está en dous ficheiros:

- `src/content/gl.ts` — galego
- `src/content/es.ts` — castelán

A configuración (noindex, correo, teléfono, LinkedIn) está en `src/content/site.ts`.

Mentres `noindex` sexa `true`, as páxinas levan `robots: noindex`. No lanzamento, pon `noindex: false`.

O correo e o teléfono só se amosan se teñen valor.

## Imaxes

Cada grupo de servizos e o proxecto teñen un campo `image` baleiro. Cando haxa un exemplo, engade a ruta e o texto alternativo. Se o campo está baleiro, non se amosa nada.

## Desenvolvemento

```bash
npm install
npm run dev
npm run build
```

## Netlify

- Build: `npm run build`
- Publish: `dist`
- URL: `https://sobrearede.com`

Despois do primeiro deploy, activa a detección de formularios en Netlify (Forms) e volve a publicar. Os formularios chámanse `contacto-gl` e `contacto-es`.

O dominio `sobrearede.com` aínda non está mercadó. O sitio pode verse antes no subdominio `*.netlify.app`.
