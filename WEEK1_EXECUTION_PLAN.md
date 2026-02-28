# 📅 WEEK 1 EXECUTION PLAN - Venturemond Stash

## 🎯 **Week Goal**
Build a working AI-powered image ingestion pipeline where users can upload screenshots, extract text via OCR, and get structured data (summary, expiry, category) using AI.

---

## ⏱️ **Total Time Estimate: 20-24 hours**

### **Daily Breakdown:**
- ✅ **Day 1**: 4 hours (COMPLETED)
- **Day 2**: 3-4 hours
- **Day 3**: 2-3 hours
- **Day 4**: 3-4 hours
- **Day 5**: 2-3 hours
- **Day 6**: 2 hours
- **Day 7**: 3-4 hours

---

## 📋 **Day-by-Day Workflow**

---

## ✅ **DAY 1 - Project Setup & Architecture** (COMPLETED)

### **Status: 100% DONE** ✅

### **What Was Built:**
1. ✅ Backend: Node.js + Express + MongoDB
2. ✅ Frontend: React Native + Expo + Navigation
3. ✅ Database Schemas: Users, MemoryCards
4. ✅ 4 Screens: Login, Signup, Home, Upload
5. ✅ Git repo + dev branch
6. ✅ Venturemond branding applied

### **Time Taken:** 4 hours

### **Deliverable:** ✅ App runs, backend connected, DB working

---

## 📅 **DAY 2 - Image Upload & Storage**

### **Goal:** Upload screenshot → Store in AWS S3 → Save URL in DB

### **Time Estimate:** 3-4 hours

### **Workflow:**

#### **Step 1: AWS S3 Setup** (45 min)
1. Create AWS account (if needed)
2. Create S3 bucket: `venturemond-stash-images`
3. Configure bucket permissions (public read)
4. Create IAM user with S3 access
5. Get Access Key + Secret Key
6. Add to `backend/.env`:
   ```
   AWS_ACCESS_KEY_ID=your_key
   AWS_SECRET_ACCESS_KEY=your_secret
   AWS_S3_BUCKET=venturemond-stash-images
   AWS_REGION=us-east-1
   ```

#### **Step 2: Backend - Upload Endpoint** (60 min)
1. Install packages:
   ```bash
   cd backend
   npm install multer aws-sdk
   ```
2. Create `routes/upload.js`:
   - Accept image via `POST /upload`
   - Upload to S3 using `aws-sdk`
   - Return S3 URL
3. Create `MemoryCard` entry in DB with `imageUrl`
4. Test with Postman

#### **Step 3: Frontend - Image Picker** (45 min)
1. Install package:
   ```bash
   cd frontend
   npx expo install expo-image-picker
   ```
2. Update `UploadScreen.js`:
   - Add "Pick Image" button
   - Add "Take Photo" button
   - Request camera/gallery permissions
   - Display selected image preview

#### **Step 4: Frontend - Upload Logic** (45 min)
1. Create API call to `POST /upload`
2. Send image as FormData
3. Show loading spinner during upload
4. Show success/error message
5. Navigate to Home after success

#### **Step 5: Testing** (30 min)
1. Test image picker (gallery + camera)
2. Test upload to S3
3. Verify DB entry created
4. Check S3 bucket for uploaded image

### **Deliverable:**
✅ User uploads image → Stored in S3 → DB entry created

### **Git Commit:**
```bash
git add .
git commit -m "Day 2: Image upload & S3 storage"
git push origin dev
```

---

## 📅 **DAY 3 - OCR Integration (Sarvam Vision API)**

### **Goal:** Extract text from uploaded screenshot

### **Time Estimate:** 2-3 hours

### **Workflow:**

#### **Step 1: Sarvam API Setup** (30 min)
1. Sign up at Sarvam AI
2. Get API key
3. Add to `backend/.env`:
   ```
   SARVAM_API_KEY=your_sarvam_key
   ```
4. Test API with sample image (Postman/curl)

#### **Step 2: Backend - OCR Integration** (60 min)
1. Install package:
   ```bash
   npm install axios
   ```
