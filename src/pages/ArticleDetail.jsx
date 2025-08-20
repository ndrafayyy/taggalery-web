import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import LatestArticles from '../components/LatestArticles';

// --- FUNGSI LENGKAP UNTUK MERENDER KONTEN ---
function renderContent(content) {
  try {
    const parsedContent = typeof content === 'string' ? JSON.parse(content) : content;
    if (!parsedContent || !parsedContent.blocks) {
      return <p>Content is not available.</p>;
    }
    return parsedContent.blocks.map((block, index) => {
      switch (block.type) {
          case 'header': {
            const HeaderTag = `h${block.data.level}`;
            return (
              <HeaderTag
                key={index}
                className={`text-white ce-header ce-header--h${block.data.level}`}
                dangerouslySetInnerHTML={{ __html: block.data.text }}
              />
            );
          }

          case 'paragraph':
            return (
              <p
                key={index}
                className="ce-paragraph"
                dangerouslySetInnerHTML={{ __html: block.data.text }}
              />
            );

          case 'list': {
            const style = block.data.style;

            // Checklists
            if (style === 'checklist') {
              return (
                <div key={index} className="my-4">
                  {block.data.items.map((item, i) => (
                    <div key={i} className="flex items-start mb-2">
                      <input
                        type="checkbox"
                        checked={item.meta.checked}
                        readOnly
                        className="h-5 w-5 mt-1 mr-3 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span
                        className={
                          item.meta.checked
                            ? 'line-through text-gray-500'
                            : 'text-gray-800'
                        }
                      >
                        {item.content}
                      </span>
                    </div>
                  ))}
                </div>
              );
            }

            // Ordered or Unordered Lists
            const listItems = block.data.items.map((item, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: item.content }} />
            ));

            if (style === 'ordered') {
              const typeMap = {
                'lower-roman': 'i',
                'upper-roman': 'I',
                'lower-alpha': 'a',
                'upper-alpha': 'A',
              };
              const listType = typeMap[block.data.meta.counterType] || '1';

              return (
                <ol
                  key={index}
                  type={listType}
                  style={{ listStyleType: block.data.meta.counterType }}
                  start={block.data.meta.start}
                  className="pl-5 mb-2"
                >
                  {listItems}
                </ol>
              );
            } else {
              return <ul key={index}className="list-disc pl-5 mb-2">
                {listItems}</ul>;
            }
          }

          case 'quote':
            return (
              <blockquote key={index} className="border-l-4 border-gray-300 pl-4">
                <p
                  className="ce-paragraph"
                  dangerouslySetInnerHTML={{ __html: block.data.text }}
                />
                <cite className="text-gray-500">{block.data.caption}</cite>
              </blockquote>
            );

          case 'image':
            return (
              <figure key={index}>
                <img
                  src={block.data.file.url}
                  alt={block.data.caption}
                  className="rounded-lg shadow-md"
                />
                <figcaption className="image-tool__caption">{block.data.caption}</figcaption>
              </figure>
            );

          default:
            return null;
      }
    });
  } catch (e) {
    console.error("Failed to render content", e);
  }
}

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('id-ID', options);
}
// --- AKHIR FUNGSI ---


const ArticleDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allBlogs, setAllBlogs] = useState([]);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/blogs/slug/${slug}`);
        setBlog(data);

        const allBlogsRes = await axios.get('http://localhost:5000/api/blogs');
        setAllBlogs(allBlogsRes.data);
        
      } catch (error) {
        console.error('Error fetching blog:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [slug]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!blog) {
    return <div className="min-h-screen flex items-center justify-center">Artikel tidak ditemukan.</div>;
  }

  return (
    <div className='relative w-full max-w-[1440px] mx-auto bg-[#8a0000] text-white flex flex-col justify-center p-8 md:p-0 '>
      <div className='overflow-hidden absolute top-0 right-0 w-full h-full z-[1]'>
        <img
          src="/assets/foto-ServicePage/bg-kanan-atas.png"
          alt="Elemen dekoratif kanan"
          className="absolute -top-1 -right-2 w-[300px] h-[480px] pointer-events-none"
        />
      </div>

      <div className='relative bg-[rgba(94,1,0,1)] p-10 rounded-t-[130px] lg:flex mt-25 z-[2] '>
        
        {/* Left Section (Konten Artikel) */}
        <div className="lg:w-1/2 flex flex-col justify-center pb-26 ml-12 mb-10 lg:mb-0">
          <h2 className="text-5xl md:text-4xl font-bold mb-4 text-white">
            {blog.title}
          </h2>
          
          <div className="article-content">
             {renderContent(blog.content)}
          </div>
        </div>

        {/* Right Section (Gambar & Tanggal) */}
        <div className="lg:w-1/2 mt-8 lg:mt-0 lg:-ml-20 flex flex-col">
          <h1 className='text-right w-full mb-2 font-semibold'>{formatDate(blog.updatedAt || blog.createdAt)}</h1>
          <div className="w-full flex justify-end">
          <img
            src={`http://localhost:5000${blog.bannerImage}`}
            alt={blog.title}
            className="w-10/12 h-auto max-h-[400px] object-cover rounded-lg"
          />
          </div>
          <div className="w-full pl-30">
          {allBlogs.length > 1 && (
            <LatestArticles articles={allBlogs} currentArticleId={blog._id} />
            )}
            </div>
        </div>

      </div>
    </div>
  )
}

export default ArticleDetail;