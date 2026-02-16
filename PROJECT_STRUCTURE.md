# Venturemond Stash - Project Structure

```
venturemond-stash/
│
├── 📄 .gitignore                          # Git ignore rules
├── 📄 README.md                           # Main project documentation
├── 📄 QUICKSTART.md                       # Quick start guide
├── 📄 DAY1_CHECKLIST.md                   # Day 1 completion checklist
├── 📄 Updated-Venturemond Stash.pdf       # Project requirements document
│
├── 📁 backend/                            # Node.js + Express backend
│   │
│   ├── 📄 .env                            # Environment variables (not in git)
│   ├── 📄 .gitignore                      # Backend-specific git ignore
│   ├── 📄 MONGODB_SETUP.md                # MongoDB setup instructions
│   ├── 📄 package.json                    # Backend dependencies
│   ├── 📄 package-lock.json               # Locked dependency versions
│   ├── 📄 server.js                       # Main Express server
│   │
│   ├── 📁 config/                         # Configuration files
│   │   └── 📄 db.js                       # MongoDB connection setup
│   │
│   ├── 📁 models/                         # Mongoose schemas
│   │   ├── 📄 User.js                     # User schema
│   │   └── 📄 MemoryCard.js               # Memory card schema
│   │
│   └── 📁 node_modules/                   # Backend dependencies (not in git)
│
└── 📁 frontend/                           # React Native + Expo app
    │
    ├── 📄 .env                            # Frontend environment variables
    ├── 📄 .gitignore                      # Frontend-specific git ignore
    ├── 📄 App.js                          # Main app component with navigation
    ├── 📄 app.json                        # Expo configuration
    ├── 📄 index.js                        # App entry point
    ├── 📄 package.json                    # Frontend dependencies
    ├── 📄 package-lock.json               # Locked dependency versions
    │
    ├── 📁 screens/                        # App screens
    │   ├── 📄 LoginScreen.js              # Login screen (Auth stack)
    │   ├── 📄 SignupScreen.js             # Signup screen (Auth stack)
    │   ├── 📄 HomeScreen.js               # Home feed screen (Main stack)
    │   └── 📄 UploadScreen.js             # Upload screen (Main stack)
    │
    ├── 📁 assets/                         # Images, fonts, etc.
    │   ├── 📄 adaptive-icon.png
    │   ├── 📄 favicon.png
    │   ├── 📄 icon.png
    │   └── 📄 splash.png
    │
    └── 📁 node_modules/                   # Frontend dependencies (not in git)
```

## Key Files Explained

### Root Level
- **README.md**: Complete project documentation with tech stack, setup, and API details
- **QUICKSTART.md**: Step-by-step guide to get started in 10 minutes
- **DAY1_CHECKLIST.md**: Comprehensive checklist of Day 1 completion status
- **.gitignore**: Excludes node_modules, .env, and build files from git

### Backend (`/backend`)

#### Configuration
- **server.js**: Express server with middleware, routes, and error handling
- **.env**: Environment variables (PORT, MONGODB_URI, API keys)
- **config/db.js**: MongoDB connection with error handling and logging

#### Database Models
- **models/User.js**: User schema (email, password, createdAt)
- **models/MemoryCard.js**: Memory card schema (imageUrl, text, summary, category, expiry)

#### Documentation
- **MONGODB_SETUP.md**: Detailed MongoDB Atlas and local setup guide

#### Dependencies (package.json)
- `express`: Web framework
- `mongoose`: MongoDB ODM
- `dotenv`: Environment configuration
- `cors`: Cross-origin resource sharing
- `nodemon`: Development auto-reload (dev dependency)

### Frontend (`/frontend`)

#### Main App
- **App.js**: Navigation setup with Auth stack and Main stack
- **index.js**: Expo entry point
- **app.json**: Expo configuration (name, version, icons, splash)
- **.env**: Backend API URL configuration

#### Screens
- **LoginScreen.js**: Login form with email/password inputs
- **SignupScreen.js**: Signup form with email/password/confirm inputs
- **HomeScreen.js**: Empty home feed placeholder
- **UploadScreen.js**: Empty upload placeholder

#### Assets
- Default Expo icons and splash screen
- Can be customized in Day 2+

