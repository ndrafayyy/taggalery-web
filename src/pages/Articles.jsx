import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Articles() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/blogs');
        setBlogs(res.data);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
    };
    fetchBlogs();
  }, []);

  const createPreview = (content) => {
  try {
    const parsed = JSON.parse(content);
    // Cari blok pertama yang merupakan paragraf ATAU header
    const textBlock = parsed.blocks.find(block => block.type === 'paragraph' || block.type === 'header');
    
    if (!textBlock) return ''; // Jika tidak ada teks sama sekali
    
    // Proses untuk menghapus tag HTML dari teks
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = textBlock.data.text;
    let plainText = tempDiv.textContent || tempDiv.innerText || '';
    
    // Potong teks jika lebih dari 150 karakter
    return plainText.length > 150 ? plainText.substring(0, 150) + '...' : plainText;
  } catch { 
    return 'No preview available'; 
  }
};

  return (
    <div className="pt-20 bg-gradient-to-br from-[#8a0000] to-[#4d0000] min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Semua Artikel</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div key={blog._id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
              <img src={`http://localhost:5000${blog.bannerImage}`} alt={blog.title} className="w-full h-48 object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold mb-2">{blog.title}</h2>
                <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-3">{createPreview(blog.content)}</p>
                <Link to={`/artikel/${blog.slug}`} className="text-red-600 hover:underline font-semibold mt-auto">
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Articles;