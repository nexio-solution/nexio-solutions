# Nexio Solutions

A modern web application for finance and IT solutions, featuring educational content and user authentication.

## Features

- **Home**: Landing page with company overview
- **Services**: Dropdown menu with Learning section
  - Fundamentals
  - Technicals
  - Financial Planning
  - Investment Products
- **About**: Company information
- **Contact**: Contact form and details
- **Google Authentication**: Secure sign-in with Google OAuth
- **PostgreSQL Database**: User data and content management

## Tech Stack

- **Frontend**: React.js with modern CSS
- **Backend**: Node.js with Express
- **Database**: PostgreSQL
- **Authentication**: Google OAuth 2.0
- **Version Control**: Git

## Project Structure

```
nexio-solutions/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── App.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
├── database/              # Database schemas
│   └── schema.sql
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v13 or higher)
- Google Cloud Console account (for OAuth credentials)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nexio-solutions
   ```

2. **Set up PostgreSQL Database**
   ```bash
   psql -U postgres
   CREATE DATABASE nexio_solutions;
   \c nexio_solutions
   \i database/schema.sql
   ```

3. **Configure Environment Variables**
   
   Create `.env` file in the server directory:
   ```
   PORT=5000
   DATABASE_URL=postgresql://username:password@localhost:5432/nexio_solutions
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   SESSION_SECRET=your_session_secret
   CLIENT_URL=http://localhost:3000
   ```

4. **Install Dependencies**
   ```bash
   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

5. **Get Google OAuth Credentials**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URI: `http://localhost:5000/auth/google/callback`
   - Copy Client ID and Client Secret to `.env`

### Running the Application

1. **Start PostgreSQL** (if not running)

2. **Start the backend server**
   ```bash
   cd server
   npm start
   ```

3. **Start the frontend development server**
   ```bash
   cd client
   npm start
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Database Schema

See `database/schema.sql` for complete schema definition.

**Main Tables:**
- `users`: User authentication and profile data
- `learning_content`: Educational content for learning modules
- `user_progress`: Track user progress through learning modules

## API Endpoints

### Authentication
- `GET /auth/google` - Initiate Google OAuth
- `GET /auth/google/callback` - OAuth callback
- `GET /auth/logout` - Logout user
- `GET /auth/user` - Get current user

### Learning Content
- `GET /api/learning/:category` - Get learning content by category
- `POST /api/progress` - Update user progress

## Git Workflow

```bash
# Initialize repository
git init
git add .
git commit -m "Initial commit: Nexio Solutions website"

# Create and switch to development branch
git checkout -b development

# Feature branches
git checkout -b feature/authentication
git checkout -b feature/learning-modules
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is private and proprietary to Nexio Solutions.

## Contact

For questions or support, please contact us through the website contact form.
