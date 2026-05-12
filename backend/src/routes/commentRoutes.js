const router = require("express").Router();

const authMiddleware = require("../middleware/authMiddleware");

const { addComment, getComments } = require("../controllers/commentController");

router.post("/", authMiddleware, addComment);

router.get("/:postId", getComments);

module.exports = router;
