# MESS BARI - Premium Student Accommodation Portal 🎓🏡

A modern, high-performance web platform designed to help students and bachelors find premium shared and single-occupancy rooms near their university campuses. Built with a focus on seamless user experience, direct agent communication, and transparent property showcasing.

## ✨ Features

- **Advanced Search & Filtering**: Instantly filter accommodations by campus proximity, occupancy type (single/shared), dining plans, and budget.
- **Direct WhatsApp Integration**: No middlemen. Users can click to inquire and the app automatically pre-fills a detailed WhatsApp message to the property manager.
- **Authentic Photo Gallery**: A masonry-style gallery with a fullscreen lightbox viewer showcasing real, unfiltered photos of room interiors and campus exteriors.
- **Modern UI/UX**: Premium aesthetic featuring glassmorphism elements, smooth micro-animations, and a responsive dark-themed design built for all devices.
- **Owner Portal Lead Generation**: Built-in forms for property owners to list their own spaces on the platform.

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite (Lightning fast HMR and optimized production builds)
- **Styling**: Tailwind CSS (with custom glassmorphism utilities)
- **Icons**: Lucide React
- **Deployment**: Configured for seamless deployment on Vercel/Netlify

## 🚀 Getting Started Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/mess-bari.git
   cd mess-bari
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory based on `.env.example`:
   ```env
   VITE_AGENT_PHONE=your_whatsapp_number_with_country_code
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

## 📦 Deployment

This project is fully optimized for static hosting platforms like Vercel, Netlify, or GitHub Pages.

**To deploy on Vercel (Recommended):**
1. Push your code to a GitHub repository.
2. Go to Vercel and import your repository.
3. Add the `VITE_AGENT_PHONE` environment variable in Vercel settings.
4. Click deploy!

## 📸 Screenshots

*(You can add screenshots of your running app here later!)*

---
*Developed to simplify student housing.*
