# Psychologists.Services

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![Firebase](https://img.shields.io/badge/Firebase-Authentication%20%26%20Realtime%20DB-FFCA28?logo=firebase)
![License](https://img.shields.io/badge/License-MIT-green)

Psychologists.Services is a responsive React (TypeScript) application that allows users to browse licensed psychologists, sort them by different criteria, save favorites, and book appointments. The project showcases modern React development practices, including a fully typed codebase, authentication, protected routing, Firebase integration, reusable components, form validation, and responsive UI development.

## Preview

![Application Preview](./assets/Preview.png)

## Live Demo

🔗 [Live Demo](https://psychologists-services-git-main-viacheslavs-projects-09792cf9.vercel.app/)

## Demo Account

Use these credentials to explore the application without creating a new account.

Email: demo@example.com
Password: 111111

## About the project

Psychologists.Services consists of three pages:

- **Home** — a landing page with the company name, a slogan, and a call-to-action button that leads to the Psychologists page.
- **Psychologists** — a list of psychologist cards with sorting by name (A–Z / Z–A), price (lowest / highest), and rating (highest / lowest), plus a "Load more" button to reveal additional cards.
- **Favorites** — a private page, available only to authenticated users, showing every psychologist they've added to their favorites.

Authentication (registration, login, logout, and reading the current user) is implemented with Firebase Authentication. Psychologist data is stored in Firebase Realtime Database. Favorites are tied to the authenticated user (`users/{uid}/favorites`), so the state of the heart button persists after a page refresh.

## Features

- Responsive layout (320px–1440px)
- Firebase Authentication
- Firebase Realtime Database
- Protected routes
- Favorites persistence
- Form validation with React Hook Form + Yup
- Reusable modal components
- Custom dropdown components
- Responsive mobile navigation
- Toast notifications

## Tech stack

- React 18 + TypeScript + Vite
- React Router DOM
- Firebase (Authentication, Realtime Database)
- React Hook Form + Yup
- React Toastify
- CSS Modules

## Design & specification

- Figma design: [Psychologists.Services](https://www.figma.com/design/I5vjNb0NsJOpQRnRpMloSY/Psychologists.Services?node-id=0-1&p=f&t=cCcx2pwfhcw44d89-0)
- This project was implemented according to the course's technical specification (ТЗ), covering authentication, the psychologist data collection, card layout, sorting, favorites persistence, and modal behavior as described above.

## Project Structure

```text
src
├── components
├── context
├── firebase
├── hooks
├── pages
├── services
├── types
└── utils
```

## Getting started

1. Install dependencies:

```bash
   npm install
```

2. Create a project in the [Firebase Console](https://console.firebase.google.com/), enable **Authentication** (Email/Password provider) and **Realtime Database**.

3. Copy `.env.example` to `.env` and fill in your Firebase project's config values:

```bash
   cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_DATABASE_URL=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

4. Populate the `psychologists` node in Realtime Database with psychologist records matching the data shape below.

5. Run the project locally:

```bash
   npm run dev
```

## Build & deployment

```bash
npm run build
npm run deploy
```

`npm run deploy` publishes the contents of the `dist` folder to GitHub Pages using the `gh-pages` package. Before the first deploy, make sure the `base` value in `vite.config.ts` matches your repository name.

## Repository

🔗 https://github.com/Viacheslav-Bo/psychologists-services
