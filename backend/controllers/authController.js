// Register user with ID card validation
export const register = (req, res) => {
  try {
    const { fullName, collegeName, collegeId, email, phone, password, idCardUrl } = req.body;

    // STRICT VALIDATION: Check if ID Card is provided
    if (!idCardUrl || idCardUrl.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "ID Card is mandatory. Please upload a valid ID card to proceed.",
      });
    }

    // Validate other required fields
    if (!fullName || !collegeName || !collegeId || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format.",
      });
    }

    // Validate password length
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long.",
      });
    }

    // TODO: Add database logic here
    // 1. Check if user already exists
    // 2. Hash password
    // 3. Save user to database
    // 4. Return success response

    res.status(201).json({
      success: true,
      message: "User registered successfully. Please verify your email.",
      // data: { userId, email } // Include appropriate response data
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      success: false,
      message: "An error occurred during registration. Please try again.",
    });
  }
};

// Upload ID Card
export const uploadIdCard = (req, res) => {
  try {
    // STRICT VALIDATION: Check if file exists
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "ID Card file is required.",
      });
    }

    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: "Invalid file type. Please upload JPG, PNG, or PDF.",
      });
    }

    const maxFileSize = 5 * 1024 * 1024; // 5MB
    if (req.file.size > maxFileSize) {
      return res.status(400).json({
        success: false,
        message: "File size exceeds 5MB limit.",
      });
    }

    // TODO: Save file to storage and return file path/URL
    const fileUrl = `/uploads/${req.file.filename}`;

    res.status(200).json({
      success: true,
      message: "ID Card uploaded successfully.",
      data: {
        fileUrl,
        fileName: req.file.originalname,
      },
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to upload ID Card. Please try again.",
    });
  }
};

// Face Verification
export const verifyFace = (req, res) => {
  try {
    const { userId, faceData } = req.body;

    if (!userId || !faceData) {
      return res.status(400).json({
        success: false,
        message: "User ID and face data are required.",
      });
    }

    // TODO: Integrate with face recognition service
    // 1. Validate face data
    // 2. Compare with ID card photo
    // 3. Update user verification status

    res.status(200).json({
      success: true,
      message: "Face verification completed successfully.",
    });
  } catch (error) {
    console.error("Face verification error:", error);
    res.status(500).json({
      success: false,
      message: "Face verification failed. Please try again.",
    });
  }
};
