# HRMS - Human Resource Management System

A modern, fully-featured HR management dashboard built with **HTML, CSS, and JavaScript** (vanilla). No backend required — demonstration data is baked in and user accounts are stored in your browser's local storage.

---

## ✨ Features

| Feature | Description |
| --- | --- |
| 🔐 **Login / Register** | Full authentication flow with password validation, "remember me", and local persistence |
| 📊 **Overview** | Total employees, present today, pending leave, monthly payroll, and live charts |
| 👥 **Employees** | Full employee directory with **search**, **department filter**, and add/edit/delete |
| 🕐 **Attendance** | Daily attendance tracking with check-in/check-out, status badges (present / late / absent), and "mark all present" |
| 🏖️ **Leave Requests** | Submit leave requests, approve/reject pending requests, filter by status |
| 💰 **Payroll** | Monthly payroll records with base salary, allowances, deductions, net pay, payslip viewer, and paid/unpaid status |
| 👤 **My Profile** | View employee profile details, edit personal info, and change password |

---

### 🔑 Demo Login

Any email + password works. For example:

- **Email:** `demo@hrms.com`
- **Password:** `123456` (any 6+ characters)

Or click **"Create one"** to register a new account — it will be saved in `localStorage`.

---

## 🗂️ Project Structure

```
sample website/
├── index.html        # Main HTML structure (auth + dashboard views + modals)
├── styles.css        # All styling, layout, and responsive rules
├── app.js            # Application logic (auth, employees, attendance, leave, payroll, charts)
└── README.md         # This file
```

---

## 🧩 How It Works

- **Views:** The app has two top-level views — the **Auth view** (login/register) and the **Dashboard view**. JavaScript toggles between them with the `hidden` class.
- **Authentication:** On registration, user data (`name`, `email`, `password`) is stored in `localStorage`. On login, credentials are validated against the stored user; a demo fallback allows any email with a 6+ character password.
- **Data:** Sample employees, attendance records, leave requests, and payroll records live in `app.js`. All CRUD operations update these in-memory arrays.
- **Navigation:** A sliding sidebar (with a hamburger menu on mobile) switches between pages using data attributes (`data-page`) and matching `#page-*` containers.
- **Charts:** Chart.js (CDN) renders the department distribution doughnut chart and weekly attendance bar chart on the overview page.
- **Persistence:** `localStorage` keeps your registered account, profile edits, and password changes between sessions.

---

## 📱 Responsive Design

- **Desktop (> 1024px):** Full sidebar + multi-column layouts.
- **Tablet / Mobile (≤ 768px):** Sidebar becomes a slide-in drawer triggered by the hamburger button; grids collapse to single column; tables scroll horizontally.

---

## 🛠️ Tech Stack

- **HTML5** — semantic markup
- **CSS3** — Flexbox, Grid, CSS variables, animations, responsive media queries
- **JavaScript (ES6+)** — DOM manipulation, event handling, Chart.js integration
- **Chart.js** — CDN-loaded charting library

---

## 📌 Notes

- This is a **frontend demo** — no real HR, security, or backend APIs are involved.
- Stored credentials live only in your browser's `localStorage`; clearing site data resets registered accounts.
- Deleting an employee also removes their attendance, leave, and payroll records.

---

## 📄 License

Free to use for **educational and demonstration purposes**.