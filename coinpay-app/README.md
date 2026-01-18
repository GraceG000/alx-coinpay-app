# CoinPay Mobile App

## 📱 Project Overview

CoinPay is a mobile application UI built with **React Native** using **Expo**, **TypeScript**, and **NativeWindCSS**.  
This project is part of the **React Native UI Implementation Challenge** and focuses on translating a high-fidelity Figma design into a functional mobile user interface.

The app demonstrates clean UI composition, modern React Native practices, and file-based routing using **Expo Router**.

---

## 🎯 Objective

The objective of this challenge is to:
- Understand mobile UI development using React Native
- Accurately implement UI designs from Figma
- Use Expo with TypeScript and NativeWindCSS
- Build reusable components and multiple screens
- Follow proper project structure and documentation standards

---

## 🧩 Selected Design

- **CoinPay App** (from the provided Figma designs)

---

## 🛠 Tech Stack

- **React Native**
- **Expo**
- **TypeScript**
- **NativeWindCSS (TailwindCSS for React Native)**
- **Expo Router**

---

## 📂 Project Structure

```text
alx-coinpay-app/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx        # Onboarding Screen
│   ├── login.tsx        # Login Screen
│   ├── home.tsx         # Home Dashboard
│   └── wallet.tsx       # Wallet Screen
├── components/
│   └── PrimaryButton.tsx
├── assets/
├── constants/
├── nativewind-env.d.ts
├── tailwind.config.js
├── babel.config.ts
├── app.json
├── package.json
└── README.md
---
📱 Screens Implemented

Onboarding Screen

Login Screen

Home Dashboard

Wallet Screen

---
🎨 Styling

Styling is handled using NativeWindCSS, which allows Tailwind-style utility classes directly in React Native components using the className prop.
---
⚠️ Challenges Faced

Configuring NativeWind with TypeScript support

Resolving className TypeScript errors using type augmentation

Translating Figma spacing and typography accurately

Structuring navigation using Expo Router
---
✅ Key Learnings

Expo simplifies React Native development and routing

NativeWind enables fast and consistent UI styling

File-based routing improves navigation clarity

Proper project structure improves maintainability
