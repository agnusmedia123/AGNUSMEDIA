import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, ChevronRight } from 'lucide-react';
import { blogs } from '../data/blogData.js';

function BlogThumbnail({ blog }) {
  return (
    <div
      className="w-full rounded-2xl overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${blog.gradientFrom} 0%, ${blog.gradientTo} 100%)`,
        minHeight: '300px',
      }}
    >
      <div className="flex flex-col justify-end h-full p-8 md:p-14" style={{ minHeight: '300px' }}>
        <p className="text-white font-bold text-3xl md:text-5xl leading-tight">
          {blog.thumbnailLine1}<br />
          <span className="nalu-heading-gradient">{blog.thumbnailLine2}</span><br />
          {blog.thumbnailLine3}
        </p>
      </div>
    </div>
  );
}

function renderBlock(block, i, navigate) {
  switch (block.type) {
    case 'intro':
      return (
        <p key={i} className="text-slate-700 text-lg leading-relaxed mb-6">
          {block.text}
        </p>
      );

    case 'heading':
      return (
        <h2
          key={i}
          className="text-xl md:text-2xl font-bold mt-10 mb-3"
          style={{ color: '#1565c0' }}
        >
          {block.text}
        </h2>
      );

    case 'subheading':
      return (
        <h3 key={i} className="text-base md:text-lg font-bold text-slate-800 mt-6 mb-2">
          {block.text}
        </h3>
      );

    case 'text':
      return (
        <p key={i} className="text-slate-600 leading-relaxed mb-4">
          {block.text}
        </p>
      );

    case 'list':
      return (
        <ul key={i} className="mb-5 space-y-2 pl-1">
          {block.items.map((item, li) => (
            <li key={li} className="flex gap-3 text-slate-600 leading-relaxed">
              <span className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#1565c0' }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case 'image':
      return (
        <div key={i} className="my-8 rounded-xl overflow-hidden">
          <img
            src={block.src}
            alt={block.alt}
            className="w-full object-cover rounded-xl"
            style={{ maxHeight: '420px' }}
            loading="lazy"
          />
          {block.caption && (
            <p className="text-center text-xs text-slate-400 mt-2 italic">{block.caption}</p>
          )}
        </div>
      );

    case 'cta_inline':
      return (
        <div
          key={i}
          className="my-10 rounded-2xl p-8 md:p-10 text-center"
          style={{ background: 'linear-gradient(135deg, #0D0F1E 0%, #1A2332 100%)' }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3">
            Agnus Media
          </p>
          <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
            {block.title}
          </h3>
          <p className="text-slate-400 text-sm mb-6 max-w-md mx-auto">{block.subtitle}</p>
          <button
            onClick={() => window.open('https://calendly.com/agnusmedia/introduction-call', '_blank')}
            className="nalu-button-gradient px-7 py-3 rounded-full font-semibold text-white neon-glow hover-lift shadow-lg"
          >
            {block.cta || "Book a Free Strategy Call"}
          </button>
        </div>
      );

    case 'faqs':
      return (
        <div key={i} className="mt-12 mb-4">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-6">FAQs</h2>
          <div className="space-y-6">
            {block.items.map((faq, fi) => (
              <div key={fi} className="border-b border-slate-100 pb-5">
                <h3 className="font-bold text-slate-800 mb-2 text-base">{faq.q}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
}

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const blog = blogs.find(b => b.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!blog) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-500 text-lg mb-4">Article not found.</p>
          <button
            onClick={() => navigate('/resources')}
            className="nalu-button-gradient px-6 py-2 rounded-full text-white font-semibold"
          >
            Back to Resources
          </button>
        </div>
      </div>
    );
  }

  const related = blogs.filter(b => b.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 text-sm text-slate-400 mb-5"
        >
          <Link to="/resources" className="hover:text-blue-500 transition-colors">Resources</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-500 line-clamp-1">{blog.title}</span>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <h1 className="text-2xl md:text-4xl font-bold text-slate-900 leading-snug mb-5">
            {blog.title}
          </h1>

          {/* Author / meta bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-full nalu-button-gradient flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                AM
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Agnus Media</p>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{blog.date || 'April 2026'}</span>
                  <span>·</span>
                  <BookOpen className="w-3 h-3" />
                  <span>{blog.readTime}</span>
                  <span>·</span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 font-medium">{blog.category}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Featured thumbnail */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <BlogThumbnail blog={blog} />
        </motion.div>

        {/* Article body */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {blog.content.map((block, i) => renderBlock(block, i, navigate))}
        </motion.article>

        {/* Back link */}
        <div className="mt-12 pt-8 border-t border-slate-100">
          <button
            onClick={() => navigate('/resources')}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-500 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Resources
          </button>
        </div>

        {/* Related posts */}
        {related.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Related posts</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((r, i) => (
                <motion.div
                  key={r.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  onClick={() => { navigate(`/resources/${r.slug}`); window.scrollTo(0, 0); }}
                  className="cursor-pointer group"
                >
                  <div
                    className="w-full h-28 rounded-xl overflow-hidden mb-3"
                    style={{ background: `linear-gradient(135deg, ${r.gradientFrom} 0%, ${r.gradientTo} 100%)` }}
                  >
                    <div className="h-full flex items-end p-4">
                      <p className="text-white font-bold text-sm leading-tight">
                        {r.thumbnailLine1}{' '}
                        <span className="nalu-heading-gradient">{r.thumbnailLine2}</span>{' '}
                        {r.thumbnailLine3}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-500 transition-colors leading-snug">
                    {r.title}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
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
