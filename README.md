# 💰 Finance Dashboard UI

A clean and interactive finance dashboard built as part of a Frontend Developer Internship assignment.
The goal was to design a simple, user-friendly interface to track financial activity and demonstrate frontend development skills.

---

## 🚀 Overview

This project provides a dashboard where users can:

* View overall financial summary
* Explore and manage transactions
* Understand spending patterns
* Switch between roles (Admin / Viewer)

The focus was on **clarity, usability, and structured component design** rather than over-complicating the solution.

---

## ✨ Features

* 📊 **Dashboard Overview**

  * Total Balance, Income, Expenses
  * Balance trend chart
  * Category-wise expense breakdown

* 📋 **Transactions Management**

  * View transactions in a table
  * Search, filter, and sort functionality

* 👤 **Role-Based UI (Simulated)**

  * Viewer → Read-only access
  * Admin → Add, edit, delete transactions

* ➕ **Add Transaction Modal**

  * Clean UI with basic validation
  * Smooth open/close animation

* 🌙 **Dark Mode**

  * Toggle between light and dark theme
  * Preference saved in localStorage

* 💾 **Local Storage Persistence**

  * Transactions and settings are stored locally

* 📤 **Export CSV**

  * Download transaction data easily

* ✨ **Animations**

  * Smooth transitions and interactive UI elements

* 📱 **Responsive Design**

  * Works across desktop, tablet, and mobile

---

## 🛠️ Tech Stack

* **React (Vite)**
* **Tailwind CSS**
* **Recharts**
* **Context API**
* **LocalStorage**

---

## ⚙️ How It Works

* **State Management**
  Managed using React Context for transactions, filters, role, and theme.

* **Role-Based UI**
  UI elements are conditionally rendered based on selected role (Admin / Viewer).

* **Data Persistence**
  All data is stored in localStorage to simulate a backend.

---

## 📁 Folder Structure

```
src/
 ├── components/
 │    ├── dashboard/
 │    ├── transactions/
 │    ├── insights/
 │    ├── layout/
 │    └── ui/
 │
 ├── pages/
 ├── context/
 ├── utils/
 ├── data/
```

---

## 🧪 Setup Instructions

```bash
npm install
npm run dev
```

---

## 🔮 Future Improvements

* Backend integration (API + database)
* User authentication system
* Advanced analytics & reports
* Better filtering and grouping

---

## 💭 My Approach

I focused on building a clean and intuitive UI while keeping the implementation simple and scalable.
Instead of over-engineering, I structured the components in a way that would be easy to extend in a real-world application.

---

## 👨‍💻 Author

**Riyaj Mujawar**
Frontend Developer (React)

---
