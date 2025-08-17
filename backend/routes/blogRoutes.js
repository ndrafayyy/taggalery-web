const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const slugify = require('slugify');

const uploadDir = 'uploads/';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Middleware to restrict to local access (optional, enable when hosting)
const isLocal = (req, res, next) => {
  if (req.hostname === 'localhost' || req.ip === '::1' || req.ip === '127.0.0.1') {
    return next();
  }
  res.status(403).json({ message: 'Access denied. Local only.' });
};

// Create a blog
router.post('/', upload.single('bannerImage'), async (req, res) => {
  try {
    const { title, content } = req.body;
    const bannerImage = req.file ? `/uploads/${req.file.filename}` : '';
    const slug = slugify(title, { lower: true, strict: true });
    const blog = new Blog({ title, content, bannerImage, slug });
    await blog.save();
    res.status(201).json(blog); // Return the full blog object
  } catch (error) {
    res.status(500).json({ message: 'Error creating blog', error: error.message });
  }
});

// Upload image for Editor.js
router.post('/upload-image', upload.single('bannerImage'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    res.json({ url: `/uploads/${req.file.filename}` });
  } catch (error) {
    res.status(500).json({ message: 'Error uploading image', error: error.message });
  }
});

// Get all blogs
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching blogs', error: error.message });
  }
});

router.get('/slug/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching blog by slug', error: error.message });
  }
});

// Get a single blog
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching blog', error: error.message });
  }
});

// Update a blog
router.put('/:id', upload.single('bannerImage'), async (req, res) => {
  try {
    const { title, content } = req.body;
    const blogId = req.params.id;
    console.log('Querying ID for update:', blogId);
    const blog = await Blog.findById(blogId);
    console.log('Found blog for update:', blog);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    blog.title = title || blog.title;
    blog.content = content || blog.content;
    if (req.file) blog.bannerImage = `/uploads/${req.file.filename}`;
    if (title) blog.slug = slugify(title, { lower: true, strict: true });

    const updatedBlog = await blog.save();
    res.json(updatedBlog);
  } catch (error) {
    res.status(400).json({ message: 'Error updating blog', error: error.message });
  }
});

// Delete a blog
router.delete('/:id', async (req, res) => {
  try {
    const blogId = req.params.id;
    console.log('Querying ID for delete:', blogId);
    const blog = await Blog.findById(blogId);
    console.log('Found blog for delete:', blog);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    await Blog.deleteOne({ _id: blogId });
    res.json({ message: 'Blog deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting blog', error: error.message });
  }
});

module.exports = router;