const Post = require("../models/Post");

// create post.
exports.createPost = async (req, res) => {
  try {
    const caption = req.body.caption || "";

    if (!req.file) 
      return res.status(400).json({ msg: "Media file is required" });

    const mediaUrl = req.file.path; 

    const newPost = new Post({
      user: req.user.id,
      mediaUrl,
      caption,
    });

    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// like
exports.likePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.id;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    if (post.likes.includes(userId))
      return res.status(400).json({ msg: "Already liked" });

    post.likes.push(userId);
    await post.save();

    res.json({ msg: "Post liked" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// unlike 
exports.unlikePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.id;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    if (!post.likes.includes(userId))
      return res.status(400).json({ msg: "Post not liked yet" });

    post.likes = post.likes.filter((id) => id.toString() !== userId);
    await post.save();

    res.json({ msg: "Post unliked" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// add comment 
exports.commentPost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.id;
    const { text } = req.body;

    if (!text) return res.status(400).json({ msg: "Comment text is required" });

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    post.comments.push({ user: userId, text });
    await post.save();

    res.json({ msg: "Comment added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getFeed = async (req, res) => {
  try {
    const currentUserId = req.user.id;
    const User = require("../models/User");
   
    const currentUser = await User.findById(currentUserId);

    const posts = await Post.find({
      user: { $in: [currentUserId, ...currentUser.following] },
    })
      .sort({ createdAt: -1 })
      .populate("user", "username")
      .populate("comments.user", "username");

    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
