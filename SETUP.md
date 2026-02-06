# Nexio Solutions - Quick Setup Guide

## 🚀 Quick Start Instructions

### 1. Prerequisites
- Install Node.js (v16+): https://nodejs.org/
- Install PostgreSQL (v13+): https://www.postgresql.org/download/
- Create a Google Cloud Project: https://console.cloud.google.com/

### 2. Database Setup
```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE nexio_solutions;

# Connect to database
\c nexio_solutions

# Run the schema (from project root)
\i database/schema.sql

# Exit psql
\q
```

### 3. Google OAuth Setup
1. Go to https://console.cloud.google.com/
2. Create a new project or select existing
3. Navigate to "APIs & Services" > "Credentials"
4. Click "Create Credentials" > "OAuth 2.0 Client ID"
5. Configure consent screen if needed
6. Application type: Web application
7. Add authorized redirect URI: `http://localhost:5000/auth/google/callback`
8. Copy Client ID and Client Secret

### 4. Environment Configuration
```bash
# Navigate to server directory
cd server

# Copy environment template
cp .env.example .env

# Edit .env file with your credentials:
# - DATABASE_URL with your PostgreSQL connection string
# - GOOGLE_CLIENT_ID from Google Cloud Console
# - GOOGLE_CLIENT_SECRET from Google Cloud Console
# - SESSION_SECRET (generate a random string)
```

### 5. Install Dependencies
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 6. Run the Application
```bash
# Terminal 1: Start the backend (from server directory)
cd server
npm start
# Server runs on http://localhost:5000

# Terminal 2: Start the frontend (from client directory)
cd client
npm start
# Client runs on http://localhost:3000
```

### 7. Access the Application
- Open browser: http://localhost:3000
- Click "Sign in with Google" to authenticate
- Start exploring learning modules!

## 📁 Project Structure
```
nexio-solutions/
├── client/           # React frontend
├── server/           # Node.js backend
├── database/         # PostgreSQL schema
└── README.md         # Full documentation
```

## 🔧 Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running: `pg_isready`
- Check DATABASE_URL in .env file
- Ensure database exists: `psql -l`

### Google OAuth Issues
- Verify redirect URI matches exactly
- Check CLIENT_ID and CLIENT_SECRET in .env
- Ensure Google+ API is enabled

### Port Conflicts
- Change PORT in server/.env if 5000 is taken
- Update CLIENT_URL accordingly

## 🎯 Next Steps
1. Customize the learning content in database
2. Add more courses and categories
3. Implement additional features
4. Deploy to production

## 📞 Support
For issues or questions, contact: info@nexiosolutions.com
