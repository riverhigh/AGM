# All Good Market - Deployment Guide

This guide covers deploying the backend to a production environment. For the database, we'll use PostgreSQL.

## Backend Deployment (Railway - Free & Recommended)

Railway offers a generous $5/month free tier with no cold starts, making it perfect for our Express/PostgreSQL stack.

### Step 1: Provision the Database
1. Go to [Railway.app](https://railway.app/) and sign up with GitHub.
2. Click **New Project** -> **Provision PostgreSQL**.
3. Wait for the database to be provisioned (takes ~30 seconds).

### Step 2: Deploy the Express API
1. On the same Railway project dashboard, click **New** -> **GitHub Repo**.
2. Select your `AGM` repository.
3. Railway will detect the `package.json` in the root. 
   **IMPORTANT:** Because our backend is in a subfolder, we need to configure the build.
4. Click on the newly deployed service, go to **Settings**.
5. Under **Build**, set the **Root Directory** to `/backend`.
6. Go to **Variables**.
7. Add a new variable `DATABASE_URL`. Railway will detect your PostgreSQL service and suggest its internal URL. Click to accept it.
8. Add the following additional variables:
   - `JWT_SECRET`: (e.g. `your_super_secret_jwt_key_here`)
   - `JWT_EXPIRES_IN`: `30d`
   - `NODE_ENV`: `production`

### Step 3: Run Migrations on the Cloud Database
Once deployed, we need to create the tables.
1. In the Railway dashboard, click on your **PostgreSQL** service -> **Data** or **Connect**.
2. You can use their built-in web terminal or connect via a local tool (like pgAdmin or DBeaver) using the external connection string.
3. Run the SQL from `backend/db/schema.sql` to create the tables.
4. Run the SQL from `backend/db/seed.sql` to populate sample artisans.

---

## App Integration
Once your backend is running, Railway will generate a public URL (e.g., `https://agm-backend-production.up.railway.app`).

1. Open your React Native app.
2. Go to `src/services/api.js`.
3. Update `PROD_URL` to match your new Railway URL:
   ```javascript
   const PROD_URL = 'https://agm-backend-production.up.railway.app';
   ```
4. Build the production app!
