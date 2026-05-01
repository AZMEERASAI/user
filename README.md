# Custom Greetings & Wishes App

Full-stack web application to create personalized greeting images by combining:
- template background image
- user profile image (circular top-left)
- user name (top center)

## Tech Stack

- Frontend: React + Tailwind CSS + Vite
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)
- Auth: JWT Access + Refresh Tokens (Email/Password + Guest login)
- Image Processing: Canvas API (client-side)

## Project Structure

```txt
USER/
  backend/
    src/
      config/
        db.js
      controllers/
        authController.js
        categoryController.js
        templateController.js
        userController.js
      middleware/
        authMiddleware.js
      models/
        Category.js
        Template.js
        User.js
      routes/
        authRoutes.js
        categoryRoutes.js
        templateRoutes.js
        userRoutes.js
      seed.js
      server.js
    .env.example
    package.json
    Dockerfile
  frontend/
    src/
      components/
        AuthPanel.jsx
        HomePage.jsx
        PremiumModal.jsx
        TemplateCard.jsx
      context/
        AuthContext.jsx
      services/
        api.js
      utils/
        imageComposer.js
      App.jsx
      index.css
      main.jsx
    .env.example
    index.html
    package.json
    postcss.config.js
    tailwind.config.js
    vite.config.js
    Dockerfile
  docker-compose.yml
  README.md
```

## Backend Setup

1. Open terminal in `backend`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` from example:
   ```bash
   copy .env.example .env
   ```
4. Ensure MongoDB is running locally.
5. Seed sample categories/templates (optional, app also auto-seeds if DB is empty):
   ```bash
   npm run seed
   ```
6. Start backend:
   ```bash
   npm run dev
   ```

Backend runs on: `http://localhost:5000`

## Frontend Setup

1. Open terminal in `frontend`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` from example:
   ```bash
   copy .env.example .env
   ```
4. Start frontend:
   ```bash
   npm run dev
   ```

Frontend runs on: `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/guest`
- `POST /api/auth/refresh` (refresh access token)
- `POST /api/auth/logout` (invalidate refresh token)

### User Profile
- `GET /api/users/me` (JWT required)
- `PUT /api/users/me` (JWT required)

### Templates / Categories
- `GET /api/templates?category=all|birthday|anniversary|festivals&tab=all|shayari|joke|updesh`
- `GET /api/categories`

## Core Image Personalization Logic

Implemented in `frontend/src/utils/imageComposer.js`.

Flow:
1. Load template image and profile image.
2. Draw template as canvas background.
3. Draw profile image clipped to circular mask at top-left.
4. Draw user name top-center with stroke + fill for readability.
5. Export merged result as PNG data URL.

Used by `TemplateCard` when user clicks Download or Share.

## Share Support

Each template card provides:
- Download merged image
- WhatsApp share
- Instagram flow helper (download + manual upload note)
- Email share

## Premium Simulation

- Templates have `isPremium`.
- Premium templates show **Upgrade to Premium** popup.
- No real payment integration (as requested).

## Bonus Included

- Lazy loading for template images (`loading="lazy"`)
- Dark mode toggle
- Smooth transitions with Tailwind utility classes

## Route Protection + Token Refresh

- Protected backend routes use JWT middleware (`Authorization: Bearer <access_token>`).
- Access tokens are short-lived (`JWT_EXPIRES_IN`, default 15m).
- Refresh tokens are long-lived (`JWT_REFRESH_EXPIRES_IN`, default 7d) and stored per user.
- Frontend auto-refreshes expired access tokens using `/api/auth/refresh` and retries protected calls.
- Session bootstrap on app load validates token with `/api/users/me`.

## One-Command Docker Startup

1. From project root:
   ```bash
   docker compose up --build
   ```
2. App URLs:
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:5000`
   - MongoDB: `mongodb://localhost:27017`

To pass your real Google client ID in Docker:
```bash
docker compose up --build
```

## Production Notes

- Add server-side validation (Joi/Zod) for stricter input checks.
- Use cloud storage/CDN for image assets.
- Configure CORS and JWT secret securely in deployment.
