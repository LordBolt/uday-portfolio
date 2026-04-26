# Uday's Portfolio - Instructional Design & eLearning Development

A modern, high-performance portfolio built to showcase interactive eLearning modules, instructional design architecture, and multimedia training assets.

## 🚀 Live Site
**[View the Live Portfolio Here](https://uday-portfolio-lime.vercel.app/)** *(Update this link if you changed your Vercel domain!)*

## 🏗️ Technical Architecture

This portfolio is built with a focus on speed, user experience, and scalable media delivery. It utilizes a **Decoupled Architecture** to handle heavy eLearning exports without sacrificing load times:

* **Frontend Application (This Repository):** A lightweight, lightning-fast React application that handles the UI, glassmorphic animations, and routing. Deployed via Vercel for edge-network delivery.
* **Media Storage (Secondary Repository):** Heavy SCORM/Web exports (Articulate Storyline, Rise) and video files are hosted in a separate GitHub Pages storage bucket. The frontend application fetches these interactive files via secure `iframes` only when requested by the user.

## 💻 Tech Stack

* **Framework:** React + Vite
* **Styling:** Tailwind CSS (Custom Dark/Glassmorphism theme)
* **Icons:** Lucide React
* **Deployment & CI/CD:** Vercel (Continuous Deployment via GitHub)
