
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft, Tag, Share2, Clock, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { blogPosts } from '@/data/blogPosts';
import { getBlogPostSchema, getBreadcrumbSchema } from '@/lib/seo';
import NotFoundPage from './NotFoundPage';

const SITE_URL = 'https://nexgenworkplace.com';

const BlogPostPage = () => {
  const { slug } = useParams();
  const { toast } = useToast();
  const navigate = useNavigate();

  const postIndex = blogPosts.findIndex(p => p.slug === slug);
  const post = blogPosts[postIndex];

  if (!post) {
    return <NotFoundPage />;
  }

  const prevPost = postIndex > 0 ? blogPosts[postIndex - 1] : null;
  const nextPost = postIndex < blogPosts.length - 1 ? blogPosts[postIndex + 1] : null;

  // Generate structured data
  const blogPostSchema = getBlogPostSchema(post);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: post.title }
  ]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copied!",
      description: "Post URL has been copied to your clipboard.",
    });
  };

  // Use post-specific meta or fallback to defaults
  const metaTitle = post.metaTitle || post.title;
  const metaDescription = post.metaDescription || post.excerpt;
  const ogTitle = post.ogTitle || post.title;
  const ogDescription = post.ogDescription || post.excerpt;
  const ogImage = post.ogImage || post.image;
  const twitterTitle = post.twitterTitle || post.title;
  const twitterDescription = post.twitterDescription || post.excerpt;
  const twitterImage = post.twitterImage || post.image;

  return (
    <>
      <Helmet>
        <title>{metaTitle} | NexGen Virtual Workplace Blog</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={post.tags?.join(', ')} />
        <meta name="author" content={post.author} />
        <meta name="article:published_time" content={post.date} />
        <meta name="article:modified_time" content={post.updatedAt || post.date} />
        <meta name="article:section" content={post.category} />
        {post.tags?.map(tag => <meta key={tag} name="article:tag" content={tag} />)}

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:url" content={`${SITE_URL}/blog/${post.slug}`} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="NexGen Virtual Workplace" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={twitterTitle} />
        <meta name="twitter:description" content={twitterDescription} />
        <meta name="twitter:image" content={twitterImage} />

        {/* Canonical */}
        <link rel="canonical" href={`${SITE_URL}/blog/${post.slug}`} />

        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">{JSON.stringify(blogPostSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen bg-white pb-20">
        {/* Header / Breadcrumb */}
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
              <Link to="/" className="hover:text-brand-primary transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link to="/blog" className="hover:text-brand-primary transition-colors">Blog</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-slate-900 font-medium truncate max-w-[200px]">{post.title}</span>
            </div>
            
            <Link to="/blog" className="inline-flex items-center text-sm font-medium text-brand-primary hover:text-brand-primary/80 transition-colors mb-6 group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Blog
            </Link>

            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-slate-500 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center">
                  <User className="w-4 h-4 text-brand-primary" />
                </div>
                <span className="font-medium text-slate-900">{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleShare} className="ml-auto text-slate-500 hover:text-brand-primary">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-12">
           {/* Added margin top negative to pull it up slightly or just use standard spacing */}
        </div>
        <div className="w-full h-[400px] md:h-[500px] bg-slate-100 overflow-hidden relative">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
        </div>

        {/* Content */}
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div 
            className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-600 prose-a:text-brand-primary hover:prose-a:text-brand-primary/80"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Tag className="w-4 h-4" /> Related Topics:
            </h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <Link 
                  key={tag} 
                  to={`/blog/tag/${tag}`}
                  className="px-3 py-1 bg-slate-100 hover:bg-brand-primary/10 hover:text-brand-primary text-slate-600 rounded-full text-sm font-medium transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </article>

        {/* Navigation */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {prevPost ? (
              <Link to={`/blog/${prevPost.slug}`} className="group p-6 rounded-xl border border-slate-200 hover:border-brand-primary/30 hover:bg-slate-50 transition-all text-left">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Previous Post</span>
                <h4 className="font-bold text-slate-900 group-hover:text-brand-primary transition-colors line-clamp-2">{prevPost.title}</h4>
              </Link>
            ) : <div />}
            
            {nextPost ? (
              <Link to={`/blog/${nextPost.slug}`} className="group p-6 rounded-xl border border-slate-200 hover:border-brand-primary/30 hover:bg-slate-50 transition-all text-right">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Next Post</span>
                <h4 className="font-bold text-slate-900 group-hover:text-brand-primary transition-colors line-clamp-2">{nextPost.title}</h4>
              </Link>
            ) : <div />}
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogPostPage;
