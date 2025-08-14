# LMS MERN Application - Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 14.x or higher)
- **npm** (comes with Node.js)
- **MongoDB** (local installation or MongoDB Atlas account)
- **Git** (for cloning the repository)

## Installation Steps

### 1. Clone the Repository

```bash
git clone [your-repository-url]
cd lms-mern-app
```

### 2. Install Root Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 4. Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

### 5. Environment Configuration

#### Backend Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lms_db
JWT_SECRET=your_super_secret_jwt_key_here_make_it_very_long_and_secure
NODE_ENV=development
```

**For MongoDB Atlas (Cloud Database):**

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lms_db?retryWrites=true&w=majority
```

### 6. Database Setup

#### Option A: Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service:

   ```bash
   # Windows
   net start MongoDB

   # macOS (with Homebrew)
   brew services start mongodb-community

   # Linux
   sudo systemctl start mongod
   ```

#### Option B: MongoDB Atlas (Recommended)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address
5. Get connection string and update `.env` file

### 7. Start the Application

#### Development Mode (Recommended)

From the root directory, run both frontend and backend simultaneously:

```bash
npm run dev
```

This will start:

- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:3000`

#### Manual Start (Alternative)

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm start
```

### 8. Verify Installation

1. Open your browser and navigate to `http://localhost:3000`
2. You should see the LMS home page
3. Try registering a new account to test the connection

## Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:**

- Ensure MongoDB is running locally, or
- Check your MongoDB Atlas connection string
- Verify network connectivity

#### 2. Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**

- Kill the process using the port:

  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F

  # macOS/Linux
  lsof -ti:5000 | xargs kill -9
  ```

- Or change the port in `.env` file

#### 3. JWT Secret Error

```
Error: secretOrPrivateKey has a value of undefined
```

**Solution:**

- Ensure `JWT_SECRET` is set in your `.env` file
- Make sure the `.env` file is in the `backend` directory

#### 4. Module Not Found Errors

```
Error: Cannot find module 'express'
```

**Solution:**

- Run `npm install` in the appropriate directory
- Delete `node_modules` and `package-lock.json`, then reinstall:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

#### 5. CORS Errors

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**

- Ensure the backend server is running on port 5000
- Check that the proxy is set correctly in `frontend/package.json`

### Environment-Specific Setup

#### Windows Setup

```bash
# Install Node.js from nodejs.org
# Install MongoDB Community Edition
# Use Command Prompt or PowerShell
npm install -g nodemon
```

#### macOS Setup

```bash
# Install Node.js using Homebrew
brew install node

# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Install nodemon globally
npm install -g nodemon
```

#### Linux (Ubuntu) Setup

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Install nodemon globally
sudo npm install -g nodemon
```

## Production Deployment

### Environment Variables for Production

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_very_secure_production_jwt_secret
```

### Build Frontend for Production

```bash
cd frontend
npm run build
```

### Deployment Platforms

#### Heroku Deployment

1. Install Heroku CLI
2. Create Heroku app
3. Set environment variables
4. Deploy:
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

#### Netlify (Frontend) + Railway (Backend)

1. Build frontend: `npm run build`
2. Deploy `build` folder to Netlify
3. Deploy backend to Railway
4. Update API endpoints in frontend

## Development Tips

### Useful Commands

```bash
# Install all dependencies (root, backend, frontend)
npm run install-deps

# Start development servers
npm run dev

# Start only backend
npm run server

# Start only frontend
npm run client

# Backend development with auto-restart
cd backend && npm run dev

# Frontend development
cd frontend && npm start
```

### Database Management

```bash
# Connect to MongoDB shell
mongo

# Show databases
show dbs

# Use LMS database
use lms_db

# Show collections
show collections

# Find all users
db.users.find()

# Find all courses
db.courses.find()
```

### Code Structure

```
lms-mern-app/
├── backend/
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── .env            # Environment variables
│   └── server.js       # Main server file
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/      # Page components
│   │   ├── contexts/   # React contexts
│   │   └── App.js      # Main App component
│   └── public/         # Static files
├── docs/               # Documentation
└── package.json        # Root package.json
```

## Next Steps

After successful installation:

1. **Create Sample Data**: Register users and create courses
2. **Test Features**: Try all functionality (registration, course creation, enrollment)
3. **Customize**: Modify styling, add features, or integrate additional services
4. **Deploy**: Follow deployment guide for production setup

## Support

If you encounter issues:

1. Check this troubleshooting guide
2. Review error messages carefully
3. Ensure all dependencies are installed
4. Verify environment variables are set correctly
5. Check that all services (MongoDB, Node.js) are running

For additional help, refer to the official documentation:

- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://reactjs.org/docs/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Documentation](https://expressjs.com/)
