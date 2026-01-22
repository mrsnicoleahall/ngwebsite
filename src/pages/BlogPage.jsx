
import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, ChevronLeft, ChevronRight, Tag, Archive, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { blogPosts } from '@/data/blogPosts';

const BlogPage = () => {
  const [activeTag, setActiveTag] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // Get all unique tags (lowercase, sorted)
  const allTags = useMemo(() => {
    const tags = new Set();
    blogPosts.forEach(post => {
      post.tags.forEach(tag => tags.add(tag.toLowerCase()));
    });
    return Array.from(tags).sort();
  }, []);

  // Filter posts by tag and search
  const filteredPosts = useMemo(() => {
    let posts = blogPosts;

    // Filter by tag
    if (activeTag) {
      posts = posts.filter(post =>
        post.tags.some(t => t.toLowerCase() === activeTag)
      );
    }

    // Filter by search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      posts = posts.filter(post =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some(t => t.toLowerCase().includes(query))
      );
    }

    return posts;
  }, [activeTag, searchQuery]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  const handleTagClick = (tag) => {
    setActiveTag(activeTag === tag ? null : tag);
    setCurrentPage(1);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setActiveTag(null);
    setSearchQuery('');
    setCurrentPage(1);
  };

  const hasActiveFilters = activeTag || searchQuery;

  return (
    <>
      <Helmet>
        <title>Blog - Remote Work Insights & Virtual Workplace Tips | NexGen</title>
        <meta name="description" content="Stay updated with the latest insights on virtual workplaces, remote work trends, productivity tips, and business growth strategies from NexGen experts." />
        <meta name="keywords" content="remote work blog, virtual office tips, workplace trends, productivity insights, business growth strategies, remote collaboration, team management" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Blog - Remote Work Insights | NexGen Virtual Workplace" />
        <meta property="og:description" content="Stay updated with the latest insights on virtual workplaces, remote work trends, productivity tips, and business growth strategies." />
        <meta property="og:url" content="https://nexgenworkplace.com/blog" />
        <meta property="og:image" content="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png" />
        <meta property="og:site_name" content="NexGen Virtual Workplace" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Blog - Remote Work Insights | NexGen" />
        <meta name="twitter:description" content="Latest insights on virtual workplaces, remote work trends, and productivity tips." />
        <meta name="twitter:image" content="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png" />
        <link rel="canonical" href="https://nexgenworkplace.com/blog" />
        <link rel="alternate" type="application/rss+xml" title="NexGen Blog RSS" href="https://nexgenworkplace.com/rss.xml" />
        <link rel="alternate" type="application/atom+xml" title="NexGen Blog Atom" href="https://nexgenworkplace.com/atom.xml" />
        <link rel="alternate" type="application/json" title="NexGen Blog JSON Feed" href="https://nexgenworkplace.com/feed.json" />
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

      <div className="bg-white min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 lg:py-20">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-secondary/5" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
                Insights &{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                  Resources
                </span>
              </h1>
              <p className="text-lg text-slate-600">
                Stay informed with the latest trends, tips, and insights from the world of virtual workplaces.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Content with Sidebar */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-8">

              {/* Sidebar */}
              <aside className="lg:w-72 flex-shrink-0">
                <div className="lg:sticky lg:top-24 space-y-6">

                  {/* Search */}
                  <div className="bg-white rounded-xl border border-slate-200 p-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input
                        type="text"
                        placeholder="Search articles..."
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="pl-10 bg-slate-50 border-slate-200"
                      />
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="bg-white rounded-xl border border-slate-200 p-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Tag className="h-4 w-4 text-brand-primary" />
                      <h3 className="font-semibold text-slate-900">Tags</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {allTags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => handleTagClick(tag)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                            activeTag === tag
                              ? 'bg-brand-primary text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Archive Link */}
                  <Link
                    to="/blog/archive"
                    className="flex items-center gap-3 bg-white rounded-xl border border-slate-200 p-4 hover:border-brand-primary/40 hover:bg-brand-primary/5 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                      <Archive className="h-5 w-5 text-brand-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 group-hover:text-brand-primary transition-colors">
                        View Archive
                      </p>
                      <p className="text-xs text-slate-500">
                        Browse all {blogPosts.length} articles
                      </p>
                    </div>
                  </Link>

                </div>
              </aside>

              {/* Main Content */}
              <div className="flex-1 min-w-0">

                {/* Active Filters */}
                {hasActiveFilters && (
                  <div className="flex items-center gap-2 mb-6 flex-wrap">
                    <span className="text-sm text-slate-500">Filters:</span>
                    {activeTag && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full text-sm">
                        <Tag className="h-3 w-3" />
                        {activeTag}
                      </span>
                    )}
                    {searchQuery && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full text-sm">
                        <Search className="h-3 w-3" />
                        "{searchQuery}"
                      </span>
                    )}
                    <button
                      onClick={clearFilters}
                      className="text-sm text-slate-500 hover:text-brand-primary transition-colors underline"
                    >
                      Clear all
                    </button>
                  </div>
                )}

                {/* Results count */}
                <p className="text-sm text-slate-500 mb-6">
                  {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'} found
                </p>

                {/* Posts Grid */}
                {currentPosts.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {currentPosts.map((post, index) => (
                      <motion.article
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-brand-primary/40 transition-all duration-300 hover:shadow-lg flex flex-col group"
                      >
                        <Link to={`/blog/${post.slug}`} className="relative h-44 overflow-hidden block">
                          <img
                            alt={post.title}
                            src={post.image}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </Link>

                        <div className="p-5 flex flex-col flex-grow">
                          <h2 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-brand-primary transition-colors">
                            <Link to={`/blog/${post.slug}`}>
                              {post.title}
                            </Link>
                          </h2>

                          <p className="text-slate-600 mb-4 line-clamp-2 flex-grow text-sm leading-relaxed">
                            {post.excerpt}
                          </p>

                          {/* Post Tags */}
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {post.tags.slice(0, 3).map((tag) => (
                              <Link
                                key={tag}
                                to={`/blog/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`}
                                className="text-xs px-2 py-0.5 bg-slate-100 text-slate-500 rounded hover:bg-brand-primary/10 hover:text-brand-primary transition-colors"
                              >
                                {tag.toLowerCase()}
                              </Link>
                            ))}
                          </div>

                          <div className="flex items-center justify-between text-sm text-slate-500 pt-4 border-t border-slate-100">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5" />
                              <span className="text-xs">{new Date(post.date).toLocaleDateString()}</span>
                            </div>
                            <Link
                              to={`/blog/${post.slug}`}
                              className="text-brand-primary hover:text-orange-600 font-medium text-xs flex items-center gap-1 group/link"
                            >
                              Read
                              <ArrowRight className="h-3 w-3 group-hover/link:translate-x-0.5 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="h-8 w-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 mb-2">No articles found</h3>
                    <p className="text-slate-500 mb-4">Try adjusting your filters or search query</p>
                    <Button variant="outline" onClick={clearFilters}>
                      Clear filters
                    </Button>
                  </div>
                )}

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="h-9 w-9"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <div className="flex gap-1.5 mx-2">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                        <button
                          key={number}
                          onClick={() => handlePageChange(number)}
                          className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                            currentPage === number
                              ? 'bg-brand-primary text-white shadow-md'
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
                      className="h-9 w-9"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}

                {totalPages > 1 && (
                  <p className="text-center text-slate-400 text-sm mt-3">
                    Page {currentPage} of {totalPages}
                  </p>
                )}

              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BlogPage;
