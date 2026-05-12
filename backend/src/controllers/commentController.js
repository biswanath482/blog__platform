const Comment = require("../models/Comment");

const addComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      text: req.body.text,
      user: req.user.id,
      post: req.body.postId,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json(error);
  }
};

const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      post: req.params.postId,
    }).populate("user", "name");

    res.json(comments);
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = {
  addComment,
  getComments,
};
