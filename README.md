# Multi-Category Catalog

A responsive multi-category catalog web application built using Next.js and Tailwind CSS.  
It dynamically displays items grouped by category from a JSON dataset and provides item detail pages with dynamic routing.

---

## Features

- Dynamic category grouping from JSON data
- Responsive grid layout (mobile, tablet, desktop)
- Category navigation with smooth scrolling
- Dynamic item detail pages using slug-based routing
- Reusable components for clean architecture
- Modern UI with Tailwind CSS styling

---

## Tech Stack

- Next.js (App Router)
- React
- Tailwind CSS
- TypeScript

---

## 📁 Project Structure

- `CategoryNav` - Navigation between categories  
- `CategorySection` - Displays grouped items under each category  
- `ProductCard` - Individual product display component  
- `Item Page` - Dynamic route for product details
- `Splash` - Simple intro
- `data.json` → Source data for rendering UI  

---

## How to Run

```bash
npm install
npm run dev