#### Dependencies (package.json)
- `expo`: Expo SDK
- `react`: React library
- `react-native`: React Native framework
- `@react-navigation/native`: Navigation library
- `@react-navigation/native-stack`: Stack navigator
- `react-native-screens`: Native screen components
- `react-native-safe-area-context`: Safe area handling

## File Counts

### Backend
- **Total files**: 9 (excluding node_modules)
- **Source files**: 4 (.js files)
- **Config files**: 3 (.env, .gitignore, package.json)
- **Documentation**: 2 (.md files)

### Frontend
- **Total files**: 11 (excluding node_modules and assets)
- **Source files**: 5 (.js files)
- **Screen files**: 4 (Login, Signup, Home, Upload)
- **Config files**: 4 (.env, .gitignore, package.json, app.json)

### Root
- **Documentation**: 3 (.md files)
- **Config**: 1 (.gitignore)

## Lines of Code (Approximate)

### Backend
- `server.js`: ~70 lines
- `config/db.js`: ~15 lines
- `models/User.js`: ~20 lines
- `models/MemoryCard.js`: ~30 lines
- **Total**: ~135 lines

### Frontend
- `App.js`: ~65 lines
- `LoginScreen.js`: ~75 lines
- `SignupScreen.js`: ~85 lines
- `HomeScreen.js`: ~30 lines
- `UploadScreen.js`: ~30 lines
- **Total**: ~285 lines

### Documentation
- `README.md`: ~200 lines
- `QUICKSTART.md`: ~250 lines
- `DAY1_CHECKLIST.md`: ~350 lines
- `MONGODB_SETUP.md`: ~200 lines
- **Total**: ~1000 lines

## Git Status

### Tracked Files
All source files, configuration files (except .env), and documentation

### Ignored Files
- `node_modules/` (both frontend and backend)
- `.env` files (both frontend and backend)
- Build outputs
- OS-specific files (.DS_Store, Thumbs.db)
- IDE files (.vscode/, .idea/)
- Log files (*.log)

## Next Steps

### Day 2 Structure (Planned)
```
backend/
├── routes/              # API route handlers
│   ├── auth.js          # Authentication routes
│   ├── cards.js         # Memory card routes
│   └── upload.js        # Image upload routes
├── middleware/          # Custom middleware
│   ├── auth.js          # JWT authentication
│   └── upload.js        # File upload handling
├── controllers/         # Business logic
│   ├── authController.js
│   └── cardController.js
└── utils/               # Utility functions
    ├── s3.js            # S3 upload helpers
    └── ocr.js           # Sarvam Vision integration

frontend/
├── components/          # Reusable components
│   ├── MemoryCard.js    # Card component
│   ├── ImagePicker.js   # Image picker component
│   └── FeedList.js      # Feed list component
├── services/            # API services
│   ├── api.js           # API client
│   ├── auth.js          # Auth service
│   └── cards.js         # Card service
├── context/             # React Context
│   └── AuthContext.js   # Authentication context
└── utils/               # Utility functions
    └── storage.js       # AsyncStorage helpers
```

## Architecture Notes

### Backend Architecture
- **Pattern**: MVC-like (Models, Routes, Controllers planned for Day 2)
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (to be implemented in Day 2)
- **File Storage**: AWS S3 (to be implemented in Day 2)

### Frontend Architecture
- **Pattern**: Component-based with React Navigation
- **State Management**: React hooks (Context API planned for Day 2)
- **Navigation**: Stack-based with Auth and Main stacks
- **Styling**: StyleSheet (React Native built-in)

### Communication
- **Protocol**: REST API over HTTP
- **Data Format**: JSON
- **Authentication**: JWT tokens (Day 2+)

## Development Workflow

1. **Backend Development**
   ```bash
   cd backend
   npm run dev  # Auto-reload on file changes
   ```

2. **Frontend Development**
   ```bash
   cd frontend
   npx expo start  # Start Expo dev server
   ```

3. **Testing**
   - Backend: Test endpoints with browser or Postman
   - Frontend: Test on Expo Go app or web browser

4. **Git Workflow**
   ```bash
   git add .
   git commit -m "Day 1: Initial setup"
   git push
   ```

---

**Structure Status**: ✅ Complete for Day 1
**Ready for Day 2**: ✅ Yes
**Clean Architecture**: ✅ Yes
