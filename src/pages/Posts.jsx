import React, { useContext, useEffect } from "react";
import { PostContext } from "../context/PostContext";
import PostList from "../components/PostList";

function Posts() {
  const { posts, loading, error, fetchPosts } = useContext(PostContext);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Failed to fetch posts.</p>;
  if (!posts.length) return <p>No posts available.</p>;

  return <PostList posts={posts} />;
}

export default Posts;
