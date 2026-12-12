const express = require("express");
const router = express.Router();

const {
  getFiles,
  getFileUrl,
  deleteFile,
} = require("../controllers/fileController");

const { searchFiles } = require("../controllers/searchController");

router.get("/:bucket/search", searchFiles);
router.get("/:bucket", getFiles);
router.post("/:bucket/signed-url", getFileUrl);
router.delete("/:bucket", deleteFile);

module.exports = router;
