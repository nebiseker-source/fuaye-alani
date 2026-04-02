# Fuaye Alani

Bu repo uc uygulama icerir:

- `web`: Vite + React web arayuzu
- `backend`: Express + TypeScript API
- `mobile`: Expo mobil uygulamasi

## Yerelde Calistirma

### Backend

```powershell
cd backend
Copy-Item .env.example .env -ErrorAction SilentlyContinue
npm install
npm run dev
```

API varsayilan olarak `http://localhost:5000` uzerinde calisir.

### Web

```powershell
cd web
Copy-Item .env.example .env -ErrorAction SilentlyContinue
npm install
npm run dev
```

Web gelistirme sunucusu `http://localhost:5173` uzerinde acilir. `/api` istekleri otomatik olarak backend'e proxy edilir.

### Mobile

```powershell
cd mobile
npm install
npm start
```

## Git Durumu

Bu klasor zaten bir Git reposu ve uzak adres bagli:

```powershell
git remote -v
```

Mevcut remote:

- `origin`: `https://github.com/nebiseker-source/fuaye-alani.git`

Guvenli guncelleme akisi:

```powershell
git status
git add .
git commit -m "Prepare project for deployment"
git push origin main
```

## Production Build

### Backend

```powershell
cd backend
npm install
npm run build
npm start
```

### Web

```powershell
cd web
Copy-Item .env.example .env -ErrorAction SilentlyContinue
npm install
npm run build
```

Olusan statik cikti `web/dist` klasorundedir.

## Domain ile Yayin

Onerilen yapi:

- `web/dist` Nginx ile statik servis edilir
- `backend` ayni sunucuda PM2 ile `127.0.0.1:5000` uzerinde calisir
- Nginx `/api` isteklerini backend'e yonlendirir

Hazir dosyalar:

- `deploy/nginx/fuayealani.com.tr.conf`
- `deploy/pm2/ecosystem.config.cjs`
- `deploy/README.md`

Alan adiyla yayina alma ve sonraki guncellemeler icin ayrintili sunucu adimlari `deploy/README.md` icindedir.
