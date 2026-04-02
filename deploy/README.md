# Deployment Notlari

Bu proje su yapiyla yayina alinmak uzere hazirlandi:

- `web/dist`: Nginx ile statik olarak servis edilir
- `backend/dist/index.js`: PM2 ile arka planda calisir
- `Nginx /api`: `127.0.0.1:5000` uzerindeki backend'e proxy eder

## Sunucu Hazirligi

Ubuntu tabanli bir sunucuda tipik kurulum:

```bash
sudo apt update
sudo apt install -y nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

## Kodu Sunucuya Alma

```bash
sudo mkdir -p /var/www/fuayealani
sudo chown -R $USER:$USER /var/www/fuayealani
cd /var/www/fuayealani
git clone https://github.com/nebiseker-source/fuaye-alani.git .
```

## Backend Kurulumu

```bash
cd /var/www/fuayealani/backend
cp .env.example .env
npm ci
npm run build
```

Gerekiyorsa `backend/.env` icine production degiskenlerini girin.

## Web Kurulumu

```bash
cd /var/www/fuayealani/web
cp .env.example .env
npm ci
npm run build
```

Varsayilan olarak web, ayni alan adindaki `/api` adresine istek atar. Bu nedenle ekstra API domain'i gerekmiyor.

## PM2 ile Backend'i Calistirma

```bash
cd /var/www/fuayealani
pm2 start deploy/pm2/ecosystem.config.cjs
pm2 save
pm2 startup
```

## Nginx Ayari

Repo icindeki ornek dosyayi kullanin:

```bash
sudo cp /var/www/fuayealani/deploy/nginx/fuayealani.com.tr.conf /etc/nginx/sites-available/fuayealani.com.tr
sudo ln -s /etc/nginx/sites-available/fuayealani.com.tr /etc/nginx/sites-enabled/fuayealani.com.tr
sudo nginx -t
sudo systemctl reload nginx
```

## DNS

Alan adinizin panelinde su kayitlari ekleyin:

- `A` kaydi: `fuayealani.com.tr` -> sunucu IPv4 adresi
- `A` kaydi: `www` -> sunucu IPv4 adresi

DNS yayilimi tamamlandiktan sonra SSL alin.

## SSL

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d fuayealani.com.tr -d www.fuayealani.com.tr
```

## Sonraki Guncellemeler

Projeyi bu repodan gelistirmeye devam etmek icin sunucuda tipik guncelleme akisi:

```bash
cd /var/www/fuayealani
git pull origin main

cd /var/www/fuayealani/backend
npm ci
npm run build

cd /var/www/fuayealani/web
npm ci
npm run build

cd /var/www/fuayealani
pm2 restart fuayealani-backend
sudo systemctl reload nginx
```
