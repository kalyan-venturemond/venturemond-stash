# Day 2 Testing Guide

## ✅ What We Built

### Backend (Mock Mode)
- ✅ Upload endpoint: `POST /api/upload`
- ✅ Multer file handling
- ✅ S3 config with mock mode (returns mock URLs)
- ✅ MongoDB integration

### Frontend
- ✅ Image picker from gallery
- ✅ Camera capture
- ✅ Image preview
- ✅ Upload to backend
- ✅ Loading states
- ✅ Error handling

---

## 🧪 Testing Steps

### 1. Test Backend (Mock Mode)

**Check if server is running:**
```bash
# Should see: Server running on port 5000
```

**Test health endpoint:**
```
http://localhost:5000/health
```

**Expected:** `{"status": "OK", ...}`

---

### 2. Test Frontend Upload Flow

**Step 1: Navigate to Upload Screen**
- Open app
- Click "Upload" button on Home screen

**Step 2: Pick Image from Gallery**
- Click "Pick from Gallery"
- Grant permission if asked
- Select any image
- ✅ Image preview should appear

**Step 3: Upload Image**
- Click "Upload Image" button
- ✅ Should see "Uploading..." with spinner
- ✅ Should see success alert
- ✅ Should navigate back to Home

**Step 4: Check Backend Logs**
Look for:
```
📸 Received image upload: { filename: '...', size: ..., mimetype: 'image/...' }
⚠️  MOCK MODE: S3 credentials not configured
📁 Would upload: ... (... bytes)
✅ Memory card created: ...
```

**Step 5: Check MongoDB**
- Open MongoDB Compass or Atlas
- Check `memorycards` collection
- Should see new entry with:
  - `imageUrl`: Mock S3 URL
  - `createdAt`: Current timestamp

---

### 3. Test Camera Capture

**Step 1: Take Photo**
- Click "Take Photo"
- Grant camera permission
- Take a photo
- ✅ Photo preview should appear

**Step 2: Upload**
- Click "Upload Image"
- ✅ Should upload successfully

---

## 🔄 When DevOps Provides AWS Credentials

### Update .env

Replace in `backend/.env`:
```bash
# Remove comments and add real credentials
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=venturemond-stash-images
AWS_REGION=us-east-1
```

### Restart Backend

```bash
# Stop server (Ctrl+C)
npm run dev
```

### Test Real S3 Upload

1. Upload an image from frontend
2. Check backend logs - should NOT see "MOCK MODE"
3. Check S3 bucket - image should be there
4. Check MongoDB - `imageUrl` should be real S3 URL

---

## ✅ Success Criteria

- [ ] Can pick image from gallery
- [ ] Can take photo with camera
- [ ] Image preview displays correctly
- [ ] Upload shows loading state
- [ ] Success alert appears
- [ ] Backend logs show upload
- [ ] MongoDB has entry
- [ ] (After AWS) Image appears in S3 bucket

---

## 🐛 Common Issues

### Issue: "Permission denied"
**Fix:** Grant camera/gallery permissions in phone settings

### Issue: "Network request failed"
**Fix:** 
- Check backend is running on port 5000
- Update `BACKEND_API_URL` in `.env` if needed
- For physical device, use computer's IP instead of localhost

### Issue: "Upload failed"
**Fix:** Check backend logs for error details

---

## 📝 Next Steps (Day 3)

Once upload is working:
- ✅ Day 2 complete
- 🔜 Day 3: Add OCR (Sarvam Vision API)