2. Create `services/sarvamOCR.js`:
   - Function: `extractText(imageUrl)`
   - Call Sarvam Vision API
   - Return extracted text
3. Update `POST /upload` route:
   - After S3 upload → call `extractText()`
   - Save `extractedText` to MemoryCard
4. Add error handling

#### **Step 3: Testing & Logging** (30 min)
1. Upload test images:
   - Receipt
   - Coupon
   - Warranty card
2. Check backend logs for extracted text
3. Verify DB has `extractedText` field populated

### **Deliverable:**
✅ Upload receipt → See extracted text in backend logs

### **Git Commit:**
```bash
git add .
git commit -m "Day 3: OCR integration with Sarvam Vision API"
git push origin dev
```

---

## 📅 **DAY 4 - AI Meaning & Expiry Extraction (Sarvam AI)**

### **Goal:** Convert OCR text → Structured JSON (summary, expiry, category)

### **Time Estimate:** 3-4 hours

### **Workflow:**

#### **Step 1: Sarvam AI Setup** (30 min)
1. Test Sarvam AI API for structured extraction
2. Design prompt template:
   ```
   Extract from this text:
   - summary (brief description)
   - expiry_date (ISO format YYYY-MM-DD, null if none)
   - category (subscription/warranty/coupon/event/other)
   
   Return JSON only.
   
   Text: {extractedText}
   ```

#### **Step 2: Backend - AI Integration** (90 min)
1. Create `services/sarvamAI.js`:
   - Function: `extractStructuredData(text)`
   - Call Sarvam AI API with prompt
   - Parse JSON response
2. Add date validation:
   - Check if date is valid ISO format
   - Handle null/missing expiry
3. Update `POST /upload` route:
   - After OCR → call `extractStructuredData()`
   - Save `summary`, `category`, `expiryDate` to DB

#### **Step 3: Error Handling** (45 min)
1. Handle AI failures gracefully
2. Add retry logic (max 2 retries)
3. Set default values if AI fails:
   ```javascript
   {
     summary: extractedText.substring(0, 100),
     category: 'other',
     expiryDate: null
   }
   ```

#### **Step 4: Testing** (45 min)
1. Test with various images:
   - Netflix trial screenshot
   - Amazon order receipt
   - Event ticket
   - Random image (no expiry)
2. Verify JSON output format
3. Check DB entries

### **Deliverable:**
✅ Upload Netflix screenshot → Get JSON:
```json
{
  "summary": "Netflix free trial",
  "expiry_date": "2026-02-18",
  "category": "subscription"
}
```

### **Git Commit:**
```bash
git add .
git commit -m "Day 4: AI-powered structured data extraction"
git push origin dev
```

---

## 📅 **DAY 5 - Memory Card Display**

### **Goal:** Display processed cards in app feed

### **Time Estimate:** 2-3 hours

### **Workflow:**

#### **Step 1: Backend - Get Cards Endpoint** (30 min)
1. Create `GET /memory-cards` route
2. Return all cards for user (sorted by `createdAt DESC`)
3. Include all fields: image, summary, expiry, category

#### **Step 2: Frontend - Card Component** (60 min)
1. Create `components/MemoryCard.js`:
   - Display image (from S3 URL)
   - Show summary text
   - Show expiry badge (if exists)
   - Show category tag
2. Style with Venturemond branding

#### **Step 3: Frontend - Feed Screen** (45 min)
1. Update `HomeScreen.js`:
   - Fetch cards from API
   - Display in FlatList/ScrollView
   - Add pull-to-refresh
   - Show empty state if no cards

#### **Step 4: Styling** (30 min)
1. Card layout: Image on left, text on right
2. Expiry badge: Red if < 7 days, Yellow if < 30 days
3. Category tag: Color-coded
4. Add spacing, shadows, borders

### **Deliverable:**
✅ User uploads → Card appears in feed

### **Git Commit:**
```bash
git add .
git commit -m "Day 5: Memory card display in feed"
git push origin dev
```

---

## 📅 **DAY 6 - Feed Logic & Sorting**

### **Goal:** Show cards in logical order (expiring soon first)

