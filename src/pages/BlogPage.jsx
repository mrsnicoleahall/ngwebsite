
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { blogPosts, allCategories } from '@/data/blogPosts';

const BlogPage = () => {
  const { toast } = useToast();
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // Filter posts
  const filteredPosts = activeCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  // Pagination Logic
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setCurrentPage(1); // Reset to first page on category change
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Scroll to top of grid
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const handleSubscribe = () => {
    toast({
      title: "Subscription feature coming soon!",
      description: "Thanks for your interest! We'll enable this feature shortly.",
    });
  };

  return (
    <>
      <Helmet>
        <title>Blog - Remote Work Insights & Virtual Workplace Tips | NexGen</title>
        <meta name="description" content="Stay updated with the latest insights on virtual workplaces, remote work trends, productivity tips, and business growth strategies from NexGen experts." />
        <meta name="keywords" content="remote work blog, virtual office tips, workplace trends, productivity insights, business growth strategies, remote collaboration, team management" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Blog - Remote Work Insights | NexGen Virtual Workplace" />
        <meta property="og:description" content="Stay updated with the latest insights on virtual workplaces, remote work trends, productivity tips, and business growth strategies." />
        <meta property="og:url" content="https://nexgenworkplace.com/blog" />
        <meta property="og:image" content="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png" />
        <meta property="og:site_name" content="NexGen Virtual Workplace" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Blog - Remote Work Insights | NexGen" />
        <meta name="twitter:description" content="Latest insights on virtual workplaces, remote work trends, and productivity tips." />
        <meta name="twitter:image" content="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png" />

        {/* Canonical */}
        <link rel="canonical" href="https://nexgenworkplace.com/blog" />

        {/* RSS/Atom Feeds */}
        <link rel="alternate" type="application/rss+xml" title="NexGen Blog RSS" href="https://nexgenworkplace.com/rss.xml" />
        <link rel="alternate" type="application/atom+xml" title="NexGen Blog Atom" href="https://nexgenworkplace.com/atom.xml" />
        <link rel="alternate" type="application/json" title="NexGen Blog JSON Feed" href="https://nexgenworkplace.com/feed.json" />

        {/* JSON-LD Blog Schema */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": "NexGen Virtual Workplace Blog",
          "description": "Insights on remote work, virtual collaboration, and the future of work",
          "url": "https://nexgenworkplace.com/blog",
          "publisher": {
            "@type": "Organization",
            "name": "NexGen Virtual Workplace",
            "logo": {
              "@type": "ImageObject",
              "url": "https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png"
            }
          }
        })}</script>
      </Helmet>

      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-32">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-secondary/5" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
                Insights &{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                  Resources
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-8">
                Stay informed with the latest trends, tips, and insights from the world of virtual workplaces.
              </p>
              
              <div className="flex items-center justify-center gap-4">
                 <Link to="/blog/archive">
                    <Button variant="outline">View Archive</Button>
                 </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-slate-50 sticky top-20 z-40 shadow-sm/50 backdrop-blur-sm bg-slate-50/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {allCategories.map((category, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleCategoryClick(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeCategory === category
                      ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-20 min-h-[800px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Posts Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {currentPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-brand-primary/40 transition-all duration-300 hover:shadow-lg flex flex-col group"
                >
                  <Link to={`/blog/${post.slug}`} className="relative h-48 overflow-hidden block">
                    <img 
                      alt={post.title} 
                      src={post.image} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-brand-primary/90 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                        {post.category}
                      </span>
                    </div>
                  </Link>

                  <div className="p-6 flex flex-col flex-grow">
                    <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-brand-primary transition-colors">
                      <Link to={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-slate-600 mb-4 line-clamp-3 flex-grow text-sm leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-sm text-slate-500 mb-4 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-brand-primary font-medium bg-brand-primary/5 px-2 py-1 rounded">{post.readTime}</span>
                      <Link to={`/blog/${post.slug}`}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-brand-primary hover:text-orange-600 hover:bg-brand-primary/10 group/btn px-2"
                        >
                          Read More
                          <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <div className="flex gap-2 mx-4">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                    <button
                      key={number}
                      onClick={() => handlePageChange(number)}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                        currentPage === number
                          ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/25'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {number}
                    </button>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
            
            {totalPages > 1 && (
              <p className="text-center text-slate-400 text-sm mt-4">
                Page {currentPage} of {totalPages}
              </p>
            )}

          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                Stay Updated
              </h2>
              <p className="text-xl text-slate-600 mb-8">
                Subscribe to our newsletter for the latest insights and updates.
              </p>
              <Button
                size="lg"
                onClick={handleSubscribe}
                className="bg-brand-primary hover:bg-orange-600 text-white"
              >
                Subscribe Now
              </Button>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BlogPage;
