# Venturemond Stash

A mobile app for capturing and managing visual memories with AI-powered insights.

## Project Structure

```
venturemond-stash/
├── backend/          # Node.js + Express + MongoDB backend
├── frontend/         # React Native + Expo mobile app
└── README.md
```

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Environment**: dotenv for configuration

### Frontend
- **Framework**: React Native
- **Platform**: Expo
- **Navigation**: React Navigation
- **UI**: React Native components

## Branding

- **Primary Color**: `#16a37e` (Venturemond Green)
- **Logo**: `frontend/assets/logo.png`
- **Theme**: Light mode with brand accent colors

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn
- Expo CLI (optional, will be installed via npx)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env` and update with your MongoDB URI
   - Default MongoDB URI: `mongodb://localhost:27017/venturemond-stash`

4. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the Expo development server:
```bash
npx expo start
```

4. Run on your device:
   - Scan the QR code with Expo Go app (iOS/Android)
   - Press `a` for Android emulator
   - Press `i` for iOS simulator (macOS only)
   - Press `w` for web browser

## Day 1 Status ✅

### Backend
- ✅ Express server with middleware (CORS, JSON parsing)
- ✅ MongoDB connection with Mongoose
- ✅ User schema (email, password, createdAt)
- ✅ MemoryCard schema (imageUrl, extractedText, summary, category, expiryDate, createdAt)
- ✅ Health check endpoint (`/health`)
- ✅ Environment configuration (.env)
- ✅ Basic logging

### Frontend
- ✅ React Native + Expo setup
- ✅ Navigation (Auth stack + Main stack)
- ✅ Login screen (basic UI, no logic)
- ✅ Signup screen (basic UI, no logic)
- ✅ Home screen (empty placeholder)
- ✅ Upload screen (empty placeholder)

## API Endpoints

### Health Check
```
GET /health
```
Returns server status and timestamp.

## Database Schemas

### User
```javascript
{
  email: String (required, unique),
  password: String (required),
  createdAt: Date (default: now)
}
```

### MemoryCard
```javascript
{
  imageUrl: String (required),
  extractedText: String,
  summary: String,
  category: String (default: 'General'),
  expiryDate: Date,
  createdAt: Date (default: now)
}
```

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/venturemond-stash
SARVAM_API_KEY=your_sarvam_api_key_here
AWS_S3_BUCKET=your_s3_bucket_name_here
```

### Frontend (.env)
```
BACKEND_API_URL=http://localhost:5000
```

## Development Workflow

1. **Start MongoDB** (if running locally):
```bash
mongod
```

2. **Start Backend**:
```bash
cd backend
npm run dev
```

3. **Start Frontend**:
```bash
cd frontend
npx expo start
```

## Next Steps (Day 2+)

- [ ] Implement authentication (login/signup logic)
- [ ] Add image picker functionality
- [ ] Integrate S3 for image storage
- [ ] Add Sarvam Vision API for OCR
- [ ] Implement memory card feed
- [ ] Add AI-powered summaries
- [ ] Implement category management
- [ ] Add expiry date notifications

## Notes

- This is a **Day 1 foundation** - no advanced features yet
- Backend and frontend are separate projects
- No image upload, OCR, or AI features in Day 1
- Navigation structure is ready for future features

## License

Private project - All rights reserved
