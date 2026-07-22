import React, { useState } from 'react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';
import SectorWrapper from './SectorWrapper';
import { ArrowRight, ArrowLeft, Search, Calendar, Clock, BookOpen, Tag, Sparkles } from 'lucide-react';

export default function BlogTab() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Filter Categories
  const categories = ['All', 'Lead Generation', 'SEO', 'Paid Ads', 'Email Marketing', 'Industry Insights'];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToGrid = () => {
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full text-white bg-vx-black">
      {/* RENDER DYNAMIC POST DETAIL VIEW */}
      {selectedPost ? (
        <div className="animate-fade-in">
          <SectorWrapper id="blog-detail" bgType="black">
            <div className="max-w-3xl mx-auto space-y-6">
              {/* Back Button */}
              <button
                type="button"
                onClick={handleBackToGrid}
                className="inline-flex items-center gap-1.5 text-xs text-vx-grey-100 hover:text-vx-yellow transition-colors font-mono cursor-pointer mb-4 focus:outline-none"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to insights hub</span>
              </button>

              {/* Header Details */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono font-bold uppercase bg-vx-yellow/10 border border-vx-yellow/20 text-vx-yellow px-3 py-1 rounded-full">
                  {selectedPost.category}
                </span>

                <h1 className="text-2xl md:text-4xl font-extrabold font-display leading-tight text-white pt-2">
                  {selectedPost.title}
                </h1>

                {/* Meta details */}
                <div className="flex items-center gap-4 text-[10px] text-vx-grey-100 font-mono border-y border-vx-grey-300/10 py-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-vx-yellow" />
                    {selectedPost.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-vx-yellow" />
                    {selectedPost.readTime}
                  </span>
                  <span>•</span>
                  <span className="text-vx-yellow">Published by Vantyx Editorial</span>
                </div>
              </div>

              {/* Main Content Body */}
              <div className="text-xs md:text-sm text-vx-grey-100 leading-relaxed font-sans pt-4 space-y-4 whitespace-pre-line">
                {selectedPost.content}
              </div>

              {/* CTA at the bottom of the article */}
              <div className="bg-vx-black-soft border border-vx-grey-300/15 p-6 rounded-2xl mt-12 text-center space-y-4">
                <h4 className="text-sm font-bold text-white font-display">
                  Done Paying for Agencies Retainers?
                </h4>
                <p className="text-xs text-vx-grey-100 max-w-md mx-auto">
                  Let’s deploy a performance-guaranteed qualified lead-generation funnel tailored to your exact industry. No setup fees, no contracts.
                </p>
                <div className="pt-2">
                  <a
                    href="#booking-widget"
                    className="inline-flex items-center gap-1.5 bg-vx-yellow text-vx-black text-xs font-bold py-3 px-6 rounded-xl hover:bg-vx-yellow-dark transition-all shadow-md shadow-vx-yellow/5"
                  >
                    <span>Check Your Territory Eligibility</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </SectorWrapper>
        </div>
      ) : (
        /* RENDER POSTS GRID VIEW */
        <div>
          {/* Hero Intro */}
          <SectorWrapper id="blog-hero" bgType="black">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-1.5 bg-vx-yellow/15 border border-vx-yellow/30 px-3 py-1 rounded-full text-[10px] font-bold font-mono tracking-widest text-vx-yellow uppercase">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Vantyx Corporate Insights Hub</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold font-display text-white">
                Insights on Getting More <span className="text-vx-yellow">Qualified Leads</span>
              </h1>
              <p className="text-xs md:text-sm text-vx-grey-100 font-sans leading-relaxed">
                Explore verified strategies, local Ireland/UK conversion metrics, and technical guides on pay-per-lead optimization.
              </p>
            </div>
          </SectorWrapper>

          {/* Filter & Grid Hub */}
          <SectorWrapper id="blog-grid" bgType="soft">
            <div className="max-w-6xl mx-auto space-y-8">
              {/* Filter Controls Row */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-vx-grey-300/10 pb-6">
                {/* Categories Filter Tabs */}
                <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
                  {categories.map((cat) => {
                    const isActive = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`py-1.5 px-3 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-vx-yellow text-vx-black font-extrabold'
                            : 'bg-vx-black text-vx-grey-100 hover:text-white border border-vx-grey-300/10 hover:border-vx-grey-300/25'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* Real-time Search Input */}
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-vx-grey-100" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-vx-black border border-vx-grey-300/15 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-vx-grey-100 focus:outline-none focus:border-vx-yellow focus:ring-1 focus:ring-vx-yellow/20"
                  />
                </div>
              </div>

              {/* Grid elements */}
              {filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPosts.map((post) => (
                    <div
                      key={post.id}
                      onClick={() => handlePostClick(post)}
                      className="bg-vx-black border border-vx-grey-300/10 rounded-2xl overflow-hidden hover:border-vx-yellow/40 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
                    >
                      <div className="p-5 space-y-4">
                        {/* Tags */}
                        <div className="flex justify-between items-center text-[9px] font-mono">
                          <span className="bg-vx-yellow/10 border border-vx-yellow/20 text-vx-yellow px-2 py-0.5 rounded-md font-bold uppercase">
                            {post.category}
                          </span>
                          <span className="text-vx-grey-100">{post.readTime}</span>
                        </div>

                        {/* Title */}
                        <h3 className="font-bold text-xs md:text-sm text-white group-hover:text-vx-yellow transition-colors font-display line-clamp-2 leading-snug">
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-[11px] text-vx-grey-100 leading-relaxed font-sans line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Footer */}
                      <div className="px-5 pb-5 pt-3 border-t border-vx-grey-300/10 flex justify-between items-center text-[10px] font-mono text-vx-grey-100">
                        <span>{post.date}</span>
                        <span className="text-vx-yellow font-bold group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                          Read Post →
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Empty results block */
                <div className="text-center py-12 space-y-2 bg-vx-black rounded-2xl border border-vx-grey-300/10">
                  <p className="text-sm font-bold text-white">No insights matching search criteria</p>
                  <p className="text-xs text-vx-grey-100">Try searching for other terms like "construct", "meta", or "Ireland".</p>
                  <button
                    onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                    className="text-xs text-vx-yellow hover:underline mt-2 inline-block font-mono"
                  >
                    Reset all filters
                  </button>
                </div>
              )}
            </div>
          </SectorWrapper>
        </div>
      )}
    </div>
  );
}
