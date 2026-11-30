# DayWise — Offline Study & English Companion

React Native + Expo + TypeScript. Core data stays on the phone.

## Your Node setup
Node 24.22.0 and npm 11.19.1 are suitable.

## Install in your existing `remindAPP` folder (Git Bash)

First, back up files you want to keep. Extract this ZIP into your project folder.

```bash
npm install
npx expo install --fix
npx expo install expo-sqlite expo-notifications expo-audio expo-speech @expo/vector-icons expo-dev-client @react-native-async-storage/async-storage
npm install react-native-mmkv react-native-nitro-modules
npx expo-doctor
```

If dependency warnings appear, use the exact Expo version compatibility output from `npx expo install --fix`. SDK packages should match your Expo SDK.

## Run

```bash
npx expo start
```

MMKV uses native code. Build a development app before testing it (Expo Go cannot load MMKV native code):

```bash
npx expo prebuild
npx expo run:android
```

Or use EAS for an installable APK:

```bash
npx eas-cli@latest build -p android --profile preview
```

## Folder overview

- `app/` — Expo Router screens
- `src/database/` — SQLite setup and data access
- `src/storage/` — MMKV + AsyncStorage
- `src/services/` — notifications
- `src/store/` — Zustand state

## Offline architecture

- SQLite: study tasks, vocabulary, speaking sessions, daily reviews.
- MMKV: fast settings and preferences.
- AsyncStorage: simple onboarding/persistent flags.
- Local notifications: scheduled on-device reminders.
- No backend or internet is needed for the core app.

## Alarm and notification note

This starter schedules a daily local notification with the phone's default sound. Android/iOS may delay ordinary notifications due to battery policies. This is not a guaranteed exact-alarm replacement. Test on your physical Android phone and check notification permission and battery optimization settings.

## Current starter features

- Today dashboard and countdown to configured daily reminder
- Add, complete, and delete study tasks
- Daily English vocabulary with speech playback
- Three one-minute speaking practice sessions
- Evening daily reflection saved locally
- Daily local notification configuration
- Offline SQLite database with starter vocabulary

This is a working foundation, not yet a full commercial alarm clock or speech-recognition product. Add exact alarms, custom sound selection, audio recording, and richer scheduling as later features.
