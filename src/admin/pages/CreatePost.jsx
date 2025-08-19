import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import List from '@editorjs/list';
import Quote from '@editorjs/quote';
import Image from '@editorjs/image';
import Checklist from '@editorjs/checklist';
import Paragraph from '@editorjs/paragraph';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';

function CreatePost() {
  const editorRef = useRef(null);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [bannerImage, setBannerImage] = useState(null);
  const [isEditorReady, setIsEditorReady] = useState(false);
  const [bannerPreview, setBannerPreview] = useState('');

  useEffect(() => {
    if (!bannerImage) {
      setBannerPreview('');
      return;
    }
    const objectUrl = URL.createObjectURL(bannerImage);
    setBannerPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [bannerImage]);

  useEffect(() => {
    if (!editorRef.current) {
      const editor = new EditorJS({
        holder: 'editorjs',
        tools: {
          header: {
            class: Header,
            inlineToolbar: true,
            config: {
              placeholder: 'Enter a heading',
              levels: [1, 2, 3],
              defaultLevel: 1,
            },
          },
          paragraph: {
            class: Paragraph,
            inlineToolbar: true,
            config: {
              placeholder: 'Start typing your paragraph...',
            },
          },
          list: {
            class: List,
            inlineToolbar: true,
          },
          quote: {
            class: Quote,
            inlineToolbar: true,
          },
          image: {
            class: Image,
            config: {
              uploader: {
                async uploadByFile(file) {
                  const formData = new FormData();
                  formData.append('bannerImage', file);
                  try {
                    const response = await axios.post(
                      'http://localhost:5000/api/blogs/upload-image',
                      formData,
                      {
                        headers: { 'Content-Type': 'multipart/form-data' },
                      }
                    );
                    console.log('Image upload success:', response.data);
                    return {
                      success: 1,
                      file: { url: `http://localhost:5000${response.data.url}` },
                    };
                  } catch (error) {
                    console.error('Image upload error:', error.response?.data || error.message);
                    toast.error('Image upload failed!');
                    return { success: 0, file: { url: '' } };
                  }
                },
              },
            },
          },
        },
        onReady: () => {
          console.log('Editor.js ready');
          setIsEditorReady(true);
        },
        onError: (error) => {
          console.error('Editor.js initialization error:', error);
        },
      });
      editorRef.current = editor;
    }

    return () => {
      if (editorRef.current && typeof editorRef.current.destroy === 'function') {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, []);

  const handleRemoveBanner = () => {
    setBannerImage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return toast.error("Please provide a title.");
    }

    if (!isEditorReady) {
      toast.error('Editor not ready. Please try again.');
      return;
    }

    try {
      const editorData = await editorRef.current.save();
      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', JSON.stringify(editorData));
      if (bannerImage) formData.append('bannerImage', bannerImage);

      const res = await axios.post('http://localhost:5000/api/blogs', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      console.log('Blog creation success:', res.data);
      toast.success('Blog published successfully!');
      navigate('/admin');
    } catch (error) {
      console.error('Publish error:', error.response?.data || error.message);
      toast.error(`Error publishing blog: ${error.response?.data?.message || 'Check server or input'}`);
    }
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  return (
    <div className='pt-10'>
    <div className="bg-white min-h-screen">
      <Toaster position="top-center" />

      {/* Sticky Header */}
      <header className="sticky top-0 left-0 w-full bg-white bg-opacity-95 backdrop-blur-sm border-b border-gray-200 z-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <div className="flex items-center gap-4">
              <button
                onClick={handleSubmit}
                className="bg-[rgba(144,0,22,0.8)] text-white text-sm rounded-full px-4 py-1.5 hover:bg-green-700 transition-colors"
              >
                Publish
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        <form onSubmit={(e) => e.preventDefault()}>
          {/* 1. Banner Image */}
          <div className="mb-8">
            <label className="block text-gray-500 text-sm mb-2">Banner Image</label>
            {bannerPreview ? (
              <div className="relative">
                <img
                  src={bannerPreview}
                  alt="Banner Preview"
                  className="w-full h-auto object-cover rounded-md"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <label
                    htmlFor="banner-upload"
                    className="bg-white/80 backdrop-blur-sm text-black text-xs font-semibold px-2 py-1 rounded-md cursor-pointer hover:bg-white transition"
                  >
                    Change
                  </label>
                  <button
                    type="button"
                    onClick={handleRemoveBanner}
                    className="bg-red-500/80 backdrop-blur-sm text-white text-xs font-semibold px-2 py-1 rounded-md hover:bg-red-500 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <label
                htmlFor="banner-upload"
                className="text-gray-400 cursor-pointer hover:text-gray-600 transition-colors"
              >
                + Add a banner image
              </label>
            )}
            <input
              id="banner-upload"
              type="file"
              onChange={(e) => setBannerImage(e.target.files[0])}
              className="hidden"
              accept="image/*"
            />
          </div>

          {/* 2. Title */}
          <textarea
            value={title}
            onChange={handleTitleChange}
            placeholder="Title"
            className="w-full text-5xl font-serif resize-none border-none focus:ring-0 focus:outline-none overflow-hidden p-0 mb-8 placeholder:text-gray-300"
            rows={1}
          />

          {/* 3. Content Editor */}
          <div id="editorjs" className="font-serif prose-lg max-w-none" />
        </form>
      </main>
    </div>
    </div>
  );
}

export default CreatePost;
