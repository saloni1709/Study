# File Upload Validation - Implementation Guide

## Overview
This document outlines the strict validation implementation for the ID Card upload in the registration flow to prevent users from skipping the mandatory file upload step.

---

## Frontend Changes (CollegeIDUpload.tsx)

### Key Validations Implemented:

1. **Real File Input Handling**
   - Uses `useRef` to access hidden file input
   - `handleFileSelect()` captures actual file from input
   - File is stored in `idCardFile` state (not just a boolean)

2. **Client-Side File Validation**
   - **File Type Check**: Only allows JPG, PNG, or PDF
   - **File Size Check**: Maximum 5MB
   - **Error State**: Shows user-friendly error messages via `error` state

3. **Button Disabled State**
   - Button is STRICTLY disabled until `idCardFile` is not null
   - Condition: `disabled={!isReadyToContinue || uploading}`
   - Users cannot bypass by clicking the button without a real file

4. **Error Display**
   - Red alert box shows validation errors
   - Errors are cleared when a new file is selected
   - Shows file name after successful selection

### State Variables:
```typescript
const [idCardFile, setIdCardFile] = useState<File | null>(null);
const [fileName, setFileName] = useState<string>("");
const [error, setError] = useState<string>("");
const [uploading, setUploading] = useState(false);
```

---

## Backend Changes (authController.js)

### Register Endpoint Validation:
```javascript
if (!idCardUrl || idCardUrl.trim() === "") {
  return res.status(400).json({
    success: false,
    message: "ID Card is mandatory. Please upload a valid ID card to proceed.",
  });
}
```

### Upload Endpoint Validation:
- Checks if file exists
- Validates MIME type
- Validates file size (5MB max)
- Returns appropriate error messages

---

## How to Connect Frontend to Backend

### Step 1: Update CollegeIDUpload.tsx
The commented code in `handleContinue()` needs to be uncommented and configured:

```typescript
const formData = new FormData();
formData.append("idCard", idCardFile);
const response = await fetch("http://localhost:5000/api/auth/upload-id", {
  method: "POST",
  body: formData,
});

if (!response.ok) {
  const errorData = await response.json();
  setError(errorData.message);
  setUploading(false);
  return;
}

const data = await response.json();
// Store the idCardUrl for the registration step
navigate("/face-verification", { state: { idCardUrl: data.data.fileUrl } });
```

### Step 2: Set Up File Storage in Backend
Install multer for file upload handling:
```bash
cd backend
npm install multer
```

### Step 3: Update authRoutes.js
```javascript
import multer from 'multer';

const storage = multer.diskStorage({
  destination: './uploads',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage });
router.post('/upload-id', upload.single('idCard'), uploadIdCard);
```

### Step 4: Create uploads directory
```bash
mkdir backend/uploads
```

---

## Validation Flow Diagram

```
User clicks upload area
    ↓
File input dialog opens
    ↓
User selects file
    ↓
handleFileSelect() validates:
  - File type (JPG, PNG, PDF)
  - File size (< 5MB)
    ↓
✓ Valid: Show success state, enable Continue button
✗ Invalid: Show error message, disable Continue button
    ↓
User clicks Continue
    ↓
handleContinue() checks:
  - if (!idCardFile) → Show error
    ↓
✓ File exists: Send to backend
    ↓
Backend validates again:
  - File MIME type
  - File size
    ↓
✓ All good: Store file, return URL
✗ Failed: Return error message
    ↓
Navigate to next step OR show error
```

---

## Error Messages

| Scenario | Frontend | Backend |
|----------|----------|---------|
| No file selected | "Please upload a valid ID card to proceed." | - |
| Wrong file type | "Invalid file type. Please upload JPG, PNG, or PDF." | "Invalid file type. Please upload JPG, PNG, or PDF." |
| File too large | "File size exceeds 5MB limit. Please choose a smaller file." | "File size exceeds 5MB limit." |
| No file in request | - | "ID Card file is required." |
| Missing in register | - | "ID Card is mandatory. Please upload a valid ID card to proceed." |

---

## Testing Checklist

- [ ] Try clicking Continue without selecting a file → Should show error
- [ ] Try selecting a .txt file → Should show error
- [ ] Try selecting a 10MB file → Should show error
- [ ] Select valid ID photo → Continue button enables
- [ ] Click Continue → File uploads to backend
- [ ] Backend rejects missing file → Frontend shows error
- [ ] Backend accepts valid file → Navigate to next step

---

## Next Steps

1. Update CollegeIDUpload.tsx with actual backend API calls
2. Install multer in backend
3. Set up file storage configuration
4. Test the complete flow end-to-end
5. Add database integration in authController.js register() function
