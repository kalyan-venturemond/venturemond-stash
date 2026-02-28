🚀 **Venturemond** **Stash–** **WEEK** **1** **SPRINT** **PLAN**
**(For** **Kalyan)**

## 🛠️ **Tech Stack**

- **Database**: MongoDB (not PostgreSQL)
- **OCR**: Tesseract.js (Local OCR)
- **AI**: Sarvam AI API (not OpenAI)
- **Storage**: AWS S3

🎯 **Week** **Goal**

By end of 7 days:

✅ User can sign up

✅ Upload screenshot

✅ Image stored

✅ OCR extracts text

✅ AI returns structured JSON (summary + expiry + category)

✅ Data saved in DB

✅ Basic card visible in app

No reminders yet. No subscriptions yet.

Only the AI ingestion pipeline working.

📅 **DAY** **1** **–** **Project** **Setup** **&** **Architecture**

🎯 **Goal:** **Clean** **technical** **foundation**

**Tasks:**

**Backend:**

> ● Initialize Node.js project
>
> ● Setup Express server
>
> ● Setup ~~PostgreSQL~~ **MongoDB** database ✅
>
> ● Create DB schema:
     ○ Users
>    ○ MemoryCards
**Frontend:**

> ● Initialize React Native app
>
> ● Setup navigation
>
> ● Create basic screens:
>
>   ○ Login
    ○ Signup
>   ○ Home (empty feed)
    ○ Upload screen

**DevOps:**

> ● Setup GitHub repo
>
> ● Create dev branch
>
> ● Setup .env config
>
> ● Setup basic logging

Deliverable:

App runs. Backend connected. DB working.

📅 **DAY** **2** **–** **Image** **Upload** **&** **Storage**

🎯 **Goal:** **Upload** **screenshot** **→** **Store** **in** **cloud**

**Backend:**

> ● Setup AWS S3 bucket
>
> ● Create endpoint:
>       POST /upload
>
> ● Accept image
>
> ● Store in S3
>
> ● Save image URL in DB

**Frontend:**

> ● Add image picker
>
> ● Capture image
>
> ● Send to backend
>
> ● Show loading state

Deliverable:

User uploads image → Stored successfully → DB entry created.

📅 **DAY** **3** **–** **OCR** **Integration**

🎯 **Goal:** **Extract** **text** **from** **screenshot**

**Backend:**

> ● Integrate **Tesseract.js** (Local OCR) ✅
>
> ● After upload → processed locally with Tesseract ✅
>
> ● Extract raw text ✅
>
> ● Save extracted_text in MemoryCards table ✅

Log extracted text in console for now.

Deliverable:

Upload receipt → See extracted text in backend logs.

📅 **DAY** **4** **–** **AI** **Meaning** **&** **Expiry**
**Extraction**

🔥 This is the CORE IP.

🎯 **Goal:** **Convert** **OCR** **text** **→** **Structured** **JSON**

**Backend:**

> ● Integrate **Sarvam AI API** (for structured extraction) ✅
>
> ● Create structured prompt: ✅

Example:

Extract:

\- summary

\- expiry_date (if exists) - category

Return JSON only.

**Validate:**

> ● Date parsing (ISO format) ✅
>
> ● Null handling if no expiry ✅

Save:

> ● summary ✅
>
> ● category ✅
>
> ● expiry_date ✅

Deliverable:

Upload Netflix trial screenshot →

Get:

{

summary: “Netflix free trial”,

expiry_date: “2026-02-18”,

category: “subscription”

}

📅 **DAY** **5** **–** **Memory** **Card** **Creation**

🎯 **Goal:** **Display** **processed** **card** **in** **app**

**Backend:**

> ● Create endpoint:
>
> GET /memory-cards

**Frontend:**

> ● Fetch memory cards
>
> ● Show:
>   ○ Image
>
>   ○ Summary
>
>   ○ Expiry badge (if exists)
>
>   ○ Category tag

Basic clean UI only.

Deliverable:

User uploads → Card appears in feed.

📅 **DAY** **6** **–** **Basic** **Feed** **Logic**

🎯 **Goal:** **Show** **cards** **in** **logical** **order**

For MVP:

Sort by:

> ● Expiry_date ASC
>
> ● Created_at DESC

Show:

> ● Expiring soon at top
>
> ● Others below

Add simple countdown:

“Expires in 3 days”

Deliverable:

Feed feels meaningful.

📅 **DAY** **7** **–** **Testing** **&** **Stability**

🎯 **Goal:** **System** **stability**

Test with:

> ● Coupon screenshot
>
> ● Warranty receipt
>
> ● Event ticket
>
> ● Random Instagram screenshot
>
> ● No expiry image

Fix:

> ● AI hallucination
>
> ● Date parsing errors
>
> ● Multi-date confusion
>
> ● Null expiry crashes

Add:

> ● Basic error handling
>
> ● Loading indicators
>
> ● Fail-safe if AI fails

Deliverable:

End-to-end working ingestion pipeline.

📦 **End** **of** **Week** **1** **Output**

Kalyan should demo:

> 1\. Signup
>
> 2\. Upload receipt
>
> 3\. OCR extracts text
>
> 4\. AI detects expiry
>
> 5\. Card created
>
> 6\. Feed shows card

That’s your first working version.