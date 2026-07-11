# Serverga joylashtirish (VPS + GitHub Actions)

## 1. Bir martalik tayyorgarlik

1. Hosting panelida (webspace.uz) root parolni **yangilang** (avvalgi parol chatda ko'rinib qolgan, ishonchsiz hisoblanadi).
2. Repo sozlamalarida: **Settings > Secrets and variables > Actions > New repository secret** orqali quyidagilarni qo'shing:
   | Nomi | Qiymati |
   |---|---|
   | `SSH_HOST` | `95.46.96.231` |
   | `SSH_ROOT_PASSWORD` | yangi root parol (faqat bootstrap uchun, keyin o'chirib tashlanadi) |
   | `DEPLOY_PUBLIC_KEY` | Claude tomonidan berilgan ochiq (public) SSH kalit |
   | `SSH_PRIVATE_KEY` | Claude tomonidan fayl orqali yuborilgan maxfiy (private) SSH kalit |
3. GitHub **Actions** tabiga o'ting > **Bootstrap server** workflow'ni tanlang > **Run workflow**. Bu Node.js/Nginx/PM2'ni o'rnatadi, `deploy` foydalanuvchisini yaratadi va parol orqali kirishni butunlay o'chiradi.
4. Bootstrap muvaffaqiyatli tugagach: `SSH_ROOT_PASSWORD` secret'ini repo sozlamalaridan **o'chirib tashlang** (endi kerak emas, parol orqali kirish serverda o'chirilgan).
5. `.env.example`dagi 4 ta o'zgaruvchini ham GitHub Secrets'ga qo'shing: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_SECRET_TOKEN`.

## 2. Domenni serverga yo'naltirish

`islomoliya.uz` domenining DNS'ida **A yozuvi**ni `95.46.96.231`ga ko'rsating (domen provayderingiz panelida).

## 3. Nginx va SSL

Bootstrap ishlagandan keyin, `deploy` foydalanuvchisi orqali (yoki keyingi Actions workflow orqali) bir marta:

```bash
sudo cp deploy/nginx.conf /etc/nginx/conf.d/islomoliya.conf
sudo nginx -t && sudo systemctl reload nginx
sudo dnf install -y certbot python3-certbot-nginx
sudo certbot --nginx -d islomoliya.uz -d www.islomoliya.uz
```

(DNS A yozuvi tarqalgandan keyin ishlaydi — odatda bir necha daqiqadan bir necha soatgacha.)

## 4. Doimiy deploy

Shundan keyin `main` branch'ga har bir `git push` avtomatik ravishda **Deploy** workflow'ni ishga tushiradi: fayllarni serverga ko'chiradi, `npm run build` qiladi, PM2 orqali qayta ishga tushiradi.
