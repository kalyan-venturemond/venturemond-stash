# Testing Guide - Venturemond Stash

## ✅ Backend Testing (COMPLETE)

### Current Status
- ✅ Backend server running on `http://localhost:5000`
- ✅ MongoDB Atlas connected successfully
- ✅ Database: `venturemond-stash`
- ✅ Health check endpoint working

### Test Results

#### 1. Health Check Endpoint
```bash
curl http://localhost:5000/health -UseBasicParsing
```

**Response:**
```json
{
  "status": "OK",
  "message": "Venturemond Stash API is running",
  "timestamp": "2026-02-14T13:11:36.185Z"
}
```
✅ **Status: 200 OK**

#### 2. Root Endpoint
```bash
curl http://localhost:5000 -UseBasicParsing
```

**Response:**
```json
{
  "message": "Welcome to Venturemond Stash API",
  "version": "1.0.0",
  "endpoints": {
    "health": "/health"
  }
}
```
✅ **Status: 200 OK**

#### 3. MongoDB Connection
```
MongoDB Connected: ac-6no1wtm-shard-00-00.vsuc4i5.mongodb.net
Database Name: venturemond-stash
```
✅ **Connected Successfully**

### Server Logs
```
==================================================
🚀 Server started successfully
📡 Server running on port 5000
🌐 API URL: http://localhost:5000
💚 Health check: http://localhost:5000/health
==================================================
MongoDB Connected: ac-6no1wtm-shard-00-00.vsuc4i5.mongodb.net
Database Name: venturemond-stash
2026-02-14T13:11:36.183Z - GET /health
2026-02-14T13:11:46.346Z - GET /
```

---

## 🧪 How to Test Backend Locally

### Option 1: Using PowerShell (curl)
```powershell
# Test health endpoint
curl http://localhost:5000/health -UseBasicParsing

# Test root endpoint
curl http://localhost:5000 -UseBasicParsing

# Test 404 handler
curl http://localhost:5000/nonexistent -UseBasicParsing
```

### Option 2: Using Browser
Simply open these URLs in your browser:
- http://localhost:5000
- http://localhost:5000/health

### Option 3: Using Postman
1. Download Postman (if not installed)
2. Create a new GET request
3. Enter URL: `http://localhost:5000/health`
4. Click Send

---

## 📱 Frontend Testing (Next Step)

### To Test Frontend:

1. **Open a NEW terminal** (keep backend running)
2. Navigate to frontend:
   ```bash
   cd frontend
   ```
3. Start Expo:
   ```bash
   npx expo start
   ```
4. Test on your phone:
   - Open Expo Go app
   - Scan the QR code
   - App should load

### Expected Frontend Behavior:
- ✅ Login screen appears
- ✅ Can navigate to Signup screen
- ✅ Can type in email/password fields
- ✅ Buttons are visible (no functionality yet)

---

## 🔍 MongoDB Atlas Verification

### Check Your Database:
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Click on "Database" in the left sidebar
3. Click "Browse Collections" on your cluster
4. You should see database: `venturemond-stash`
5. Collections will be created when you first save data (Day 2+)

### Current Collections:
- `users` - Will be created when first user is registered
- `memorycards` - Will be created when first card is saved

---

## 🐛 Troubleshooting

### Backend Issues

**Server won't start:**
- Check if port 5000 is already in use
- Solution: Change `PORT=5001` in `backend/.env`

**MongoDB connection failed:**
- Check your internet connection
- Verify the connection string in `.env`
- Make sure IP is whitelisted in MongoDB Atlas

**"querySrv ECONNREFUSED" error:**
- This is fixed! We're using direct shard addresses
- If it happens again, check `backend/.env` has the correct format

### Frontend Issues

**Expo won't start:**
- Make sure you're in the `frontend` directory
- Run `npm install` if needed

**QR code not working:**
- Ensure phone and computer are on same WiFi
- Try pressing `w` to run in browser instead

---

## ✅ Day 1 Testing Checklist

### Backend
- [x] Server starts without errors
- [x] MongoDB connects successfully
- [x] `/health` endpoint returns 200 OK
- [x] `/` endpoint returns welcome message
- [x] Request logging works
- [x] Environment variables load correctly

### Frontend (To Do)
- [ ] Expo starts successfully
- [ ] App loads on phone/browser
- [ ] Login screen displays
- [ ] Signup screen displays
- [ ] Navigation works between screens
- [ ] No crashes or errors

### Database
- [x] MongoDB Atlas connection working
- [x] Database `venturemond-stash` accessible
- [ ] Collections will be created in Day 2

---

## 📊 Test Summary

| Component | Status | Notes |
|-----------|--------|-------|
| Backend Server | ✅ Running | Port 5000 |
| MongoDB Connection | ✅ Connected | Atlas cluster |
| Health Endpoint | ✅ Working | Returns 200 OK |
| Root Endpoint | ✅ Working | Returns API info |
| Request Logging | ✅ Working | Logs all requests |
| Error Handling | ✅ Working | 404 handler active |
| Frontend | ⏳ Pending | Ready to test |

---

## 🎯 Next Steps

1. **Test Frontend** (see instructions above)
2. **Verify both backend and frontend run together**
3. **Day 1 Complete!** 🎉

---

## 💡 Useful Commands

### Backend
```bash
# Start backend (development mode)
cd backend
npm run dev

# Start backend (production mode)
npm start

# Stop server
Ctrl + C
```

### Frontend
```bash
# Start Expo dev server
cd frontend
npx expo start

# Clear cache and restart
npx expo start -c

# Stop Expo
Ctrl + C
```

### Testing
```bash
# Test health endpoint
curl http://localhost:5000/health -UseBasicParsing

# Test with verbose output
curl http://localhost:5000/health -UseBasicParsing -Verbose
```

---

**Testing Status**: ✅ Backend Complete | ⏳ Frontend Pending
**Ready for Production**: ❌ No (Day 1 is development only)
**Ready for Day 2**: ✅ Yes!
