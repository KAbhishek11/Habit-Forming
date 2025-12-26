# replit.md

## Overview

This is a cross-platform habit tracking mobile application built with Expo and React Native. The app allows users to track daily habits through a GitHub-style contribution grid visualization. Users can create habits, mark them as complete for specific days, and view their progress over time. The application runs on iOS, Android, and web platforms using a single codebase.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: Expo SDK 54 with React Native 0.81 using the new architecture
- **Routing**: File-based routing with expo-router, where the `app/` directory defines the navigation structure
- **Navigation Pattern**: Tab-based navigation using `@react-navigation/bottom-tabs` with a Stack navigator for auth flow
- **State Management**: Local React state with useState hooks (no external state management library)
- **Theming**: Built-in dark/light theme support using React Navigation's ThemeProvider, currently defaulting to dark theme
- **Styling**: React Native StyleSheet API with inline styles

### Screen Structure
- `/login` - Authentication entry point (currently UI-only, no backend validation)
- `/(tabs)/index` - Main home screen with habit tracking grid
- `/(tabs)/explore` - Example/exploration screen from Expo starter template
- `/+not-found` - 404 error handling

### Component Architecture
- **Themed Components**: `ThemedText` and `ThemedView` provide consistent styling across light/dark modes
- **UI Components**: Platform-specific implementations for icons (`IconSymbol`) and tab bar backgrounds
- **Feature Components**: `ContributionGrid` renders the habit tracking grid with toggleable squares
- **Utility Components**: `Collapsible`, `ExternalLink`, `HapticTab` for enhanced UX

### Data Model
Habits are stored as local state with this structure:
```typescript
{
  id: string,
  name: string,
  color: string,
  data: boolean[] // 30-day tracking array
}
```

### Platform Support
- iOS: Native SF Symbols for icons, blur effect tab bar background
- Android: MaterialIcons fallback, edge-to-edge display enabled
- Web: Metro bundler with static output, react-native-web for compatibility

## External Dependencies

### Core Framework
- **Expo SDK 54**: Managed workflow with new architecture enabled
- **React 19.1**: Latest React version with concurrent features
- **React Native 0.81**: Mobile framework with new architecture support

### Navigation
- **expo-router 6**: File-based routing system
- **@react-navigation/native 7**: Core navigation library
- **@react-navigation/bottom-tabs 7**: Tab navigation implementation

### UI/UX Libraries
- **expo-image**: Optimized image component
- **expo-blur**: iOS blur effects for tab bar
- **expo-haptics**: Tactile feedback on iOS
- **expo-symbols**: Native SF Symbols on iOS
- **react-native-reanimated 4**: Animation library for smooth transitions
- **react-native-gesture-handler**: Touch gesture handling
- **react-native-screens**: Native screen containers for performance

### Utilities
- **expo-font**: Custom font loading (SpaceMono)
- **expo-splash-screen**: Splash screen management
- **expo-web-browser**: In-app browser for external links
- **expo-linking**: Deep linking support
- **expo-constants**: Access to app configuration

### Development Tools
- **TypeScript 5.9**: Type safety with strict mode enabled
- **ESLint 9**: Code linting with Expo configuration
- **Jest with jest-expo**: Testing framework

### No Backend Integration
Currently the app is frontend-only with no database, API, or authentication backend. The login screen is UI-only and habits are stored in component state (not persisted).