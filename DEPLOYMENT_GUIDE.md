# 🚀 Deployment Guide: SCSM Website

Follow these steps exactly to deploy your website live.

## Part 1: Backend (Vercel)
This hosts your Database connection and Payment API.

1.  **Push to GitHub:**
    *   Commit and push all your project files to a GitHub repository.

2.  **Deploy on Vercel:**
    *   Go to [vercel.com](https://vercel.com/new).
    *   Import your GitHub repository.
    *   Go to **"Environment Variables"** section and add these 3:
        *   `MONGODB_URI`: (Copy from your local .env)
        *   `CASHFREE_APP_ID`: (Your **Production** App ID 1****)
        *   `CASHFREE_SECRET_KEY`: (Your **Production** Secret Key f****)
    *   Click **Deploy**.

3.  **Get Backend URL:**
    *   After deployment, copy the domain Vercel gives you (e.g., `https://scsm-exam-portal.vercel.app`).
    *   **Verify:** Open `https://your-vercel-url.vercel.app/api/login` in browser. It should say "Method Not Allowed" (this means it's working!).

---

## Part 2: Frontend (Hostinger)
This hosts your visual website.

1.  **Update Configuration:**
    *   Open the file `.env.production` in your project folder.
    *   Replace the URL with your **New Vercel Backend URL**.
    *   Example: `VITE_API_BASE_URL=https://scsm-exam-portal.vercel.app` (No Request trailing slash `/`)

2.  **Build Project:**
    *   Open Terminal and run:
        ```bash
        npm run build
        ```
    *   This will create a `dist` folder.

3.  **Upload to Hostinger:**
    *   Open your Hostinger File Manager -> `public_html`.
    *   Delete old files (if any).
    *   Upload correct contents:
        *   Open your local `dist` folder.
        *   Select **ALL files** inside it (assets folder, index.html, etc.).
        *   Drag and drop them into `public_html`.

🎉 **Done! Your website is now LIVE.**
