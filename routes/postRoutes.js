const express = require("express");
const authGuard = require("../middleware/authGuard");
const {
  getFeed,
  createPost,
  toggleLike,
  addComment,
  deletePost,
  getMyPosts
} = require("../controllers/postController");

const router = express.Router();

router.get("/", getFeed);
router.get("/me", authGuard, getMyPosts);
router.post("/", authGuard, createPost);
router.delete("/:id", authGuard, deletePost);
router.post("/:id/like", authGuard, toggleLike);
router.post("/:id/comments", authGuard, addComment);

module.exports = router;
