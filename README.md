# Content Explorer

## 📘 Description

Content Explorer is a web application that allows users to browse, search, and explore a collection of products through a clean and responsive interface. It focuses on fast data access, clear presentation, and a smooth user experience when navigating large datasets.

---

## ⚙️ Setup Instructions

Follow these steps to run the project locally:

```bash
git clone <your-repo-url>
cd <your-project-folder>
npm install
npm run dev
```

The app will be available at:
[http://localhost:3000](http://localhost:3000)

---

## 🛠 Tech Stack

* Next.js (App Router)
* TypeScript (strict mode)
* React
* Tailwind CSS (or CSS Modules)
* TanStack Query (for client-side data fetching)

---

## 🧱 Architecture

The project follows a **feature-based architecture** to keep logic, UI, and data handling organized and scalable.

* `app/` – Handles routing and page composition. Pages act as entry points and arrange features
* `features/products/` – Contains all product-related logic, including data fetching, hooks, components, and types
* `components/` – Global, reusable UI components (e.g. Header, layout wrappers)
* `lib/` – Shared utilities such as API configuration and providers
* `types/` – Shared TypeScript definitions used across the app

### Key Principles

* Pages control layout and placement
* Features manage functionality and domain logic
* Components remain reusable and presentation-focused
