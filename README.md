# HourGlass — E-Commerce Admin Dashboard

A modern, responsive e-commerce admin dashboard built with **Next.js, React, Tailwind CSS, and Supabase**. Sellzy provides an interface for managing store data, monitoring business performance, and exploring key e-commerce analytics.

## demo:
[demo](https://adminpanelnextjs-ashen.vercel.app)

<img width="2880" height="5786" alt="screencapture-adminpanelnextjs-ashen-vercel-app-admin-2026-12-13-02_23_35" src="https://github.com/user-attachments/assets/bd76b42c-35f1-4832-8a75-caeb6a9d0773" />


## ✨ Features

### Dashboard & Analytics
- Overview of key business metrics.
- Revenue overview and order status charts.
- Top-selling products and product categories.
- Visual summaries of store performance.

### Management Pages
- **Users:** Browse customer information and view customer details.
- **Orders:** Explore orders, customer details, and order statuses.
- **Products:** Browse product information.
- **Categories:** Explore product categories and related products.
- **Reports:** View business reports and top-performing products.

### User Interface
- Responsive dashboard layout.
- Collapsible sidebar navigation.
- Active navigation indicators.
- Search, sorting, filtering, and pagination.
- Reusable components and consistent styling.

### Authentication & Profile
- Sign-in and sign-up functionality.
- Role-based admin access.
- Editable demo admin profile information.
- Profile changes persist locally in the browser.

> **Note:** Profile editing is intended for the portfolio demo. Changes are stored in the visitor's browser and do not modify the actual admin account. Password editing is currently a frontend demonstration.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | UI development |
| JavaScript (JSX) | Application logic |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| Zustand | Client-side state management |
| Supabase | Database and authentication |
| TanStack Table | Data tables |
| Recharts | Data visualization |
| React Hook Form | Form management |
| Zod | Form validation |
| Lucide React | Icons |

## 📁 Project Structure


*The structure above is a simplified overview of the main application areas.*

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd my-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Replace the placeholder values with your Supabase project credentials.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🗄️ Database

This project uses Supabase as its backend.

The main database tables include:

- `users`
- `products`
- `categories`
- `orders`
- `order_items`

You will need your own Supabase project with the required tables and authentication configuration to run the application.

## 🎯 Project Goals

This project was developed to demonstrate practical frontend development skills, including:

- Building reusable React components.
- Managing application state.
- Integrating a frontend application with a backend service.
- Creating data-driven dashboards and charts.
- Implementing form validation.
- Building responsive layouts and navigation.
- Organizing a multi-page Next.js application.

## 📌 Future Improvements

- Product creation and editing.
- Improved inventory management.
- Additional analytics and reporting.
- Further UI and performance improvements.

---

**Built with React, Next.js, and Supabase.**
