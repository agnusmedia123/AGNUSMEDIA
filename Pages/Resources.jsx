import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, BookOpen, ArrowRight } from 'lucide-react';
import { blogs } from '../data/blogData.js';

const CATEGORIES = ['View all', 'Planning', 'Production', 'Promotion'];

function BlogThumbnail({ blog, className = '' }) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${blog.gradientFrom} 0%, ${blog.gradientTo} 100%)` }}
    >
      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
        <p className="text-white font-bold leading-tight" style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)' }}>
          {blog.thumbnailLine1}<br />
          <span className="nalu-heading-gradient">{blog.thumbnailLine2}</span><br />
          {blog.thumbnailLine3}
        </p>
      </div>
    </div>
  );
}

function FeaturedCard({ blog, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer mb-12"
      onClick={onClick}
    >
      <div className="flex flex-col md:flex-row">
        <BlogThumbnail blog={blog} className="w-full md:w-2/5 min-h-[220px] md:min-h-[280px]" />
        <div className="flex-1 p-8 md:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-400">{blog.category}</span>
            <span className="text-slate-300">·</span>
            <span className="text-sm text-slate-400">{blog.readTime}</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 leading-snug">
            {blog.title}
          </h2>
          <p className="text-slate-500 text-base leading-relaxed mb-6">
            {blog.excerpt}
          </p>
          <span className="inline-flex items-center gap-1 font-semibold text-sm nalu-heading-gradient hover:gap-2 transition-all duration-200">
            Read more <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function BlogCard({ blog, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer flex flex-col"
      onClick={onClick}
    >
      <BlogThumbnail blog={blog} className="w-full h-44" />
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-slate-400" />
          <span className="text-xs text-slate-400">{blog.category}</span>
          <span className="text-slate-300">·</span>
          <span className="text-xs text-slate-400">{blog.readTime}</span>
        </div>
        <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
          {blog.title}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
          {blog.excerpt}
        </p>
        <span className="inline-flex items-center gap-1 font-semibold text-sm nalu-heading-gradient hover:gap-2 transition-all duration-200">
          Read more <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </motion.div>
  );
}

export default function Resources() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('View all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = blogs.filter(b => {
    const matchesSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === 'View all' || b.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">Resources</h1>
          <p className="text-slate-500 text-lg">
            Read some of our curated top resources to get your business performing.
          </p>
        </motion.div>

        {/* Featured post */}
        {featured && (
          <FeaturedCard
            blog={featured}
            onClick={() => navigate(`/resources/${featured.slug}`)}
          />
        )}

        {/* Search + filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <div className="relative max-w-sm mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                  activeCategory === cat
                    ? 'nalu-button-gradient text-white border-transparent'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400 hover:text-blue-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Blog grid */}
        {rest.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {rest.map((blog, i) => (
              <BlogCard
                key={blog.slug}
                blog={blog}
                index={i}
                onClick={() => navigate(`/resources/${blog.slug}`)}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-400 py-16">No articles found.</p>
        )}
      </div>

      {/* CTA Section */}
      <div
        className="py-24 text-center"
        style={{ background: 'linear-gradient(135deg, #0D0F1E 0%, #1A2332 50%, #0D0F1E 100%)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Build Your <span className="nalu-heading-gradient">Authority?</span>
          </h2>
          <p className="text-slate-400 text-lg mb-8 max-w-md mx-auto">
            Let's discuss how we can help you turn your expertise into influence.
          </p>
          <button
            onClick={() => window.open('https://calendly.com/agnusmedia/introduction-call', '_blank')}
            className="nalu-button-gradient px-8 py-3 rounded-full font-semibold text-white neon-glow hover-lift shadow-lg"
          >
            Let's work together
          </button>
        </motion.div>
      </div>
    </div>
  );
}
