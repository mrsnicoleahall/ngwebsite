
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Tag, ArrowRight, Calendar, User } from 'lucide-react';
import { blogPosts, allTags } from '@/data/blogPosts';
import { Button } from '@/components/ui/button';

const TagArchivePage = () => {
  const { tagName } = useParams();
  
  // Filter posts by tag
  const posts = blogPosts.filter(post => 
    post.tags.some(tag => tag.toLowerCase() === tagName.toLowerCase())
  );

  return (
    <>
      <Helmet>
        <title>{tagName} - Blog Tag Archive</title>
        <meta name="description" content={`Read articles about ${tagName} on the NexGen Workplace blog.`} />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Main Content */}
            <div className="lg:w-2/3">
              <div className="mb-10">
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                  <Link to="/blog" className="hover:text-brand-primary">Blog</Link>
                  <ArrowRight className="w-4 h-4" />
                  <span>Tags</span>
                  <ArrowRight className="w-4 h-4" />
                  <span className="text-slate-900 font-medium capitalize">{tagName}</span>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 flex items-center gap-3">
                  <Tag className="w-8 h-8 text-brand-primary" />
                  <span className="capitalize">{tagName}</span>
                  <span className="text-lg font-normal text-slate-500 ml-2">({posts.length} articles)</span>
                </h1>
              </div>

              {posts.length > 0 ? (
                <div className="space-y-8">
                  {posts.map((post, idx) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-all"
                    >
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="md:w-1/3 h-48 md:h-auto rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow flex flex-col justify-center">
                          <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                            <span className="bg-brand-primary/10 text-brand-primary px-2 py-1 rounded-full font-semibold">
                              {post.category}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(post.date).toLocaleDateString()}
                            </span>
                          </div>
                          
                          <h2 className="text-xl font-bold text-slate-900 mb-2">
                            <Link to={`/blog/${post.slug}`} className="hover:text-brand-primary transition-colors">
                              {post.title}
                            </Link>
                          </h2>
                          <p className="text-slate-600 text-sm line-clamp-2 mb-4">
                            {post.excerpt}
                          </p>
                          
                          <Link to={`/blog/${post.slug}`} className="inline-flex items-center text-sm font-semibold text-brand-primary hover:text-brand-primary/80">
                            Read Article <ArrowRight className="ml-1 w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">No posts found</h3>
                  <p className="text-slate-500 mb-6">We couldn't find any articles tagged with "{tagName}".</p>
                  <Link to="/blog">
                    <Button>Back to All Posts</Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 sticky top-24">
                <h3 className="font-bold text-slate-900 mb-4 text-lg">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {allTags.map(tag => (
                    <Link 
                      key={tag} 
                      to={`/blog/tag/${tag}`}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        tag.toLowerCase() === tagName.toLowerCase()
                          ? 'bg-brand-primary text-white shadow-md'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
                
                <div className="mt-8 pt-8 border-t border-slate-100">
                  <Link to="/blog/archive" className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors group">
                    <span className="font-medium text-slate-700">View Archive</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-primary transition-colors" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default TagArchivePage;
