# Sumra Android APKs

Two WebView wrapper apps built via GitHub Actions (`.github/workflows/build-apks.yml`):

- `sumra-store-app` — package `me.hmdevelop.sumrastore`, opens https://hmdevelop.me/sumra-store/ (shopper)
- `sumra-admin-app` — package `me.hmdevelop.sumraadmin`, opens https://hmdevelop.me/sumra-store/admin/login (admin)

> Note: GitHub Pages is static, so `/admin/login` currently returns 404. The admin app will work once a real server (API + database) is deployed for the store; it already points at the correct admin URL.

Build locally: `./gradlew assembleDebug` in each folder (requires Android SDK 35, JDK 17).
