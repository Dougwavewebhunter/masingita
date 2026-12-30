# Masingita website (static, no build step)

## Deploy
1. Unzip, then upload the contents (not the zip) to a new GitHub repository, so index.html is at the top level.
2. In Vercel: Add New > Project > import the repository. Framework preset: Other. Leave build settings empty. Deploy.
3. In Vercel: Settings > Domains > add www.masingita.co.za and masingita.co.za, then set the DNS records Vercel shows at your domain registrar.

## Editing
Services: site-config.js, plus the dropdown in index.html and book.html. Change CACHE_VERSION in sw.js after any update.

Bookings are sent by the visitor through WhatsApp or their email app. Nothing is stored by the website.
