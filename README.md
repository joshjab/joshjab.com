# joshjab.com

Everything for joshjab.com in one repo: the site and the server it runs on.

```
site/      Astro source. ./site/build.sh builds into site/dist/ inside Node 24 (Docker), so the host's Node never matters.
server/    compose.yml + Caddyfile (Caddy serves the site and handles HTTPS), harden.sh for a fresh box.
deploy.sh  Build locally, rsync the site and config to the box, reload Caddy.
```

## Working on the site

- `./site/build.sh dev`: dev server at http://localhost:4321
- `./site/build.sh`: production build into `site/dist/`
- Posts live in `site/src/content/posts/<slug>/index.md` with their images beside them. `status: draft` keeps a post off the site.
- Name, headline and links: `site/src/consts.ts`. Resume: `site/public/resume.pdf`.

## Rebuilding the server from scratch

1. Lightsail, Ohio (us-east-2): create an **Ubuntu 24.04 LTS** instance, 512 MB plan, with your SSH key.
2. Lightsail **Networking** tab for the instance: firewall allows 22, 80, 443 (TCP) and 443 (UDP, for HTTP/3).
3. Attach the static IP (Lightsail Networking). Cloudflare proxies joshjab.com to it, so DNS never changes; set Cloudflare SSL/TLS to Full (strict).
4. Add an ssh alias on your machine (`~/.ssh/config`), with HostName set to the static IP from Lightsail → Networking:
   ```
   Host joshjab
     HostName STATIC_IP
     User ubuntu
     IdentityFile ~/.ssh/LightsailDefaultKey-us-east-2.pem
   ```
5. Harden and install Docker:
   ```
   scp server/harden.sh joshjab: && ssh joshjab 'sudo ./harden.sh'
   ssh joshjab 'sudo mkdir -p /opt/joshjab.com && sudo chown ubuntu: /opt/joshjab.com'
   ```
6. Log out and back in (docker group), then from this repo: `./deploy.sh`
7. Caddy gets certificates on first request. Check https://joshjab.com.

The `caddy_data` volume holds the certificates; keep it across redeploys.

## Old URLs

The 2022 WordPress post URLs, `/about/` and `/feed/` 301 to their new homes (see `server/Caddyfile`).
The old server's full backup: Lightsail snapshot `joshjab-com-pre-migration-2026-12-07`, the private repo
`joshjab/lightsail-joshjab-backup`, and a local DB dump + wp-content tarball.