### **Time Estimate:** 2 hours

### **Workflow:**

#### **Step 1: Backend - Smart Sorting** (45 min) ✅
1. Update `GET /memory-cards` query:
   ```javascript
   MemoryCard.find()
     .sort({ 
       expiryDate: 1,  // Ascending (soonest first)
       createdAt: -1   // Newest first if no expiry
     })
   ```
2. Add filter for expired cards (optional)

#### **Step 2: Frontend - Countdown Display** (45 min) ✅
1. Create helper function:
   ```javascript
   function getExpiryText(expiryDate) {
     const days = calculateDaysLeft(expiryDate);
     if (days < 0) return 'Expired';
     if (days === 0) return 'Expires today';
     if (days === 1) return 'Expires tomorrow';
     return `Expires in ${days} days`;
   }
   ```
2. Display countdown in card

#### **Step 3: Visual Priority** (30 min) ✅
1. Highlight expiring soon cards (red border)
2. Gray out expired cards
3. Add "Expiring Soon" section header

### **Deliverable:**
✅ Feed shows cards with expiring items at top

### **Git Commit:**
```bash
git add .
git commit -m "Day 6: Smart feed sorting and countdown"
git push origin dev
```

---

## 📅 **DAY 7 - Testing & Stability**

### **Goal:** System stability and edge case handling

### **Time Estimate:** 3-4 hours

### **Workflow:**

#### **Step 1: Comprehensive Testing** (90 min)
Test with various images:
1. ✅ Coupon screenshot
2. ✅ Warranty receipt
3. ✅ Event ticket
4. ✅ Random Instagram screenshot
5. ✅ Image with no expiry
6. ✅ Image with multiple dates
7. ✅ Blurry/low-quality image

#### **Step 2: Bug Fixes** (60 min)
Fix issues found:
1. AI hallucination (wrong dates)
2. Date parsing errors
3. Multi-date confusion
4. Null expiry crashes
5. Upload failures

#### **Step 3: Error Handling** (45 min)
1. Add try-catch blocks everywhere
2. User-friendly error messages
3. Loading indicators
4. Retry buttons
5. Offline handling

#### **Step 4: Final Polish** (45 min)
1. Test end-to-end flow 5 times
2. Fix any UI glitches
3. Optimize image sizes
4. Add success animations
5. Update documentation

### **Deliverable:**
✅ End-to-end working ingestion pipeline

### **Git Commit:**
```bash
git add .
git commit -m "Day 7: Testing, bug fixes, and stability"
git push origin dev
git checkout main
git merge dev
git push origin main
```

---

## 🎬 **End of Week 1 Demo**

### **You Should Be Able to Demo:**

1. ✅ **Signup** - Create account
2. ✅ **Upload receipt** - Pick from gallery or camera
3. ✅ **OCR extracts text** - Sarvam Vision API
4. ✅ **AI detects expiry** - Sarvam AI API
5. ✅ **Card created** - Saved in MongoDB
6. ✅ **Feed shows card** - Sorted by expiry

---

## 📊 **Week 1 Summary**

| Day | Feature | Time | Status |
|-----|---------|------|--------|
| 1 | Project Setup | 4h | ✅ DONE |
| 2 | Image Upload & S3 | 3-4h | ⏳ PENDING |
| 3 | OCR (Sarvam) | 2-3h | ⏳ PENDING |
| 4 | AI Extraction (Sarvam) | 3-4h | ⏳ PENDING |
| 5 | Card Display | 2-3h | ⏳ PENDING |
| 6 | Feed Logic | 2h | ⏳ PENDING |
| 7 | Testing & Stability | 3-4h | ⏳ PENDING |

**Total:** 20-24 hours

---

## 🔑 **Key Success Metrics**

- ✅ Upload success rate > 95%
- ✅ OCR accuracy > 90%
- ✅ AI expiry detection accuracy > 85%
- ✅ App doesn't crash
- ✅ Feed loads in < 2 seconds

---

## 🚀 **Ready for Day 2?**

**Next:** Image Upload & AWS S3 Storage (3-4 hours)

Let me know when you're ready to start! 🎯
