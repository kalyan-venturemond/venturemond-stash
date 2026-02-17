# DevOps Request - AWS S3 Setup for Venturemond Stash

## What We Need

We need an AWS S3 bucket configured for storing user-uploaded images in the Venturemond Stash mobile app.

---

## Specific Tasks

### 1. Create S3 Bucket
- **Bucket name:** `venturemond-stash-images` (or similar available name)
- **Region:** `us-east-1` (or your preferred region)
- **Public access:** Disable "Block all public access" (we need public read for images)

### 2. Configure Bucket Settings

**Bucket Policy** (for public read access):
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::venturemond-stash-images/*"
    }
  ]
}
```

**CORS Configuration:**
```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST"],
    "AllowedOrigins": ["*"],
    "ExposeHeaders": []
  }
]
```

### 3. Create IAM User
- **User name:** `venturemond-stash-uploader`
- **Access type:** Programmatic access
- **Permissions:** Attach policy `AmazonS3FullAccess` OR create custom policy:
  ```json
  {
    "Version": "2012-10-17",
    "Statement": [
      {
        "Effect": "Allow",
        "Action": [
          "s3:PutObject",
          "s3:GetObject",
          "s3:DeleteObject"
        ],
        "Resource": "arn:aws:s3:::venturemond-stash-images/*"
      }
    ]
  }
  ```
- **Generate:** Access Key ID and Secret Access Key

---

## What to Provide Back

Please provide these credentials in a `.env` format:

```
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=venturemond-stash-images
AWS_REGION=us-east-1
```

---

## Timeline

**Needed by:** As soon as possible (we can start development in parallel)

**Estimated time:** 30-45 minutes

---

## Questions?

If you have any questions or need clarification, please let me know!

---

**Thank you!** 🙏
