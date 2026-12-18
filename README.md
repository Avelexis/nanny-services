# Nanny.Services

## Project Overview

Nanny.Services is a web application for finding babysitters. Visitors can browse nanny profiles, review experience and ratings, and registered users can save favorites and request appointments.

## Demo

No deployed demo URL is configured in the project.

## Design

No Figma link is configured in the project.

## Features

- User registration, login, and logout with Firebase Authentication
- Nannies catalog backed by Firebase Realtime Database
- Sorting by name, hourly price, and popularity
- Favorites for authenticated users
- Nanny profile details and reviews
- Appointment request form
- Responsive Home, Nannies, and Favorites layouts

## Technologies

- React 19 and TypeScript
- JavaScript for selected Firebase and authentication modules
- Vite
- React Router
- Firebase Authentication and Realtime Database
- Zustand
- React Hook Form and Yup
- CSS Modules
- Lucide React
- React Hot Toast
- modern-normalize
- Inter via Fontsource

## Project Structure

```text
src/
  app/          Application entry, providers, and routing
  components/   Shared header, modal, and time picker
  features/     Authentication, nannies, favorites, and appointments
  hooks/        Shared React hooks
  pages/        Home, Nannies, and Favorites pages
  services/     Firebase integration
  styles/       Global styles and design variables
  types/        Domain types
  utils/        Shared helpers and constants
public/         Static public assets
```

## Installation

Requires Node.js and npm.

```bash
git clone <repository-url>
cd nanny-services
npm install
```

Create a local `.env` file using `.env.example` and provide the Firebase configuration for your project. Do not commit credentials.

## Environment Variables

The Vite client reads these variables:

| Variable | Purpose |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Firebase web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Authentication domain |
| `VITE_FIREBASE_DATABASE_URL` | Realtime Database URL |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project identifier |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket setting |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender identifier |
| `VITE_FIREBASE_APP_ID` | Firebase application identifier |

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Technical Assignment

The application implements a nanny discovery flow with authentication, catalog sorting, saved favorites, profile reviews, and appointment requests. Responsive styles support mobile and tablet widths while preserving the existing desktop rules at 1440px and above.
