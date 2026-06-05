# Seamless Feedback

A modern, full-stack survey and feedback collection platform built with React, Node.js, Express, and MongoDB. Create, share, and analyze surveys with ease.

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## Features

- **Google OAuth Authentication** - Secure sign-in with Google accounts
- **Survey Builder** - Create surveys with multiple question types (text, rating, multiple choice, yes/no)
- **Shareable Links** - Generate unique links for anyone to respond (no account needed)
- **Real-time Analytics** - Track responses and gather insights
- **Stripe Integration** - Credit-based system for survey creation
- **Modern UI** - Built with Tailwind CSS for a clean, responsive design
- **Security** - Helmet, CORS, rate limiting, and more

## Tech Stack

### Backend
- **Node.js** (>=18.0.0)
- **Express.js** - Web framework
- **MongoDB** with **Mongoose** - Database & ODM
- **Passport.js** - Google OAuth 2.0 authentication
- **Stripe** - Payment processing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API protection

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Redux Toolkit** - State management
- **RTK Query** - API state management
- **React Router 7** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form handling
- **Stripe JS** - Payment integration
- **React Icons** - Icon library

## Prerequisites

- Node.js >= 18.0.0
- npm or yarn
- MongoDB (local or Atlas)
- Google OAuth credentials
- Stripe account (for payments)

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/iXluda-Tech/feedback-app.git
cd feedback-app
```

### 2. Install Dependencies

```bash
# Install server dependencies
npm install

# Install client dependencies
npm install --prefix client
```

Or use the convenience script:

```bash
npm run install:all
```

### 3. Environment Configuration

Copy the example environment file and configure your credentials:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_DB_URI=mongodb://localhost:27017/feedback-app

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Cookie Session
COOKIE_KEY=your_secure_random_string

# Stripe
STRIPE_SECRET=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Client URL
CLIENT_URL=http://localhost:5173
```

Create the client environment file:

```bash
cp client/.env.example client/.env.local
```

Edit `client/.env.local`:

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

### 4. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:5000/auth/google/callback` (development)
   - `https://your-domain.com/auth/google/callback` (production)

### 5. Run the Application

**Development mode** (runs both server and client):

```bash
npm run dev
```

Or run separately:

```bash
# Server only (with nodemon)
npm run server

# Client only (Vite dev server)
npm run client
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Project Structure

```
feedback-app/
├── client/                 # Frontend React application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services (RTK Query)
│   │   ├── slices/        # Redux slices
│   │   ├── store/         # Redux store configuration
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Tailwind CSS imports
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   ├── tailwind.config.js # Tailwind configuration
│   └── package.json
├── config/                # Server configuration
│   ├── keys.js           # Environment key loader
│   └── prod.js           # Production keys
├── middleware/            # Express middleware
│   └── auth.js           # Authentication middleware
├── models/               # Mongoose models
│   ├── User.js           # User schema
│   └── Survey.js         # Survey schema
├── routes/               # Express routes
│   ├── auth.js           # Authentication routes
│   ├── billing.js        # Stripe payment routes
│   └── surveys.js        # Survey CRUD routes
├── services/             # Server services
│   └── passport.js       # Passport configuration
├── index.js              # Server entry point
├── package.json
└── README.md
```

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/auth/google` | Initiate Google OAuth |
| GET | `/auth/google/callback` | OAuth callback |
| GET | `/api/logout` | Logout user |
| GET | `/api/current_user` | Get current user |

### Surveys
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/surveys` | Get user's surveys | Yes |
| GET | `/api/surveys/:id` | Get single survey | Yes |
| GET | `/api/surveys/public/:shareLink` | Get public survey | No |
| POST | `/api/surveys` | Create survey | Yes |
| PATCH | `/api/surveys/:id` | Update survey | Yes |
| POST | `/api/surveys/:id/publish` | Publish survey | Yes |
| POST | `/api/surveys/:id/close` | Close survey | Yes |
| DELETE | `/api/surveys/:id` | Delete survey | Yes |
| POST | `/api/surveys/:shareLink/respond` | Submit response | No |
| GET | `/api/surveys/:id/analytics` | Get survey analytics | Yes |

### Billing
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/stripe` | Create charge (legacy) | Yes |
| POST | `/api/stripe/checkout-session` | Create checkout session | Yes |

## Credit System

- Each user starts with 0 credits
- $5 purchase = 5 credits
- Creating a survey costs 1 credit
- Responding to surveys is free

## Deployment

### Heroku

```bash
heroku create your-app-name
heroku config:set NODE_ENV=production
heroku config:set MONGO_DB_URI=your_mongodb_uri
heroku config:set GOOGLE_CLIENT_ID=your_client_id
heroku config:set GOOGLE_CLIENT_SECRET=your_client_secret
heroku config:set COOKIE_KEY=your_cookie_key
heroku config:set STRIPE_SECRET=your_stripe_secret
heroku config:set STRIPE_PUBLISHABLE_KEY=your_stripe_key
heroku config:set CLIENT_URL=https://your-app-name.herokuapp.com

git push heroku main
```

### Other Platforms

The app can be deployed to any platform that supports Node.js:
- **Railway**: Connect your repo and add environment variables
- **Render**: Use the `npm start` command for the build
- **Vercel**: Deploy the frontend separately and connect to backend

## Building for Production

```bash
# Build client
npm run build

# Start production server
npm start
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Credits

**Built by [iXluda-Tech](https://github.com/iXluda-Tech)**

## Support

For support, email support@ixluda-tech.com or open an issue on GitHub.

---

<p align="center">
  Made with <a href="https://react.dev">React</a> and <a href="https://nodejs.org">Node.js</a> by <a href="https://github.com/iXluda-Tech">iXluda-Tech</a>
</p>
