import { NextResponse } from "next/server";

// Configure Cloudinary (only if credentials are available)
let cloudinary;
try {
  if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
    const { v2 } = require('cloudinary');
    cloudinary = v2;
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
  }
} catch (error) {
  console.log('Cloudinary not available, upload functions will be disabled');
}

export async function POST(request) {
  try {
    if (!cloudinary) {
      return NextResponse.json({ error: "Upload service not configured" }, { status: 500 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json({ error: "Only PDF files are allowed" }, { status: 400 });
    }

    // Convert file to buffer and then to base64
    const buffer = Buffer.from(await file.arrayBuffer());
    const base64File = `data:${file.type};base64,${buffer.toString('base64')}`;

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(base64File, {
      resource_type: "raw", // For non-image files like PDFs
      folder: "pdf_uploads", // Organize uploads in a folder
      public_id: `${Date.now()}-${file.name.replace(/\.[^/.]+$/, "")}`, // Remove file extension as Cloudinary adds it
      use_filename: true,
      unique_filename: false,
    });

    return NextResponse.json({ 
      message: "File uploaded successfully", 
      fileName: result.public_id,
      url: result.secure_url,
      cloudinaryId: result.public_id
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to upload file" }, { status: 500 });
  }
}