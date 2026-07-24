import express from "express";
import multer from "multer";
import FormData from "form-data";
import axios from "axios";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

const upload = multer({
  dest: "uploads/",
});

// POST /api/upload
router.post("/", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image selected",
      });
    }

    const data = new FormData();

    data.append(
      "file",
      fs.createReadStream(req.file.path),
      req.file.originalname
    );

    const response = await axios.post(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      data,
      {
        maxBodyLength: Infinity,
        headers: {
          Authorization: `Bearer ${process.env.PINATA_JWT}`,
          ...data.getHeaders(),
        },
      }
    );

    // Delete temporary uploaded file
    fs.unlinkSync(req.file.path);

    const hash = response.data.IpfsHash;

    return res.json({
      success: true,
      hash,
      url: `https://gateway.pinata.cloud/ipfs/${hash}`,
    });

  } catch (error) {
    console.error(error.response?.data || error.message);

    return res.status(500).json({
      success: false,
      message: "Image upload failed",
    });
  }
});

export default router;