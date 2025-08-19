# 🌟 Astrology App

A comprehensive cross-platform astrology application built with React Native and Expo, featuring daily horoscopes, zodiac information, birth charts, compatibility checking, interactive Q&A, and Hindu calendar with Panchang.

## ✨ Features

### 🔮 Core Astrology Features
- **Daily Horoscopes** - Get personalized daily predictions for all 12 zodiac signs
- **Zodiac Signs** - Detailed information about each zodiac sign including traits, elements, and characteristics
- **Birth Chart Calculator** - Generate basic birth charts with planetary positions
- **Compatibility Checker** - Check romantic compatibility between different zodiac signs
- **Interactive Q&A** - Ask personalized astrology questions across 5 categories (Love, Career, Health, General, Spiritual)

### 🕉️ Hindu Calendar & Panchang
- **Daily Panchang** - Complete Hindu calendar with Tithi, Nakshatra, Yoga, and Karana
- **Astronomical Data** - Sunrise, sunset times, and moon phases
- **Festival Calendar** - Important Hindu festivals and celebrations
- **Spiritual Guidance** - Daily spiritual advice based on current Panchang
- **Interactive Nakshatras** - Tap any Nakshatra for detailed spiritual significance

### 🎨 User Experience
- **Beautiful UI** - Astrology-themed design with golden accents and gradient backgrounds
- **Cross-Platform** - Works on iOS, Android, and Web
- **Responsive Design** - Optimized for all screen sizes
- **Smooth Navigation** - Bottom tab navigation for easy access to all features

## 📱 Screenshots

The app features a beautiful dark theme with golden accents, creating an mystical and engaging user experience across all screens.

## 🚀 Getting Started

### Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Expo CLI** (optional, for additional features)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/astrology-app.git
   cd astrology-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Install Expo CLI** (if not already installed)
   ```bash
   npm install -g @expo/cli
   ```

### 🏃‍♂️ Running the App

#### Development Mode

1. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   npx expo start
   ```

2. **Choose your platform:**
   - **📱 Mobile**: Install "Expo Go" app and scan the QR code
   - **🌐 Web**: Press `w` in terminal or visit `http://localhost:8081`
   - **📱 Android**: Press `a` (requires Android Studio/emulator)
   - **📱 iOS**: Press `i` (requires Xcode/simulator on macOS)

#### Web Version

1. **Export for web**
   ```bash
   npx expo export --platform web
   ```

2. **Serve locally**
   ```bash
   npx serve dist
   ```

3. **Open in browser**
   - Visit `http://localhost:3000`

## 📦 Building for Production

### 🌐 Web Build
```bash
npx expo export --platform web
```
The web build will be available in the `dist/` folder.

### 📱 Mobile APK (Android)

#### Option 1: EAS Build (Recommended)
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build APK
eas build --platform android
```

#### Option 2: Local Build
1. Install Android Studio and set up Android SDK
2. Set `ANDROID_HOME` environment variable
3. Run:
   ```bash
   npx expo prebuild --platform android
   cd android
   ./gradlew assembleRelease
   ```

### 🍎 iOS Build
```bash
eas build --platform ios
```
*(Requires Apple Developer account)*

## 🛠️ Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation v6
- **UI Components**: React Native built-in components
- **Styling**: StyleSheet with LinearGradient
- **Icons**: Expo Vector Icons (Ionicons)
- **Platform**: Cross-platform (iOS, Android, Web)

## 📁 Project Structure

```
AstrologyApp/
├── App.js                 # Main app component with navigation
├── screens/
│   ├── HoroscopeScreen.js     # Daily horoscopes
│   ├── ZodiacScreen.js        # Zodiac sign information
│   ├── BirthChartScreen.js    # Birth chart calculator
│   ├── CompatibilityScreen.js # Compatibility checker
│   ├── QAScreen.js           # Interactive Q&A feature
│   └── HinduCalendarScreen.js # Hindu calendar & Panchang
├── assets/               # App icons and images
├── android/             # Native Android project (generated)
└── package.json         # Dependencies and scripts
```

## 🎯 Key Features Breakdown

### Daily Horoscopes
- Select your zodiac sign
- Get personalized daily predictions
- Beautiful card-based UI

### Zodiac Information
- Comprehensive details for all 12 signs
- Element, ruling planet, and characteristics
- Strengths and weaknesses

### Birth Chart
- Input birth date, time, and location
- Calculate planetary positions
- Visual chart representation

### Compatibility
- Select two zodiac signs
- Get detailed compatibility analysis
- Relationship insights and advice

### Interactive Q&A
- Choose your zodiac sign
- Select question category
- Get personalized astrological answers

### Hindu Calendar
- Daily Panchang information
- Tithi, Nakshatra, Yoga, Karana
- Festival calendar and spiritual guidance

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Expo team for the amazing development platform
- React Navigation for smooth navigation
- The astrology community for inspiration
- Hindu calendar and Panchang traditions

## 📞 Support

If you have any questions or need help with the app, please:

1. Check the [Issues](https://github.com/yourusername/astrology-app/issues) page
2. Create a new issue if your problem isn't already listed
3. Provide detailed information about your environment and the issue

---

⭐ **Star this repository if you found it helpful!** ⭐

*Made with ❤️ and ✨ cosmic energy*