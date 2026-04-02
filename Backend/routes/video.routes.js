const express = require("express");
const router = express.Router();

const controller = require("../controllers/video.controller");

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const upload = require("../middleware/upload.middleware");

// Upload (Lecturer only)
router.post(
"/upload",
auth,
role("lecturer","admin"),
upload.single("video"),
controller.uploadVideo
);

// Get videos
router.get("/:id",controller.getVideos);

module.exports = router;