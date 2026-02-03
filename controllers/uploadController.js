import cloudinary from "../config/cloudinary.js";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";

export const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file provided" });
    }

    const result = await cloudinary.uploader.upload(req.file.path, {
      public_id: `product_${uuidv4()}`,
      overwrite: false,
      resource_type: "auto",
      folder: "products",
    });

    fs.unlink(req.file.path, (err) => {
      if (err) return;
    });

    res.status(200).json({
      success: true,
      url: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    if (req.file?.path) {
      fs.unlink(req.file.path, (err) => {
        if (err) return;
      });
    }

    res.status(500).json({
      message: "Failed to upload image",
      error: error.message,
    });
  }
};

export const deleteImage = async (req, res) => {
  try {
    const { publicId } = req.body;

    if (!publicId) {
      return res.status(400).json({ message: "No public ID provided" });
    }

    await cloudinary.uploader.destroy(publicId);

    res.status(200).json({
      success: true,
      message: "Image deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete image",
      error: error.message,
    });
  }
};
