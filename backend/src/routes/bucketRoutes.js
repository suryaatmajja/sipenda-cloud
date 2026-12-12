const express = require("express");
const router = express.Router();

const {
  getBuckets,
  createBucket,
  deleteBucket,
} = require("../controllers/bucketController");

router.get("/", getBuckets);
router.post("/", createBucket);
router.delete("/:name", deleteBucket);

module.exports = router;
