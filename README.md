# 🛠️ All Good Market

> **Nigeria's Trusted Artisan & Service Booking Platform**
> *"Book Trusted Professionals Near You."*

---

## 📱 App Overview

All Good Market is a React Native Android app connecting Nigerian customers with verified local artisans and professionals across 50+ service categories.

---

## 🗂️ Project Structure

```
AllGoodMarket/
├── App.js                          # Entry point
├── package.json
├── babel.config.js
└── src/
    ├── context/
    │   └── AppContext.js           # Global auth & state
    ├── navigation/
    │   └── AppNavigator.js         # Stack + Tab navigation
    ├── screens/
    │   ├── auth/
    │   │   ├── OnboardingScreen.js # Animated 4-slide intro
    │   │   └── AuthScreen.js       # Login/Register (customer or artisan)
    │   ├── customer/
    │   │   ├── HomeScreen.js       # Browse, search, SOS button
    │   │   ├── BookingsScreen.js   # Live job tracker
    │   │   └── ArtisanProfileScreen.js  # Profile + booking modal
    │   ├── artisan/
    │   │   └── ArtisanDashboardScreen.js  # Jobs, earnings, schedule
    │   └── shared/
    │       └── ProfileScreen.js    # Profile, wallet, settings
    ├── components/
    │   └── common/
    │       └── index.js            # Button, Input, Avatar, Badge, Card...
    ├── theme/
    │   └── index.js                # Colors, Typography, Spacing, Shadow
    └── utils/
        └── data.js                 # Categories, mock artisans, plans
```

---

## 🚀 Quick Setup

### Prerequisites
- Node.js 18+
- Android Studio + Android SDK
- Java 17 (JDK)
- React Native CLI

### 1. Install dependencies
```bash
cd AllGoodMarket
npm install
```

### 2. Android setup
Make sure `ANDROID_HOME` is set in your environment:
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### 3. Link native modules
```bash
# Required for vector icons
npx react-native-asset

# For React Native 0.75+, autolinking handles most things
cd android && ./gradlew clean && cd ..
```

### 4. Start Metro + run Android
```bash
# Terminal 1
npx react-native start

# Terminal 2
npx react-native run-android
```

---

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `@react-navigation/native` | Navigation container |
| `@react-navigation/native-stack` | Stack navigation |
| `@react-navigation/bottom-tabs` | Bottom tab bar |
| `react-native-gesture-handler` | Gestures (required by nav) |
| `react-native-reanimated` | Animations |
| `react-native-safe-area-context` | Safe area handling |
| `@react-native-async-storage/async-storage` | Persist user session |
| `react-native-vector-icons` | Ionicons etc |
| `react-native-linear-gradient` | Gradient backgrounds |
| `react-native-maps` | Location/maps |
| `react-native-paystack-webview` | Nigerian payments |
| `@react-native-firebase/messaging` | Push notifications |

---

## 🎨 Design System

```
Colors.primary     = #1A6B3C  (Nigerian green)
Colors.secondary   = #F5A623  (Gold/amber)
Colors.background  = #F8F9FA
```

---

## ✅ Implemented Screens

| Screen | Status |
|--------|--------|
| Onboarding (4 slides, animated) | ✅ |
| Auth (Login/Register + user type) | ✅ |
| Customer Home (categories, artisans, SOS) | ✅ |
| Artisan Profile + Booking Modal | ✅ |
| Bookings + Live Progress Tracker | ✅ |
| Artisan Dashboard (earnings, schedule) | ✅ |
| Profile (wallet, settings, logout) | ✅ |

---

## 🚧 Next Screens to Build

- [ ] Search & Filters
- [ ] Category Detail (service listing)
- [ ] Booking Confirmation + Paystack payment
- [ ] In-App Chat
- [ ] AI Service Assistant
- [ ] SOS Emergency Booking
- [ ] Artisan Portfolio / Gallery
- [ ] Admin Dashboard
- [ ] Push Notifications
- [ ] Earnings / Analytics charts
- [ ] Subscription Plans (Paystack)
- [ ] Verification System (ID upload)

---

## 💼 Revenue Model

| Stream | Details |
|--------|---------|
| Booking Fee | 5–10% per completed job |
| Pro Plan | ₦5,000/month (unlimited bookings) |
| Business Plan | ₦15,000/month (team + analytics) |
| Featured Listings | Artisans pay for top placement |
| Advertising | Tool brands (paint, cement, electronics) |

---

## 🌍 Supported Languages (Planned)
English · Pidgin · Hausa · Yoruba · Igbo

---

## 🔐 Backend Requirements (API)

For production, you'll need:
- **Auth**: Firebase Auth or custom JWT
- **Database**: PostgreSQL (users, artisans, bookings)
- **Payments**: Paystack integration
- **Push Notifications**: Firebase Cloud Messaging
- **Storage**: Cloudinary (portfolio images)
- **Maps**: Google Maps API

Update `src/services/api.js` with your base URL:
```js
const API_BASE = 'https://api.allgoodmarket.ng/v1';
```

---

*Built with React Native 0.75 · Made with ❤️ for Nigeria*
