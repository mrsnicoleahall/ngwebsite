/**
 * Ghost CMS Hook
 * Provides access to blog posts from Ghost CMS
 * Posts are fetched at build time and included in the static data
 */

import { useState, useEffect, useMemo } from 'react';
import { blogPosts, getPostBySlug, getPostsByTag, getPostsByCategory, getRecentPosts, getAllTags, getAllCategories } from '../data/blogPosts';

/**
 * Hook to access all blog posts with filtering and pagination
 */
export function useGhostPosts({
  category = null,
  tag = null,
  limit = 10,
  page = 1
} = {}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate async loading for consistent UX
    const timer = setTimeout(() => setIsLoading(false), 100);
    return () => clearTimeout(timer);
  }, []);

  const filteredPosts = useMemo(() => {
    let posts = [...blogPosts];

    if (category) {
      posts = posts.filter(post =>
        post.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (tag) {
      posts = posts.filter(post =>
        post.tags.some(t => t.toLowerCase() === tag.toLowerCase())
      );
    }

    // Sort by date descending
    posts.sort((a, b) => new Date(b.date) - new Date(a.date));

    return posts;
  }, [category, tag]);

  const paginatedPosts = useMemo(() => {
    const start = (page - 1) * limit;
    return filteredPosts.slice(start, start + limit);
  }, [filteredPosts, page, limit]);

  const totalPages = Math.ceil(filteredPosts.length / limit);

  return {
    posts: paginatedPosts,
    allPosts: filteredPosts,
    totalPosts: filteredPosts.length,
    totalPages,
    currentPage: page,
    isLoading,
    hasMore: page < totalPages
  };
}

/**
 * Hook to get a single post by slug
 */
export function useGhostPost(slug) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 100);
    return () => clearTimeout(timer);
  }, [slug]);

  const post = useMemo(() => getPostBySlug(slug), [slug]);

  // Get previous and next posts for navigation
  const { prevPost, nextPost } = useMemo(() => {
    if (!post) return { prevPost: null, nextPost: null };

    const sortedPosts = [...blogPosts].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
    const currentIndex = sortedPosts.findIndex(p => p.slug === slug);

    return {
      prevPost: currentIndex > 0 ? sortedPosts[currentIndex - 1] : null,
      nextPost: currentIndex < sortedPosts.length - 1 ? sortedPosts[currentIndex + 1] : null
    };
  }, [post, slug]);

  // Get related posts (same category or tags)
  const relatedPosts = useMemo(() => {
    if (!post) return [];

    return blogPosts
      .filter(p =>
        p.slug !== slug &&
        (p.category === post.category ||
          p.tags.some(t => post.tags.includes(t)))
      )
      .slice(0, 3);
  }, [post, slug]);

  return {
    post,
    prevPost,
    nextPost,
    relatedPosts,
    isLoading,
    notFound: !isLoading && !post
  };
}

/**
 * Hook to get all available tags
 */
export function useGhostTags() {
  const tags = useMemo(() => getAllTags(), []);
  return { tags };
}

/**
 * Hook to get all available categories
 */
export function useGhostCategories() {
  const categories = useMemo(() => getAllCategories(), []);
  return { categories };
}

/**
 * Hook to get recent posts
 */
export function useRecentPosts(limit = 5) {
  const posts = useMemo(() => getRecentPosts(limit), [limit]);
  return { posts };
}

export default useGhostPosts;
