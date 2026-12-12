const express = require("express");
const router = express.Router();

const {
  getFolders,
  createFolder,
  deleteFolder,
} = require("../controllers/folderController");

router.get("/:bucket", getFolders);
router.post("/:bucket", createFolder);
router.delete("/:bucket", deleteFolder);

module.exports = router;
