# Finance Dashboard UI

## Overview

This is a frontend-only finance dashboard I built as part of a Frontend Developer Intern assignment. The goal here was to create a clean, modern, and highly responsive interface where users can easily visualize their cash flow, track their spending habits, and manage day-to-day transactions.

I focused heavily on the user experience—making sure the charts feel snappy, the data is easy to read, and interactions (like adding records or opening the sidebar) feel buttery smooth.

## Key Features

- **Dashboard Summary:** High-level metrics for Total Balance, Income, and Expenses at a glance.
- **Interactive Charts:** A Line Chart to see balance trends over time, and a Pie Chart to break down where the money is going by category.
- **Transaction Management:** A robust table to view records, complete with a search bar, category/type filters, and sorting.
- **Role-Based Access (Simulated):** A toggle between "Admin" and "Viewer" states. Admins get all the CRUD powers (Create, Edit, Delete), while Viewers get a clean, read-only experience.
- **Dark Mode:** A sleek dark theme toggle that remembers your preference.
- **Data Persistence:** Uses `localStorage` under the hood so when you come back, your transactions (and your preferred theme) are exactly where you left them.
- **Export to CSV:** A handy little button to download your visible transaction data.
- **Premium Animations:** I used Framer Motion for everything from staggered list pop-ups to smooth modal entries and a sleek collapsible sidebar.

## Tech Stack

- **React (v18):** Core component architecture and UI.
- **Vite:** Blazing fast build tool and dev server.
- **Tailwind CSS:** For all the styling. Used a lot of utility classes to keep things clean and responsive.
- **Framer Motion:** For those smooth, app-like transitions.
- **React Router DOM:** To handle multi-page navigation without reloading.
- **Recharts:** Powering the data visualization.
- **Lucide-React:** For crisp, scalable icons.

## How It Works

The app is built around a centralized `AppContext`. On initial load, the app hydrates state from `localStorage` using some placeholder seed data I wrote to ensure the charts aren't empty on first run.

From there, all the heavy lifting (filtering transactions, calculating totals, handling auth states) is done locally. When you add a new transaction via the modal or tweak an existing one, the context updates state and quietly syncs it back to `localStorage` so nothing gets lost.

## Role-Based UI Explanation

I wanted to simulate a real SaaS environment where permissions matter.

- **Admin Role:** Shows the "Add Transaction" button and injects an extra "Actions" column into the data table (with edit and delete buttons).
- **Viewer Role:** Perfectly hides these buttons and layout elements.

This isn't just CSS hiding elements—the components conditionally render based on the current context role to ensure the UI stays completely clutter-free for Viewers.

## State Management Approach

For a frontend-only app of this scope, Redux would have been absolute overkill. Instead, I opted for React's native Context API combined with a custom hook (`useApp`).

This gave me a clean central store to manage:

- The transaction array
- The current filter and sort states
- The currently acting user role and session

It keeps prop-drilling to a minimum and makes things like the Summary Cards dynamically update the instant a transaction is modified elsewhere.

## Design Decisions

- **Split-Screen Authenticator:** Added a premium 50/50 split login screen with dummy creds just to set the tone of a professional app.
- **Layout Architecture:** Kept the Sidebar collapsible to maximize screen real estate for the data tables on smaller screens.
- **Color Palette:** Stuck to neutral slates and indigos, with distinct semantic reds/emeralds for income vs. expenses so the user can literally understand their cashflow without reading the numbers.

## Folder Structure

Tried to keep things logical and modular:

```text
src/
├── components/
│   ├── dashboard/      # Charts & summary widgets
│   ├── layout/         # AppShell, Sidebar, Header
│   ├── transactions/   # Table, Filters, Add/Edit/View Modals
│   ├── ui/             # Reusable low-level bits (Badges, Buttons)
│   └── insights/       # Smart data insights panel
├── context/            # AppContext and ThemeContext
├── data/               # The initial seed data generator
├── pages/              # Top-level route components (Overview, Transactions, Insights)
├── utils/              # Helper functions (formatters, CSV exporter)
└── App.jsx             # Router and Providers setup
```

## Setup Instructions

To run this locally, you just need Node installed on your machine.

1. Clone or unzip the project folder.
2. Open your terminal in the root directory.
3. Run `npm install` to grab the dependencies.
4. Run `npm run dev` to start the local Vite server.
5. Pop open `http://localhost:5173` in your browser!

## Future Improvements

If I were to build on this further, I'd probably look at:

- **Backend Integration:** Hooking it up to Firebase or Supabase so data is properly stored over the network.
- **Pagination:** If a user gets hundreds of transactions, the frontend filter logic would need to be paginated so the browser doesn't choke.
- **More Robust Testing:** Slipping in some Jest or React Testing Library suites to ensure the core calculating utils never break.

## Author Note

I really enjoyed building this! It was a great exercise in balancing tight state management with a polished, user-friendly UI. I hope you enjoy exploring the code as much as I enjoyed writing it. If you have any questions about how any specific piece of the logic works, just let me know!
