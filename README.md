# Portfolio (GitHub Pages)

## افزودن برنامه جدید
فایل `public/projects.json` را در GitHub ویرایش کنید (آیکون مداد) و یک بلوک جدید اضافه کنید:

{
  "id": "my-app",
  "category": "DESKTOP APP",
  "title": "نام برنامه",
  "description": "توضیح کوتاه",
  "details": "توضیح کامل",
  "tags": ["Python", "Tool"],
  "image_key": "",
  "download_key": "https://github.com/USER/REPO/releases/download/v1/app.zip",
  "download_name": "app.zip"
}

- لینک دانلود: یا لینک فایل در Releases، یا مسیر فایل داخل `public/downloads/` مثل `/downloads/app.zip`
- اگر فایل هنوز آماده نیست، `download_key` را خالی بگذارید.
- بعد از Commit، سایت خودکار تا ۲ دقیقه آپدیت می‌شود.
