# Golden Cars Rent

1. `server/.env.example` dan nusxa olib, `server/.env` qiling (yoki eski `.env` faylingizni qo'ying).
2. `npm install`
3. 1-Terminal: `npm run server`
4. 2-Terminal: `npm run dev`, keyin http://localhost:5173

Eski ma'lumotlar uchun eski `server/db.json` faylini ko'chiring. U bo'lmasa, bo'sh baza o'zi yaratiladi.

## Railway (server + Telegram bot)

1. railway.com → New Project → Deploy from GitHub repo → shu repo.
2. Service → Volumes → Add Volume, mount path `/data`.
3. Service → Variables:
   `ADMIN_PHONE`, `ADMIN_PASSWORD`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_ADMIN_CHAT_ID=7267051930`, `DB_FILE=/data/db.json`
4. Settings → Networking → Generate Domain. Shu URL ni Vercel'da `VITE_API_URL` ga yozing va qayta deploy qiling.
5. Telegram'da botga bir marta `/start` yuboring (admin akkauntdan).
