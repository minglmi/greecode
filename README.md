# 🚀 GREECODE AI Interview Platform

<div align="center">
  <img src="public/Icon.png" alt="GREECODE Logo" width="120" height="120">
  
  **The Next-Generation AI-Powered Interview Platform**
  
  [![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue.svg)](https://www.typescriptlang.org/)
  [![Firebase](https://img.shields.io/badge/Firebase-12.2.1-orange.svg)](https://firebase.google.com/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.11-38B2AC.svg)](https://tailwindcss.com/)
  [![Vite](https://img.shields.io/badge/Vite-5.4.1-646CFF.svg)](https://vitejs.dev/)
</div>

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Authentication](#authentication)
- [Pages & Components](#pages--components)
- [Firebase Configuration](#firebase-configuration)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## 🌟 Overview

GREECODE is a cutting-edge AI-powered interview platform designed to revolutionize the technical interview process. Built with modern web technologies, it provides a comprehensive solution for conducting, managing, and analyzing technical interviews with AI assistance.

### 🎯 Key Highlights

- **AI-Powered Assistance**: Advanced AI algorithms to help with interview processes
- **Real-time Collaboration**: Interactive playground for coding challenges
- **Comprehensive Dashboard**: Complete analytics and interview management
- **Multi-Platform Support**: Works seamlessly across all devices
- **Secure Authentication**: Firebase-powered authentication with persistent sessions

## ✨ Features

### 🔐 Authentication & User Management
- **Multi-Provider Login**: Email/Password, Google, GitHub, Microsoft
- **Persistent Sessions**: Stay logged in across browser sessions
- **Real-time Profile Sync**: Firebase Firestore integration
- **Secure OTP Verification**: Email and phone number verification

### 📊 Dashboard & Analytics
- **Interactive Dashboard**: Real-time statistics and insights
- **Interview History**: Complete record of past interviews
- **Performance Analytics**: Detailed performance metrics
- **Progress Tracking**: Monitor improvement over time

### 🎮 Interactive Features
- **AI Playground**: Practice coding with AI assistance
- **Live Support**: Real-time help and guidance
- **Refer & Earn**: Built-in referral system
- **Wallet System**: Integrated payment and rewards

### 🎨 Modern UI/UX
- **Responsive Design**: Mobile-first approach
- **Dark Theme**: Sleek black and orange color scheme
- **Smooth Animations**: Framer Motion powered transitions
- **Accessible**: WCAG compliant design

## 🛠 Tech Stack

### Frontend
- **React 18.3.1** - Modern React with hooks and functional components
- **TypeScript 5.5.3** - Type-safe development
- **Vite 5.4.1** - Lightning-fast build tool
- **Tailwind CSS 3.4.11** - Utility-first CSS framework

### UI Components
- **shadcn/ui** - Beautiful, accessible component library
- **Radix UI** - Low-level UI primitives
- **Lucide React** - Beautiful icon library
- **Framer Motion** - Smooth animations

### Backend & Services
- **Firebase 12.2.1** - Backend-as-a-Service
  - Authentication (Multi-provider)
  - Firestore (Real-time database)
  - Analytics
- **React Router DOM 6.26.2** - Client-side routing

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ramcharantejpuli/greecode.git
   cd greecode
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication, Firestore, and Analytics
   - Update `src/config/firebase.ts` with your config

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:5173
   ```

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── AuthRedirect.tsx
│   ├── ProtectedRoute.tsx
│   └── ...
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication context
├── pages/              # Page components
│   ├── Dashboard.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── Playground.tsx
│   ├── Settings.tsx
│   └── ...
├── config/             # Configuration files
│   └── firebase.ts     # Firebase configuration
├── hooks/              # Custom React hooks
├── lib/                # Utility libraries
├── data/               # Static data
└── utils/              # Utility functions
```

## 🔐 Authentication

The platform uses Firebase Authentication with the following features:

### Supported Providers
- **Email/Password** - Traditional authentication
- **Google** - OAuth integration
- **GitHub** - Developer-friendly login
- **Microsoft** - Enterprise integration

### Security Features
- **Persistent Sessions** - Stay logged in across browser sessions
- **Protected Routes** - Automatic redirection for unauthenticated users
- **Real-time Auth State** - Instant updates across components
- **Secure Logout** - Complete session cleanup

### Implementation
```typescript
// Example usage
const { currentUser, login, logout } = useAuth();

// Login with email/password
await login(email, password);

// OAuth login
await loginWithGoogle();

// Logout
await logout();
```

## 📱 Pages & Components

### Core Pages
- **Landing Page** (`/landing`) - Marketing and feature showcase
- **Dashboard** (`/dashboard`) - Main user interface
- **Playground** (`/playground`) - Interactive coding environment
- **Settings** (`/settings`) - User profile and preferences
- **History** (`/history`) - Interview history and analytics

### Authentication Pages
- **Login** (`/login`) - User authentication
- **Signup** (`/signup`) - User registration with OTP verification

### Additional Pages
- **Wallet** (`/wallet`) - Payment and rewards system
- **Refer & Earn** (`/refer-earn`) - Referral program
- **Help & Support** (`/help-support`) - Customer support
- **Live Support** (`/live-support`) - Real-time assistance

## 🔥 Firebase Configuration

### Setup Steps

1. **Create Firebase Project**
   ```bash
   # Visit https://console.firebase.google.com/
   # Create new project
   # Enable required services
   ```

2. **Configure Authentication**
   ```typescript
   // Enable providers in Firebase Console
   // Update src/config/firebase.ts
   ```

3. **Set up Firestore**
   ```javascript
   // Collection structure
   users/{uid} {
     email: string,
     displayName: string,
     photoURL: string,
     createdAt: timestamp,
     lastLoginAt: timestamp
   }
   ```

### Environment Variables
Create a `.env.local` file (optional):
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
```

## 🚀 Deployment

### Netlify (Recommended)
```bash
npm run build
# Deploy dist/ folder to Netlify
```

### Vercel
```bash
npm run build
# Deploy with Vercel CLI or GitHub integration
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Write meaningful commit messages
- Add comments for complex logic
- Test your changes thoroughly

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Firebase** - Backend infrastructure
- **Vercel** - Deployment platform
- **shadcn/ui** - Component library
- **Tailwind CSS** - Styling framework
- **React** - Frontend framework

---

<div align="center">
  <p>Built with ❤️ by the GREECODE Team</p>
  <p>
    <a href="#top">Back to Top</a> •
    <a href="https://github.com/ramcharantejpuli/greecode/issues">Report Bug</a> •
    <a href="https://github.com/ramcharantejpuli/greecode/issues">Request Feature</a>
  </p>
</div>
