# DEV_HUB // Developer Community Platform

A premium community platform built for developers, by developers. **DEV_HUB** is a high-performance, aesthetically-driven portal for sharing knowledge, showcasing technical projects, and connecting with a global mesh of peers.

---

## 🎯 Project Aims

The primary goal of **DEV_HUB** is to bridge the gap between social networking and technical documentation. It provides:
1.  **Professional Identity**: A dedicated space to showcase developer skills, GitHub contributions, and technical expertise.
2.  **Knowledge Synthesis**: A platform for sharing long-form technical insights with markdown support.
3.  **Real-time Collaboration**: Instant feedback through likes and comments on community threads.
4.  **Premium Experience**: A high-fidelity UI that resonates with the modern "Cyber-Kernel" aesthetic preferred by developers.

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Next.js 15 (App Router)](https://nextjs.org/) | Full-stack architecture, SSR, and Server Actions. |
| **Authentication** | [Auth.js (v5)](https://authjs.dev/) | Secure GitHub OAuth integration and session management. |
| **Database** | [MongoDB](https://www.mongodb.com/) | Persistent storage for users, posts, and interactive data. |
| **ORM** | [Mongoose](https://mongoosejs.com/) | Schema definition and typed data modeling. |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Responsive, utility-first design with custom glassmorphism. |
| **Icons** | [Lucide React](https://lucide.dev/) | Consistent, lightweight vector icons. |
| **State/Mutations** | Server Actions | Secure, type-safe data mutations without client-side boilerplates. |

## 📂 Architecture Overview

The project follows a modern, modular Next.js architecture:

-   **`app/`**: Contains the App Router hierarchy.
    -   `(auth)`: Authentication routes (Login).
    -   `(main)`: Core platform routes (Feed, Profiles, Posts).
    -   `api/`: Internal REST endpoints for client-side interactions (Likes/Comments).
-   **`actions/`**: Isolated server-side logic for data mutations, ensuring high security and performance.
-   **`components/`**: Atomic UI components, separated into layout, forms, and interactive units.
-   **`models/`**: Strict Mongoose schema definitions for consistent data integrity.
-   **`lib/`**: Centralized utilities, including database connection singletons and schema validators.

## 🚀 Setup & Deployment

1.  **Environment Sync**:
    Create a `.env.local` file with the following keys:
    ```bash
    MONGODB_URI=your_mongodb_connection_string
    AUTH_SECRET=your_nextauth_secret
    AUTH_GITHUB_ID=your_github_client_id
    AUTH_GITHUB_SECRET=your_github_client_secret
    ```
2.  **Install Dependencies**: `npm install`
3.  **Develop**: `npm run dev`
4.  **Production Build**: `npm run build`

---
*Developed as a Final Bootcamp Assignment - 2026. Built with precision for the developer community.*
