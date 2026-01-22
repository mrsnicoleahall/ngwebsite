
import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight, Archive } from 'lucide-react';
import { blogPosts } from '@/data/blogPosts';

const BlogArchivePage = () => {
  // Group posts by Year -> Month
  const archive = blogPosts.reduce((acc, post) => {
    const date = new Date(post.date);
    const year = date.getFullYear();
    const month = date.toLocaleString('default', { month: 'long' });

    if (!acc[year]) acc[year] = {};
    if (!acc[year][month]) acc[year][month] = [];

    acc[year][month].push(post);
    return acc;
  }, {});

  // Sort years descending
  const years = Object.keys(archive).sort((a, b) => b - a);

  return (
    <>
      <Helmet>
        <title>Blog Archive - NexGen Workplace</title>
        <meta name="description" content="Browse our complete history of blog posts, insights, and updates organized by date." />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 mb-6">
                <Archive className="w-8 h-8 text-brand-primary" />
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-4">Blog Archive</h1>
              <p className="text-lg text-slate-600">Explore our collection of articles throughout the years.</p>
            </motion.div>
          </div>

          <div className="space-y-12">
            {years.map((year, yearIndex) => (
              <motion.div 
                key={year}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: yearIndex * 0.1 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
              >
                <div className="bg-slate-900 px-8 py-4">
                  <h2 className="text-2xl font-bold text-white">{year}</h2>
                </div>
                
                <div className="p-8 space-y-8">
                  {Object.keys(archive[year]).map((month) => (
                    <div key={month} className="border-l-2 border-slate-100 pl-6 ml-2">
                      <h3 className="text-lg font-bold text-brand-primary mb-4 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {month}
                        <span className="ml-2 text-xs font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                          {archive[year][month].length} posts
                        </span>
                      </h3>
                      
                      <div className="space-y-4">
                        {archive[year][month].map((post) => (
                          <Link 
                            key={post.id} 
                            to={`/blog/${post.slug}`}
                            className="group flex items-start justify-between gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors"
                          >
                            <div>
                              <h4 className="font-semibold text-slate-900 group-hover:text-brand-primary transition-colors">
                                {post.title}
                              </h4>
                              <p className="text-sm text-slate-500 mt-1 line-clamp-1">{post.excerpt}</p>
                            </div>
                            <div className="hidden sm:block text-xs text-slate-400 whitespace-nowrap mt-1">
                              {new Date(post.date).getDate()} {month.slice(0, 3)}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogArchivePage;
