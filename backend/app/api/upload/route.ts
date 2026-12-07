import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/helper/cloudinary";

export async function POST(req: NextRequest) {
  try {
    const data = await req.formData();
    const file = data.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const result = await new Promise<any>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "uploads",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          },
        )
        .end(buffer);
    });

    return NextResponse.json({
      url: result.secure_url,
    },{ status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

const getPublicIdFromUrl = (url: string): string | null => {
  try {
    const parts = url.split("/");
    const uploadIndex = parts.indexOf("upload");
    if (uploadIndex === -1) return null;

    const pathParts = parts.slice(uploadIndex + 1);

    if (pathParts[0]?.startsWith("v")) {
      pathParts.shift();
    }

    const publicIdWithFormat = pathParts.join("/");
    
    const lastDotIndex = publicIdWithFormat.lastIndexOf(".");
    
    return lastDotIndex !== -1
      ? publicIdWithFormat.substring(0, lastDotIndex)
      : publicIdWithFormat;
  } catch (error) {
    return null;
  }
};


export async function DELETE(req: NextRequest) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json(
        { error: "Image URL is required" },
        { status: 400 }
      );
    }

    const publicId = getPublicIdFromUrl(url);

    if (!publicId) {
      return NextResponse.json(
        { error: "Invalid Cloudinary URL" },
        { status: 400 }
      );
    }

    // Cloudinary se image delete karna
    const result = await cloudinary.uploader.destroy(publicId);

    if (result.result === "ok" || result.result === "not_found") {
      return NextResponse.json(
        { message: "Image deleted successfully", publicId },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { error: "Failed to delete image from Cloudinary", result },
      { status: 400 }
    );
  } catch (error) {
    console.error("Cloudinary Delete Error:", error);
    return NextResponse.json(
      { error: "Delete failed" },
      { status: 500 }
    );
  }
}