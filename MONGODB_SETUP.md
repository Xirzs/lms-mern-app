# MongoDB Setup Guide for LMS Application

## Quick Setup Options

### Option 1: MongoDB Atlas (Cloud - Recommended)

1. **Create Account**

   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Sign up for free account

2. **Create Cluster**

   - Click "Create a New Cluster"
   - Choose "Shared" (free tier)
   - Select your preferred region
   - Click "Create Cluster"

3. **Create Database User**

   - Go to "Database Access" in left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `lmsuser`
   - Password: `lmspassword123` (or generate secure password)
   - Database User Privileges: "Read and write to any database"
   - Click "Add User"

4. **Whitelist IP Address**

   - Go to "Network Access" in left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Connection String**

   - Go to "Clusters" and click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your actual password

6. **Update .env File**
   ```env
   MONGODB_URI=mongodb+srv://lmsuser:lmspassword123@cluster0.xxxxx.mongodb.net/lms_db?retryWrites=true&w=majority
   ```

### Option 2: Local MongoDB Installation

#### Windows:

1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run the installer
3. Start MongoDB service:
   ```cmd
   net start MongoDB
   ```
4. Use connection string:
   ```env
   MONGODB_URI=mongodb://localhost:27017/lms_db
   ```

#### macOS:

```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Connection string
MONGODB_URI=mongodb://localhost:27017/lms_db
```

#### Linux (Ubuntu):

```bash
# Import public key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Create list file
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Update and install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Connection string
MONGODB_URI=mongodb://localhost:27017/lms_db
```

## Environment Configuration

Create `backend/.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_super_secret_jwt_key_make_it_very_long_and_secure_for_production
NODE_ENV=development
```

## Sample Data Creation

After starting the application, you can create sample data:

### 1. Register Users

- **Admin**: admin@lms.com / password123
- **Instructor**: instructor@lms.com / password123
- **Student**: student@lms.com / password123

### 2. Create Sample Courses (as Instructor)

- **Course 1**: "Introduction to React.js"
- **Course 2**: "Node.js Backend Development"
- **Course 3**: "MongoDB Database Design"

### 3. Test Enrollment (as Student)

- Browse courses
- Enroll in courses
- Track progress

## Database Collections

The application will automatically create these collections:

- **users**: User accounts and profiles
- **courses**: Course information and lessons
- **enrollments**: Student enrollment and progress data

## Verification Steps

1. **Check Connection**

   ```bash
   cd backend
   npm run dev
   ```

   Look for: "MongoDB connected successfully"

2. **Test API**

   - Open browser: http://localhost:5000
   - Should see: "LMS API is running!"

3. **Test Frontend**
   ```bash
   cd frontend
   npm start
   ```
   - Open browser: http://localhost:3000
   - Should see LMS home page

## Troubleshooting

### Connection Issues

```
MongoNetworkError: failed to connect to server
```

**Solutions:**

- Check if MongoDB service is running
- Verify connection string format
- Check network access (for Atlas)
- Ensure correct username/password

### Authentication Errors

```
MongoServerError: bad auth
```

**Solutions:**

- Verify username and password in connection string
- Check database user permissions
- Ensure user exists in MongoDB Atlas

### Network Timeout

```
MongoNetworkTimeoutError
```

**Solutions:**

- Check internet connection
- Verify IP whitelist in MongoDB Atlas
- Try different network/VPN

## Quick Start Commands

```bash
# Install dependencies
npm install
cd backend && npm install
cd ../frontend && npm install

# Start development servers
npm run dev

# Or start separately:
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm start
```

## Production Considerations

For production deployment:

1. **Secure Connection String**

   - Use environment variables
   - Never commit credentials to git

2. **Database Security**

   - Restrict IP access
   - Use strong passwords
   - Enable authentication

3. **Performance**
   - Create appropriate indexes
   - Monitor query performance
   - Set up connection pooling

## Support Resources

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [MongoDB Community Server](https://docs.mongodb.com/manual/)
- [Mongoose ODM](https://mongoosejs.com/docs/)

Choose the setup option that works best for your environment. MongoDB Atlas is recommended for quick setup and deployment.
