<div align="center">

# Nanny.Services

### Find trusted childcare support for your family

Browse nanny profiles, compare experience, save favorites, and send appointment requests.

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Realtime%20Database-ffca28?logo=firebase&logoColor=111)](https://firebase.google.com/)

</div>

---

## Contents

- [Overview](#overview)
- [Features](#features)
- [Demo and design](#demo-and-design)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Technical assignment](#technical-assignment)

## Overview

Nanny.Services is a childcare discovery web application. Visitors can explore nanny profiles and reviews. Registered users can save profiles to Favorites and submit an appointment request.

The app is built with React and TypeScript, with Firebase Authentication and Realtime Database providing its backend services.

## Features

- **Account access** — register, log in, and log out using Firebase Authentication.
- **Nanny catalog** — browse profiles with location, experience, hourly rate, rating, and reviews.
- **Sorting and filtering** — sort alphabetically, by rating, or show nannies above or below the `$10` hourly rate threshold.
- **Favorites** — authenticated users can save and remove nanny profiles.
- **Appointment requests** — submit contact details and a preferred meeting time for a nanny.
- **Responsive pages** — layouts for Home, Nannies, and Favorites adapt to mobile, tablet, and desktop screens.

## Demo and design

- **Live demo:** No deployed URL is currently listed in the project.
- **Figma:** No design link is currently listed in the project.
- **Repository:** [github.com/Avelexis/nanny-services](https://github.com/Avelexis/nanny-services)

## Technology stack

| Area | Technologies |
| --- | --- |
| UI | React 19, TypeScript, JavaScript |
| Build and development | Vite 8 |
| Routing | React Router |
| Backend services | Firebase Authentication, Firebase Realtime Database |
| State management | Zustand |
| Forms and validation | React Hook Form, Yup, `@hookform/resolvers` |
| Styling | CSS Modules, modern-normalize |
| UI utilities | Lucide React, React Hot Toast, Inter via Fontsource |

## Getting started

### Requirements

- Node.js
- npm
- A Firebase project with Authentication and Realtime Database configured

### Install

```bash
git clone https://github.com/Avelexis/nanny-services.git
cd nanny-services
npm install
```

### Configure Firebase

Copy `.env.example` to `.env` and add your Firebase web app configuration. The application checks that all required variables are present at startup. Keep private credentials out of version control.

### Start the development server

```bash
npm run dev
```

Vite prints the local development URL in the terminal.

## Environment variables

| Variable | Description |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Firebase web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Authentication domain |
| `VITE_FIREBASE_DATABASE_URL` | Realtime Database URL |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket setting |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase web app ID |

Use the values from your own Firebase project. No keys or credentials are included in this README.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check the project and create a production build |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
public/                       Static files, including the favicon
src/
├── app/                      App shell, auth provider, and route definitions
├── components/               Shared Header, Modal, and TimePicker
├── features/
│   ├── appointments/         Appointment form, validation, and database service
│   ├── auth/                 Authentication forms, service, and state
│   ├── favorites/            Favorites service and state
│   └── nannies/              Catalog, profile card, sorting, and data service
├── hooks/                    Shared React hooks
├── pages/                    Home, Nannies, and Favorites
├── services/firebase/        Firebase initialization and service helpers
├── styles/                   Global styles and design variables
├── types/                    Application data types
└── utils/                    Shared helpers and constants
```

## Technical assignment

The project implements a nanny discovery flow with account registration and login, a sortable nanny catalog, saved favorites for authenticated users, profile reviews, and appointment requests. Responsive layouts support the project's mobile, tablet, and desktop breakpoints.

