# Deploy — martiresmexicanos.com

Estado: **no publicado**. Dominio comprado en Namecheap; el sitio es estático
(Astro → `dist/`), así que no necesita Node en producción.

## Opción A — VPS propio con Caddy (recomendada si ya tienes el VPS)

Ventaja: control total, cero costo extra, mismo patrón que `veia-landing`.

1. **DNS en Namecheap** (Advanced DNS):
   | Type | Host | Value | TTL |
   |---|---|---|---|
   | A | `@` | `2.25.128.172` | Automatic |
   | CNAME | `www` | `martiresmexicanos.com.` | Automatic |
2. **Build y copia** (en el VPS, tras `ssh vps`):
   ```bash
   git clone https://github.com/cubasmx/martires.git /srv/martires
   cd /srv/martires && npm ci && npm run build
   rsync -a --delete dist/ /var/www/martires/
   ```
3. **Caddy** — añadir a `/etc/caddy/Caddyfile`:
   ```
   martiresmexicanos.com, www.martiresmexicanos.com {
       root * /var/www/martires
       try_files {path} {path}/ {path}.html /404.html
       file_server
       encode zstd gzip
   }
   ```
   `systemctl reload caddy`
4. SSL: automático (Let's Encrypt) si el DNS ya apunta al VPS.

> ⚠️ Requiere permiso explícito de Julio para escribir en el VPS (por defecto es
> solo lectura).

## Opción B — Cloudflare Pages (gratis, deploy por git push)

1. Cloudflare → Workers & Pages → Connect to Git → repo `cubasmx/martires`.
2. Build command: `npm run build` · Output: `dist` · Node 22+.
3. Custom domain: `martiresmexicanos.com`.
4. **DNS en Namecheap**: cambiar los *nameservers* a los de Cloudflare (Cloudflare
   te los da). Alternativa sin mover NS: registro `CNAME @` a `<proyecto>.pages.dev`
   (Namecheap no permite CNAME en apex; usar *ALIAS* si están disponibles o mover NS).

## Opción C — Netlify

Igual que B; build `npm run build`, publish `dist`. DNS: Netlify te da un registro
A o CNAME para Namecheap.

## Checklist antes de publicar

- [ ] `npm run build` sin errores.
- [ ] `DATOS-PENDIENTES.md` resuelto o aceptado como «beta».
- [ ] Revisar en móvil (390 px) y desktop.
- [ ] Comprobar canonical y `og:*` con el dominio real.
- [ ] `robots.txt` apunta al sitemap correcto.
- [ ] Si es «de prueba», decidir si se añade `noindex` o se deja indexable.
