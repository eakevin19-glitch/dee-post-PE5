import { Router } from "express";
import multer from "multer";
import fs from "fs";
import {
publishText,
publishPhoto,
publishVideo
} from "../facebook";

const router = Router();

const upload = multer({
dest: "uploads/",
limits: {
fileSize: 1024 * 1024 * 500
}
});

router.post("/text", async (req, res) => {
try {
const { message } = req.body;

if (!message?.trim()) {
  return res.status(400).json({
    success: false,
    error: "Caption is required."
  });
}

const result = await publishText(message);

res.json({ success: true, result });
} catch (error: any) {
res.status(500).json({
success: false,
error: error.response?.data?.error?.message
|| error.message
});
}
});

router.post(
"/photo",
upload.single("media"),
async (req, res) => {
try {
if (!req.file) {
return res.status(400).json({
success: false,
error: "Photo is required."
});
}

  const result = await publishPhoto(
    req.body.message || "",
    req.file.path
  );

  res.json({ success: true, result });
} catch (error: any) {
  res.status(500).json({
    success: false,
    error: error.response?.data?.error?.message
      || error.message
  });
} finally {
  if (req.file) {
    fs.unlink(req.file.path, () => {});
  }
}
}
);

router.post(
"/video",
upload.single("media"),
async (req, res) => {
try {
if (!req.file) {
return res.status(400).json({
success: false,
error: "Video is required."
});
}

  const result = await publishVideo(
    req.body.message || "",
    req.file.path
  );

  res.json({ success: true, result });
} catch (error: any) {
  res.status(500).json({
    success: false,
    error: error.response?.data?.error?.message
      || error.message
  });
} finally {
  if (req.file) {
    fs.unlink(req.file.path, () => {});
  }
}
}
);

export default router;
