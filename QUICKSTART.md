# Venturemond Stash - Quick Start Guide (Day 1)

This guide will help you get the Venturemond Stash app running locally in under 10 minutes.

## ✅ Prerequisites Checklist

Before starting, make sure you have:
- [ ] Node.js installed (v16 or higher) - [Download](https://nodejs.org/)
- [ ] npm (comes with Node.js)
- [ ] A code editor (VS Code recommended)
- [ ] A smartphone with Expo Go app installed (for testing mobile app)
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

## 🚀 Quick Start (5 Steps)

### Step 1: Setup MongoDB (Choose One Option)

**Option A: MongoDB Atlas (Recommended - 5 minutes)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a free account and cluster
3. Get your connection string
4. See `backend/MONGODB_SETUP.md` for detailed instructions

**Option B: Local MongoDB**
- Windows: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
- macOS: `brew install mongodb-community`
- Linux: `sudo apt-get install mongodb`

### Step 2: Configure Backend

```bash
cd backend
```

1. Open `.env` file
2. Update `MONGODB_URI` with your connection string:
   ```
   # For Atlas:
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/venturemond-stash?retryWrites=true&w=majority
   
   # For Local:
   MONGODB_URI=mongodb://localhost:27017/venturemond-stash
   ```

### Step 3: Install Backend Dependencies

```bash
npm install
```

### Step 4: Start Backend Server

```bash
npm run dev
```

You should see:
```
🚀 Server started successfully
📡 Server running on port 5000
MongoDB Connected: ...
```

**Keep this terminal open!**

### Step 5: Start Frontend App

Open a **NEW terminal** window:

```bash
cd frontend
npm install
npx expo start
```

You should see a QR code in the terminal.

### Step 6: Run on Your Phone

1. Open **Expo Go** app on your phone
2. Scan the QR code from the terminal
3. The app will load on your phone!

**Alternative: Run in Browser**
- Press `w` in the terminal to open in web browser

## 🎉 Success!

You should now see:
- ✅ Backend running on `http://localhost:5000`
- ✅ Frontend app running on your phone or browser
- ✅ Login/Signup screens visible in the app

## 📱 What You Can Do (Day 1)

### In the App:
1. Navigate between Login and Signup screens
2. See the basic UI structure
3. View Home and Upload placeholder screens

### Test Backend:
Open browser and visit:
- `http://localhost:5000` - Welcome message
- `http://localhost:5000/health` - Health check

## 🐛 Troubleshooting

### Backend won't start
**Error: "connect ECONNREFUSED"**
- MongoDB is not running or connection string is wrong
- Check `backend/MONGODB_SETUP.md`

**Error: "Port 5000 already in use"**
- Change `PORT=5000` to `PORT=5001` in `backend/.env`

### Frontend won't start
**Error: "Cannot find module"**
- Run `npm install` in the frontend directory

**QR code not working**
- Make sure your phone and computer are on the same WiFi network
- Try pressing `w` to run in browser instead

### App crashes on phone
- Make sure you're using the latest Expo Go app
- Try clearing Expo Go cache in the app settings

## 📂 Project Structure

```
venturemond-stash/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── MemoryCard.js      # Memory card schema
│   ├── .env                   # Environment variables
│   ├── server.js              # Express server
│   └── package.json
│
├── frontend/
│   ├── screens/
│   │   ├── LoginScreen.js     # Login UI
│   │   ├── SignupScreen.js    # Signup UI
│   │   ├── HomeScreen.js      # Home feed (empty)
│   │   └── UploadScreen.js    # Upload (empty)
│   ├── App.js                 # Navigation setup
│   └── package.json
│
└── README.md
```

## 🎯 Day 1 Goals - Completed! ✅

- [x] Backend server running
- [x] MongoDB connected
- [x] Database schemas created
- [x] Frontend app running
- [x] Navigation working
- [x] Basic screens created
- [x] Clean foundation for Day 2

## 📝 Next Steps (Day 2+)

1. Implement authentication logic
2. Add image picker
3. Integrate S3 for image storage
4. Add Sarvam Vision API for OCR
5. Build memory card feed
6. Add AI summaries

## 💡 Tips

- **Keep both terminals open** (backend and frontend)
- **Use `npm run dev`** for backend (auto-reload on changes)
- **Shake your phone** in Expo Go to access developer menu
- **Press `r`** in Expo terminal to reload the app
- **Check logs** in both terminals for errors

## 🆘 Need Help?

1. Check `backend/MONGODB_SETUP.md` for MongoDB issues
2. Check `README.md` for detailed documentation
3. Make sure all dependencies are installed
4. Verify Node.js version: `node --version` (should be v16+)

## 🎊 You're All Set!

The Day 1 foundation is complete. You now have:
- A working backend API
- A connected MongoDB database
- A mobile app with navigation
- A solid foundation to build upon

Happy coding! 🚀
