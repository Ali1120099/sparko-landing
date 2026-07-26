# App Screens — Sparko Store Assets

This folder contains the **store assets** for the Sparko mobile app — these are the images used when publishing the app on the **Apple App Store** and **Google Play Store**.

They are NOT website pages. They are graphic assets that get uploaded to the store listing pages.

---

## What's in the Figma Design (App Screens Page)

The Figma file has a separate page called **"App Screens"** with 12 frames. Here's what each one is:

### App Icons (4 frames)

These are the app icon that appears on the phone home screen and in the store listing.

| # | Figma Name | Size | Purpose | Notes |
|---|------------|------|---------|-------|
| 1 | `1024 x 1024` | 1024x1024 | **App Store icon (required)** — the main icon uploaded to Apple App Store | Contains Sparko logo vector |
| 2 | `512 x 512` | 512x512 | **Google Play icon (required)** — the main icon uploaded to Google Play Store | Contains Sparko logo vector |
| 3 | `1024 x 1025` | 1024x1025 | **App Store icon variant** — alternative design version | Contains "logo" Group (slightly different design) |
| 4 | `512 x 512` | 512x512 | **Google Play icon variant** — alternative design version | Contains "logo" Group |

> **Why 2 variants?** The first pair uses the Sparko vector logo directly. The second pair uses a "logo" group composition — slightly different styling. You choose one to use.

---

### App Store Screenshots (5 frames)

These are the screenshots that appear on the app's store listing page — they show what the app looks like when you open it.

| # | Figma Name | Size | Platform | Content Shown |
|---|------------|------|----------|---------------|
| 5 | `Apple Screenshot` | 2657x562 | **Apple (landscape)** | Wide promotional screenshot for App Store |
| 6 | `Apple Screen 1` | 1290x2779 | **Apple (portrait)** | Shows **"إنجازاتي"** (My Achievements) screen |
| 7 | `Apple Screen 2` | 1290x2779 | **Apple (portrait)** | Shows **"متابعة الطلبات"** (Track Applications) screen |
| 8 | `Apple Screen 1` (variant) | 1290x2779 | **Apple (portrait)** | Shows **"اختر مسارك التدريبي"** (Choose Your Training Path) screen |

> **Why portrait 1290x2779?** This is the iPhone 6.9" display size (iPhone 15 Pro Max / 16 Pro Max). Apple requires screenshots in these exact sizes.

---

### Google Play Screenshots (4 frames)

| # | Figma Name | Size | Platform | Content Shown |
|---|------------|------|----------|---------------|
| 9 | `Android Screen` | 2657x562 | **Android (landscape)** | Wide promotional screenshot for Google Play |
| 10 | `Android Screen 1` | 1080x2400 | **Android (portrait)** | Group 1 — app screen preview |
| 11 | `Android Screen 2` | 1080x2400 | **Android (portrait)** | Group 2 — app screen preview |
| 12 | `Android Screen 3` | 1080x2400 | **Android (portrait)** | Group 3 — app screen preview |

> **Why portrait 1080x2400?** This is a standard Android phone screenshot size (matches most modern Android devices).

---

## How to Export These Images from Figma

To get the actual PNG files into this folder:

1. Open the Figma file: **"Sparko — Promo (Copy)"**
2. Go to the **"App Screens"** page (second page in the file)
3. Select each frame one by one
4. Click **Export** in the right panel
5. Set format to **PNG** and scale to **1x**
6. Export each frame with the filename matching the table above

### Recommended Export Settings:
- **Icons**: PNG at 1x (already designed at exact pixel size)
- **Screenshots**: PNG at 1x (already at correct store dimensions)

### Where to Place Exported Files:

Place the exported PNGs in this folder (`app-screens/`) with these names:

```
app-screens/
├── app-icon-1024x1024.png        (Apple App Store icon)
├── app-icon-512x512.png          (Google Play icon)
├── app-icon-1024x1025-variant.png (Apple icon variant)
├── app-icon-512x512-variant.png   (Google icon variant)
├── apple-screenshot-landscape.png (Apple landscape promo)
├── apple-screen-1-achievements.png (إنجازاتي)
├── apple-screen-2-applications.png (متابعة الطلبات)
├── apple-screen-1-training-path.png (اختر مسارك التدريبي)
├── android-screenshot-landscape.png (Android landscape promo)
├── android-screen-1.png           (Group 1)
├── android-screen-2.png           (Group 2)
├── android-screen-3.png           (Group 3)
└── README.md                      (this file)
```

---

## Summary — What These Are For

| Asset Type | Where It Goes | Why It Exists |
|------------|--------------|---------------|
| **App Icons** | App Store + Google Play listing | The icon users see on their phone & in the store |
| **Apple Screenshots** | App Store Connect upload | Shows what the app looks like to iOS users browsing the store |
| **Android Screenshots** | Google Play Console upload | Shows what the app looks like to Android users browsing the store |

**These are marketing/store assets, NOT part of the website.** You upload them when you publish the app to the stores.
