const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

router.post("/", authMiddleware, postController.createPost);
router.post("/like/:id", authMiddleware, postController.likePost);
router.post("/unlike/:id", authMiddleware, postController.unlikePost);
router.post("/comment/:id", authMiddleware, postController.commentPost);
router.get("/feed", authMiddleware, postController.getFeed);

module.exports = router;
