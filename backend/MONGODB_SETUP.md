# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Recommended for Day 1)

MongoDB Atlas is a free cloud-hosted MongoDB service. This is the easiest way to get started.

### Steps:

1. **Create a MongoDB Atlas Account**
   - Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
   - Sign up for a free account

2. **Create a Free Cluster**
   - Click "Build a Database"
   - Select "FREE" tier (M0)
   - Choose a cloud provider and region (closest to you)
   - Click "Create Cluster"

3. **Create a Database User**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Set username and password (save these!)
   - Set privileges to "Read and write to any database"
   - Click "Add User"

4. **Whitelist Your IP Address**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Your Connection String**
   - Go to "Database" in the left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It will look like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

6. **Update Your .env File**
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/venturemond-stash?retryWrites=true&w=majority
   ```
   - Replace `<username>` with your database username
   - Replace `<password>` with your database password
   - Add `/venturemond-stash` before the `?` to specify the database name

## Option 2: Local MongoDB

If you prefer to run MongoDB locally:

### Windows:

1. **Download MongoDB**
   - Go to [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
   - Download MongoDB Community Server for Windows
   - Run the installer

2. **Start MongoDB**
   ```powershell
   # Start MongoDB service
   net start MongoDB
   ```

3. **Verify MongoDB is Running**
   ```powershell
   # Connect to MongoDB shell
   mongosh
   ```

4. **Use Default Connection String**
   ```
   MONGODB_URI=mongodb://localhost:27017/venturemond-stash
   ```

### macOS:

1. **Install MongoDB using Homebrew**
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   ```

2. **Start MongoDB**
   ```bash
   brew services start mongodb-community
   ```

3. **Use Default Connection String**
   ```
   MONGODB_URI=mongodb://localhost:27017/venturemond-stash
   ```

### Linux:

1. **Install MongoDB**
   ```bash
   # Ubuntu/Debian
   sudo apt-get install mongodb

   # Or follow official guide for your distribution
   ```

2. **Start MongoDB**
   ```bash
   sudo systemctl start mongod
   sudo systemctl enable mongod
   ```

3. **Use Default Connection String**
   ```
   MONGODB_URI=mongodb://localhost:27017/venturemond-stash
   ```

## Testing Your Connection

After setting up MongoDB, test your backend:

```bash
cd backend
npm run dev
```

You should see:
```
==================================================
🚀 Server started successfully
📡 Server running on port 5000
🌐 API URL: http://localhost:5000
💚 Health check: http://localhost:5000/health
==================================================
Attempting to connect to MongoDB...
MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
Database Name: venturemond-stash
```

## Troubleshooting

### "Error connecting to MongoDB: connect ECONNREFUSED"
- **Local MongoDB**: Make sure MongoDB service is running
- **Atlas**: Check your connection string, username, and password

### "MongoServerError: bad auth"
- Check your username and password in the connection string
- Make sure the database user has correct permissions

### "MongooseServerSelectionError"
- **Atlas**: Make sure your IP address is whitelisted
- Check your internet connection
- Verify the connection string format

### "ENOTFOUND" or DNS errors
- Check the connection string format
- Make sure you have internet connection (for Atlas)
- Try using a different network

## Next Steps

Once MongoDB is connected successfully:
1. The database `venturemond-stash` will be created automatically
2. Collections `users` and `memorycards` will be created when you first save data
3. You're ready to proceed with Day 2 development!
