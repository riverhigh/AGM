# All Good Market - Backend API

REST API for the All Good Market app built with Node.js, Express, and PostgreSQL.

## Local Setup

1. **Install PostgreSQL** and create a local database.
2. Run the schema and seed files:
   ```bash
   psql -U your_username -d your_database -f db/schema.sql
   psql -U your_username -d your_database -f db/seed.sql
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
5. Start development server:
   ```bash
   npm run dev
   ```

## Free Hosting (Recommended: Railway)

We recommend Railway for free hosting. The free tier gives $5/month, which is plenty for this API.

1. Create a free account at [Railway.app](https://railway.app/).
2. Click **New Project** -> **Provision PostgreSQL**.
3. Click **New** -> **GitHub Repo** and select your AGM repository.
4. Go to the variables tab for your AGM Node.js service.
5. Add the `DATABASE_URL` variable (Railway will prompt to link it automatically to the DB you created).
6. Add your `JWT_SECRET`, `PAYSTACK_SECRET_KEY`, etc.

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new customer or artisan
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh JWT token

### Artisans
- `GET /api/artisans` - List all artisans (supports filtering and search)
- `GET /api/artisans/:id` - Get artisan details
- `PATCH /api/artisans/:id` - Update artisan profile
- `PATCH /api/artisans/:id/availability` - Toggle availability
- `GET /api/artisans/:id/reviews` - Get artisan reviews

### Bookings
- `POST /api/bookings` - Create a booking
- `GET /api/bookings` - List bookings (for current user)
- `GET /api/bookings/:id` - Get booking details
- `PATCH /api/bookings/:id/status` - Update booking status
- `DELETE /api/bookings/:id` - Cancel booking

### Reviews
- `POST /api/reviews` - Add a review
- `GET /api/reviews/artisan/:id` - Get reviews for an artisan

### Users
- `GET /api/users/me` - Get current user profile
- `PATCH /api/users/me` - Update profile
- `GET /api/users/me/notifications` - Get notifications
- `PATCH /api/users/me/notifications/read` - Mark notifications as read
