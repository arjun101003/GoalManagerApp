# Goal Manager App (React Native)

A React Native (Expo) app to manage goals with **Create**, **Update**, **Mark as done** (toggle), and **Delete**.

## Features

- **Create** – Add new goals (title + optional description)
- **Update** – Edit existing goals
- **Mark as done** – Tap a goal to toggle completed state
- **Delete** – Remove a goal

Data is persisted with AsyncStorage.

## Project structure

```
GoalManagerApp/
├── App.tsx                 # App entry, providers
├── src/
│   ├── components/         # Reusable UI
│   │   ├── GoalItem/       # Single goal card (done checkbox, edit, delete)
│   │   ├── GoalForm/       # Create/Edit form (title, description)
│   │   └── GoalList/       # List + empty state
│   ├── context/            # Goal state & actions
│   │   └── GoalContext.tsx # createGoal, updateGoal, markAsDone, deleteGoal
│   ├── navigation/         # React Navigation stack
│   │   └── AppNavigator.tsx
│   ├── screens/
│   │   ├── HomeScreen/     # List + "Add Goal"
│   │   └── CreateEditScreen/ # Create or Edit form
│   ├── services/           # Storage
│   │   └── goalStorage.ts  # AsyncStorage read/write
│   └── types/              # TypeScript types
│       └── Goal.ts
├── assets/                 # Add icon.png, splash.png, adaptive-icon.png for Expo
├── package.json
└── README.md
```

## Run the app

1. Install dependencies:
   ```bash
   cd GoalManagerApp
   npm install
   ```

2. Start Expo:
   ```bash
   npx expo start
   ```

3. Run on device/emulator:
   - Press `a` for Android
   - Press `i` for iOS
   - Or scan the QR code with Expo Go

## Assets

Expo expects `assets/icon.png`, `assets/splash.png`, and `assets/adaptive-icon.png`. You can add your own or use placeholders; the app runs without them but may show defaults or warnings.
