import Post from "../models/Post.js";

//  Create a post
export const createPost = async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    const post = await Post.create({
      title,
      content,
      tags,
      author: req.user.id,
    });

    res.status(201).json({ message: "Post created", post });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  Get all posts (with pagination + search)
export const getPosts = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, tag } = req.query;

    const query = {};
    if (search) query.title = { $regex: search, $options: "i" };
    if (tag) query.tags = tag;

    const posts = await Post.find(query)
      .populate("author", "name email")
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Post.countDocuments(query);

    res.json({ total, page: Number(page), posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  Get single post
export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "author",
      "name email"
    );
    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  Update post
export const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;
    post.tags = req.body.tags || post.tags;

    const updatedPost = await post.save();
    res.json({ message: "Post updated", post: updatedPost });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  Delete post
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    await post.deleteOne();
    res.json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  Like/Unlike post
export const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    // For simplicity, increment/decrement likes (no user-specific tracking yet)
    post.likes = post.likes + 1;
    await post.save();

    res.json({ message: "Post liked", likes: post.likes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
