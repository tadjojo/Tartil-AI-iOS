# ترتيل AI — iOS-first prototype

Arabic-first Expo / React Native starter for the Tartil AI project.

## Run on iPhone without a Mac
1. Install **Expo Go** from the iOS App Store.
2. Open this repository in a browser-based Expo development environment such as Expo Snack, or use a computer with Node.js.
3. Install dependencies with `npm install`.
4. Start with `npx expo start` and scan the QR code using Expo Go.

## Cloud iOS build
Use Expo Application Services (EAS):
```bash
npm install
npx eas-cli build:configure
npx eas-cli build --platform ios --profile preview
```
An Apple Developer account may be required for device installation/distribution and App Store release.

## Current scope
This commit is a **UI prototype only**. It does not yet include:
- Verified Uthmani Quran text or audio assets
- Recitation synthesis / voice generation
- Tajweed detection or validation
- Maqam-aware audio performance

Quran text and recitation features must be connected to verified sources and reviewed by qualified Quran recitation specialists. Tajweed correctness takes priority over melodic styling.

## Project
Tartil AI / ترتيل — independent synthetic recitation voice; no cloning of a named reciter.
