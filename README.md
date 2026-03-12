# ReceiptRx

`ReceiptRx` is a small practice app built with Expo and React Native.

The idea so far is a pill reminder app that is intentionally hard to ignore: loud reminders, strong prompts, and eventually a flow where the user takes a picture of themself taking their pill.

This project is mainly for learning how to build apps from scratch while keeping the scope small enough to finish.

## What this app is so far

Right now, this project is still in the early setup stage.

Current state:

- Expo app created with `create-expo-app`
- React Native + TypeScript project
- Expo Router is included for file-based navigation
- cross-platform target: iOS, Android, and web
- custom UI/theme work has started
- main app features are still being built

## Planned features

These are the rough ideas for the app as it grows:

- daily pill reminders
- very noticeable reminder UI and sounds
- simple “take pill” confirmation flow
- photo proof flow for taking a pill
- streaks or history tracking
- clean, easy-to-read interface

## Tech stack

- [Expo](https://expo.dev)
- [React Native](https://reactnative.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Expo Router](https://docs.expo.dev/router/introduction/)

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npx expo start
```

3. Run the app on one of these:

- iPhone simulator
- Android emulator
- Expo Go on a real phone
- web browser

Helpful shortcuts are available through the package scripts:

```bash
npm run ios
npm run android
npm run web
```

## Project notes

- The app currently uses Expo’s modern starter setup.
- Routing is file-based through Expo Router.
- Some project pieces are still placeholders while the core screens and theme are being figured out.
- The goal is to learn by building, not to over-engineer the first version.

## First milestone

The first small version of the app should probably do just this:

- show one reminder screen
- let the user press a button like **I took it**
- update the status on screen

After that, the next step would be adding notifications, and only later the photo proof flow.

## Learning goal

This project is also a sandbox for practicing:

- app structure
- reusable UI components
- navigation
- local state
- platform-aware React Native development

## Useful docs

- [Expo docs](https://docs.expo.dev)
- [React Native docs](https://reactnative.dev/docs/getting-started)
- [Expo Router docs](https://docs.expo.dev/router/introduction/)
