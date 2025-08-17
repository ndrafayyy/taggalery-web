const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  bannerImage: { type: String },
  slug: { type: String, unique: true, required: true },
}, { timestamps: true }); 

module.exports = mongoose.model('Blog', blogSchema);