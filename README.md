# SoenDev Landing Page

Static bilingual (Bahasa Indonesia / English) landing page built with HTML, CSS, and Vanilla JavaScript.

## Contents
- `index.html` — page structure and content
- `assets/css/style.css` — responsive dark technology theme
- `assets/js/main.js` — language toggle, mobile navigation, reveal effects
- `favicon.svg` — site icon
- `nginx-soendev.conf` — example Nginx server block

## Important before publishing
1. Review all service descriptions and project examples so they accurately represent SoenDev.
2. Add official email / WhatsApp / social links in the Contact section. The current page intentionally does not invent contact details.
3. Google Fonts are loaded remotely. For a fully self-hosted site, download and serve the fonts locally, or remove the font links and use system fonts.
4. This is a static front end. It does not include a contact form backend, CMS, analytics, or database.

## Suggested deployment on the existing Orange Pi
The existing SoenDev deployment has used Nginx and Laravel at `/opt/soendev/public`. Do not overwrite that directory. Keep the old Laravel document root intact for rollback.

Example:
```bash
sudo mkdir -p /var/www/soendev-landing
sudo cp -a . /var/www/soendev-landing/
sudo chown -R www-data:www-data /var/www/soendev-landing
```

Review `nginx-soendev.conf`, then adapt the existing `server` block for `soendev.com` to use:
```nginx
root /var/www/soendev-landing;
index index.html;
```
Do not create a duplicate `server_name` block if one already exists. Preserve the current Cloudflare Tunnel configuration and its local Nginx origin/port.

Validate and reload:
```bash
sudo nginx -t
sudo systemctl reload nginx
```

After testing the site, keep the previous Laravel directory and a copy of the old Nginx configuration until rollback is no longer needed.
