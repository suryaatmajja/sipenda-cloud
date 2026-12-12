const express = require("express");
const router = express.Router();
const multer = require("multer");

const { uploadFile } = require("../controllers/uploadController");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

router.post("/:bucket", upload.single("file"), uploadFile);

module.exports = router;
