# Restaurant History Vue

![Vue](https://img.shields.io/badge/Vue-3-42b883?style=for-the-badge&logo=vue.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?style=for-the-badge&logo=vite&logoColor=white)
![Vuex](https://img.shields.io/badge/Vuex-State_Management-35495e?style=for-the-badge)
![Vue Router](https://img.shields.io/badge/Vue_Router-SPA_Navigation-42b883?style=for-the-badge)
![Vitest](https://img.shields.io/badge/Vitest-Testing-6e9f18?style=for-the-badge&logo=vitest&logoColor=white)

A modern Vue 3 single-page application for restaurant menu management with dish browsing, admin CRUD functionality, persistent view history tracking, Vuex-based state management, Vue Router navigation, localStorage persistence, Memento pattern implementation, and automated tests.

---

## Overview

**Restaurant History Vue** is a frontend SPA designed to manage and browse restaurant dishes.

The application provides a clean user interface for viewing dishes, filtering menu items, sorting by price, editing restaurant menu data, and tracking recently viewed dishes.

One of the key features of the project is a persistent dish view history system. The application automatically records when a user opens a dish details page or edit page. The history is stored as a limited queue, prevents duplicate entries, persists data in browser `localStorage`, and supports restoring previous history states through the Memento design pattern.

---

## Features

### Menu Browsing

- Display restaurant dishes as responsive cards
- View dish name, category, description, and price
- Open a detailed page for each dish
- Search dishes by name or description
- Filter dishes by category
- Sort dishes by price

### Admin Panel

- View all available dishes
- Add new dishes
- Edit existing dishes
- Delete dishes
- Manage menu data through centralized Vuex state

### View History System

- Automatically tracks opened dish details pages
- Tracks dish edit page visits
- Stores recently viewed dishes as a limited queue
- Prevents duplicate history items
- Moves repeated views to the top of the list
- Saves history to `localStorage`
- Restores history after page reload
- Displays history count in the navigation bar
- Provides quick links back to dish details and edit pages

### Memento Pattern

- Saves previous states of the view history
- Allows restoring the previous history state
- Keeps state restoration logic separated from the UI
- Preserves encapsulation of history management logic

### Testing

- Unit tests for Vuex history mutations
- Tests for history size limitation
- Tests for `localStorage` persistence and restoration
- Component tests for the history list
- Integration tests for Vue Router and Vuex interaction

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Vue 3 | Frontend framework |
| Vite | Build tool and development server |
| Vue Router | SPA routing |
| Vuex | Centralized state management |
| localStorage | Browser-side persistence |
| Vitest | Unit and integration testing |
| Vue Test Utils | Vue component testing |
| CSS | Custom responsive styling |

---

## Project Structure

```text
src/
├── assets/
│   └── styles.css
├── components/
│   ├── DishCard.vue
│   ├── DishForm.vue
│   ├── DishList.vue
│   └── HistoryList.vue
├── patterns/
│   └── historyMemento.js
├── router/
│   └── index.js
├── store/
│   ├── index.js
│   └── modules/
│       ├── dishes.js
│       └── history.js
├── views/
│   ├── AdminView.vue
│   ├── DishDetailsView.vue
│   ├── EditDishView.vue
│   ├── HistoryView.vue
│   └── MenuView.vue
├── App.vue
└── main.js

tests/
├── history.limit.spec.js
├── history.localStorage.spec.js
├── history.mutations.spec.js
├── HistoryList.spec.js
└── routerHistory.integration.spec.js
```

---

## Application Pages

### Menu Page

The main page displays all restaurant dishes.

Users can search dishes, filter them by category, sort them by price, and open detailed information about each dish.

### Admin Panel

The admin panel provides basic CRUD functionality for menu management.

Users can add new dishes, edit existing ones, and delete menu items.

### Dish Details Page

The details page displays extended information about a selected dish.

Opening this page automatically adds the dish to the view history.

### Edit Dish Page

The edit page allows updating dish data.

Opening this page for a specific dish is also tracked by the view history system.

### History Page

The history page displays the most recently viewed dishes.

Each history item contains the dish name, category, price, view date, and quick navigation buttons.

---

## View History Logic

The history system is implemented as a separate Vuex module.

Each viewed dish is stored as an object containing its identifier, name, category, price, and view timestamp.

The system follows these rules:

- New viewed dishes are added to the beginning of the history list
- Existing dishes are not duplicated
- Reopened dishes are moved to the top
- The history list is limited to a fixed number of items
- History data is synchronized with `localStorage`
- Previous states can be restored using the Memento pattern

---

## Memento Pattern Implementation

The project includes a separate implementation of the Memento design pattern in:

```text
src/patterns/historyMemento.js
```

The pattern is used to save snapshots of the previous history state before changes are applied.

This makes it possible to restore the previous state without exposing the internal structure of the history module.

---

## Getting Started

### Prerequisites

Make sure you have Node.js installed.

Check your Node.js version:

```sh
node -v
```

---

## Installation

Clone the repository:

```sh
git clone https://github.com/your-username/restaurant-history-vue.git
```

Navigate to the project folder:

```sh
cd restaurant-history-vue
```

Install dependencies:

```sh
npm install
```

---

## Development

Start the development server:

```sh
npm run dev
```

The application will be available at:

```text
http://localhost:5173/
```

---

## Build

Create a production build:

```sh
npm run build
```

Preview the production build locally:

```sh
npm run preview
```

---

## Testing

Run all tests:

```sh
npm run test
```

Expected result:

```text
Test Files  5 passed
Tests       9 passed
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the project for production |
| `npm run preview` | Previews the production build |
| `npm run test` | Runs unit and integration tests |

---

## Core Functionality

The application demonstrates several important frontend development concepts:

- Component-based architecture
- Single-page application routing
- Centralized state management
- Reactive UI updates
- Form validation
- Persistent browser storage
- Modular Vuex structure
- Design pattern usage
- Automated testing

---

## Screenshots

### Menu Page

Displays available dishes with filtering, sorting, and search functionality.

### Admin Panel

Provides tools for creating, editing, and deleting dishes.

### View History Page

Shows recently viewed dishes with quick navigation actions.

---

## Future Improvements

Possible future enhancements include:

- Adding backend API integration
- Implementing user authentication
- Adding dish images
- Supporting multiple user roles
- Extending analytics for popular dishes
- Adding import and export of menu data
- Improving accessibility and keyboard navigation

---

## License

This project is intended for educational and portfolio purposes.