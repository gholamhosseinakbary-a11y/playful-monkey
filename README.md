<div dir="rtl" align="center">

# میمون بازیگوش

**بازی آموزشی پیش‌دبستانی فارسی برای اندروید**

![Platform](https://img.shields.io/badge/platform-Android-green)
![License](https://img.shields.io/badge/license-MIT-blue)
![Capacitor](https://img.shields.io/badge/Capacitor-7-1194ff)

</div>

<div dir="rtl">

## درباره بازی

«میمون بازیگوش» یک بازی آموزشی آزاد و **کاملاً اورجینال** برای کودکان ۲ تا ۶ سال است.
یک میمون کارتونی بامزه بچه‌ها را با ۷ مینی‌گیم هیجان‌انگیز همراهی می‌کند و بعد از هر مرحله
برچسب و میوه جایزه می‌گیرند.

> نکته مهم: طراحی کاراکتر، گرافیک، صداها و کدها همگی از صفر و اورجینال ساخته شده‌اند و
> از هیچ اپلیکیشن یا بازی دیگری چیزی کپی نشده است. مکانیک‌های آموزشی (شمارش، حروف، رنگ‌ها و ...)
> مفاهیم عمومی و آزاد هستند.

### مینی‌گیم‌ها

| بازی | توضیح |
|---|---|
| **حروف** | پیدا کردن حرف الفبای فارسی بین گزینه‌ها (با گفتار صوتی) |
| **شمارش** | شمردن میوه‌ها و انتخاب عدد درست (۱ تا ۱۰ با ارقام فارسی) |
| **رنگ‌ها** | پیدا کردن بادکنک با رنگ درست (۷ رنگ) |
| **جورکاری** | بازی حافظه با جفت کردن کارت‌های میوه |
| **الگوها** | ادامه دادن الگوی میوه‌ها (ABAB، AAB، ABC) |
| **پازل** | چیدن تکه‌های تصویر در جای درست (۲×۲ و ۳×۳) |
| **تفاوت‌ها** | پیدا کردن آیتم متفاوت بین دو پانل |

### امکانات

- **میمون کارتونی زنده**: پلک می‌زند، می‌پرد، شاد می‌شود و دلداری می‌دهد
- **مراسم پاداش**: جعبه‌ی ناهار باز می‌شود، میوه‌ها بیرون می‌پرند و برچسب جایزه نمایش داده می‌شود
- **آلبوم برچسب‌ها**: ۱۴ استیکر برای جمع‌آوری
- **سبد میوه**: هر مرحله کامل‌شده ۳ میوه به سبد اضافه می‌کند
- **صداهای تولیدی**: موسیقی و افکت‌ها بدون هیچ فایل صوتی، مستقیم با Web Audio API ساخته می‌شوند
- **گفتار فارسی**: حروف، رنگ‌ها و تشویق‌ها با موتور TTS فارسی گوشی خوانده می‌شود (در نبود صدا، بازی کاملاً قابل استفاده می‌ماند)
- **سختی هوشمند**: با پیشرفت کودک، مراحل کمی سخت‌تر می‌شوند
- **دکمه والدین**: تنظیمات فقط با نگه‌داشتن ۳ ثانیه‌ای باز می‌شود تا بچه اشتباهی نرود
- **بدون تبلیغ، بدون اینترنت، بدون خرید درون‌برنامه‌ای**

## تصاویر

<div align="center">

| خانه | حروف | شمارش |
|:---:|:---:|:---:|
| ![خانه](docs/screenshots/home.png) | ![حروف](docs/screenshots/letters.png) | ![شمارش](docs/screenshots/counting.png) |
| **رنگ‌ها** | **جورکاری** | **الگوها** |
| ![رنگ‌ها](docs/screenshots/colors.png) | ![جورکاری](docs/screenshots/matching.png) | ![الگوها](docs/screenshots/patterns.png) |
| **پازل** | **تفاوت‌ها** | **جایزه** |
| ![پازل](docs/screenshots/puzzle.png) | ![تفاوت‌ها](docs/screenshots/difference.png) | ![جایزه](docs/screenshots/reward.png) |

</div>

## ساخت APK بدون اندروید استودیو

نیازی به نصب هیچ چیز روی سیستم خودت نیست! گیت‌هاب خودش APK را می‌سازد:

### روش ۱: دانلود APK از Actions (ساده‌ترین راه)

1. این پروژه را روی گیت‌هاب خودت ایجاد کن (دکمه **Use this template** یا آپلود فایل‌ها)
2. به تب **Actions** برو و صبر کن تا ورک‌فلوی **ساخت APK اندروید** سبز شود (حدود ۵ تا ۱۰ دقیقه)
3. روی همان اجرا کلیک کن و از بخش **Artifacts** فایل `PlayfulMonkey-debug-apk` را دانلود کن
4. فایل zip را باز کن، `app-debug.apk` را به گوشی بفرست و نصب کن
   (برای نصب باید «اجازه نصب از منابع ناشناس» را فعال کنی)

### روش ۲: ساخت نسخه انتشار با تگ

هر وقت روی ریپو یک تگ بزنی، APK داخل **Releases** هم منتشر می‌شود:

```bash
git tag v1.0.0
git push origin v1.0.0
```

بعد از اتمام Actions، فایل APK در بخش Releases ریپو قابل دانلود است.

### روش ۳: بازی آنلاین (بدون نصب)

ورک‌فلوی **GitHub Pages** نسخه وب بازی را منتشر می‌کند؛ از تنظیمات ریپو
(Settings > Pages) منبع را `GitHub Actions` بگذار تا لینک بازی در مرورگر گوشی هم باز شود.

## انتشار روی گوگل پلی (اختیاری)

برای انتشار در گوگل پلی به نسخه امضاشده (AAB) نیاز داری:

```bash
# ساخت کلید امضا (فقط یک بار)
keytool -genkey -v -keystore my-release.keystore -alias myapp -keyalg RSA -keysize 2048 -validity 10000

# ساخت AAB
cd android && ./gradlew bundleRelease

# امضا و نصب APK
# (فایل‌های build.gradle را طبق مستندات اندروید برای signingConfig تنظیم کن)
```

## اجرای محلی (اختیاری)

```bash
# نسخه وب — فقط یک سرور استاتیک لازم است
npm run start        # http://localhost:3000

# ساخت APK روی سیستم خودت (نیازمند Java 21 و Android SDK)
npm install
npx cap sync android
cd android && ./gradlew assembleDebug
```

## ساختار پروژه

```
├── www/                        # کد بازی (HTML5 خالص، بدون فریم‌ورک)
│   ├── index.html
│   ├── css/style.css           # طراحی کامل رابط کاربری
│   ├── js/
│   │   ├── main.js             # صفحات، نشست‌ها، مراسم پاداش
│   │   ├── audio.js            # موتور صدا (Web Audio + TTS فارسی)
│   │   ├── storage.js          # ذخیره پیشرفت (localStorage)
│   │   ├── monkey.js           # کامپوننت میمون با انیمیشن
│   │   ├── ui.js               # کنفتی، جرقه، ابزارها
│   │   ├── data.js             # حروف، اعداد، رنگ‌ها، تشویق‌ها
│   │   ├── art/                # تمام SVGهای اورجینال (میمون، میوه، استیکر، صحنه‌ها)
│   │   └── games/              # هر ۷ مینی‌گیم
│   └── fonts/                  # فونت وزیرمتن (مجوز آزاد OFL)
├── android/                    # پروژه بومی اندروید (Capacitor)
├── assets/                     # آیکون و اسپلش منبع
├── .github/workflows/          # ساخت خودکار APK + انتشار Pages
└── docs/screenshots/           # تصاویر بازی
```

## مجوزها

- کد و گرافیک بازی: [MIT](LICENSE)
- فونت [وزیرمتن](https://github.com/rastikerdar/vazirmatn): [SIL OFL 1.1](www/fonts/OFL.txt)

<div align="center">

ساخته شده با عشق برای بچه‌ها

</div>

</div>

---

<div dir="ltr" align="center">

# Playful Monkey (میمون بازیگوش)

**Original Persian preschool learning game for Android — HTML5 + Capacitor 7**

7 mini-games (Persian alphabet, counting, colors, memory matching, patterns, puzzle, spot-the-difference),
an animated original monkey character, procedural Web Audio sound effects & music, Persian speech (TTS),
sticker rewards, and a fruit collection basket. No ads, no tracking, works fully offline.

**Build an APK without Android Studio:** push this repo to GitHub — the
[build-apk workflow](.github/workflows/build-apk.yml) compiles `app-debug.apk`
automatically and uploads it to Actions **Artifacts** (and to **Releases** when you push a `v*` tag).

License: MIT — Font: Vazirmatn (SIL OFL 1.1)

</div>
