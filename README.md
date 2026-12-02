# martiresmexicanos.com

Landing de la **Red de Museos de los Mártires Mexicanos**.

Tres museos, una memoria:

| Museo | Lugar | Santo / tema |
|---|---|---|
| Museo de San Cristóbal Magallanes | Totatiche, Jalisco | San Cristóbal Magallanes Jara |
| Museo de Joselito | Sahuayo, Michoacán | San José Sánchez del Río |
| Museo de los Mártires Mexicanos | Tlaquepaque / Guadalajara, Jalisco | Santos y beatos mártires mexicanos |

## Stack

- [Astro](https://astro.build) (sitio estático, sin frameworks de UI).
- Sin base de datos, sin formularios. Todo el contenido vive en `src/data/museos.ts`.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/
```

## Editar datos de un museo

Todo está en **`src/data/museos.ts`**. Cada museo tiene:

- `nombre`, `santo`, `ciudad`, `estado`, `resumen`, `historia[]`
- `direccion`, `horario`, `entrada`, `telefono` (opcional)
- `color` — color de acento de la tarjeta y la página
- `verificar[]` — lista de campos que faltan confirmar. Si un dato está en esa lista,
  el sitio lo muestra con la marca **«por confirmar»**.

> Regla: un dato que no esté confirmado no se publica como si lo estuviera. Si no lo
> sabemos, se dice o se marca.

## Estructura

```
src/
  data/museos.ts          # fuente única de verdad (contenido + datos)
  layouts/Layout.astro    # head, header, footer, estilos globales
  pages/index.astro       # home
  pages/museos/[slug].astro  # una página por museo
public/                   # favicon, robots.txt, etc.
content/                  # borradores editoriales (no se publican)
```

## Pendientes

Ver **[DATOS-PENDIENTES.md](./DATOS-PENDIENTES.md)** antes de anunciar el sitio al público.

## Deploy

Todavía no publicado. Ver **[DEPLOY.md](./DEPLOY.md)** para las opciones (VPS con Caddy /
Cloudflare Pages) y los registros DNS en Namecheap.
