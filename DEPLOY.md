# Deploy — martiresmexicanos.com

Estado: **no publicado**. Dominio comprado en Namecheap; el sitio es estático
(Astro → `dist/`), así que no necesita Node en producción.

## Opción D — GitHub Pages + DNS en Namecheap (sin Cloudflare)

Publica con GitHub Actions y el DNS se queda en Namecheap. Sin terceros.
Workflow ya incluido: `.github/workflows/deploy.yml`.

> ⚠️ **El orden importa.** Según la doc oficial: primero se añade el dominio en
> GitHub y **después** se configura el DNS. Al revés, el dominio queda expuesto a
> *domain takeover*.

1. **Settings → Pages → Source: `GitHub Actions`** (no "Deploy from a branch").
2. **Settings → Pages → Custom domain:** escribe `martiresmexicanos.com` → *Save*.
   Con Actions **no** se crea archivo `CNAME`: no hace falta, y si existe se ignora.
3. **DNS en Namecheap** (*Advanced DNS*). Borra antes cualquier `URL Redirect Record`
   que Namecheap pone por defecto en `@`.

   | Type | Host | Value |
   |---|---|---|
   | A Record | `@` | `185.199.108.153` |
   | A Record | `@` | `185.199.109.153` |
   | A Record | `@` | `185.199.110.153` |
   | A Record | `@` | `185.199.111.153` |
   | CNAME Record | `www` | `cubasmx.github.io.` |

   Opcional IPv6 (`AAAA` en `@`): `2606:50c0:8000::153`, `2606:50c0:8001::153`,
   `2606:50c0:8002::153`, `2606:50c0:8003::153`.
4. **Verificar DNS:**
   ```bash
   dig martiresmexicanos.com +noall +answer -t A
   dig www.martiresmexicanos.com +nostats +nocomments +nocmd
   ```
5. **Enforce HTTPS** en Settings → Pages (puede tardar hasta 24 h en habilitarse).

Con apex + `www` configurados, GitHub redirige solo entre ambos (`www` → apex en
nuestro caso, porque el dominio personalizado es el apex).

### Límites de GitHub Pages a tener en cuenta

- 100 GB/mes de tráfico (soft) y 10 builds/hora (soft). Suficiente de sobra aquí.
- Repo público (el nuestro ya lo es).
- Sin `_headers` ni `_redirects`: no hay control de cabeceras de caché ni redirects
  del servidor. Si algún día hacen falta, toca migrar.
- Si GitHub cae, el sitio cae. No hay CDN propia.

## Opción A — VPS propio con Caddy (control total, sin terceros)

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
