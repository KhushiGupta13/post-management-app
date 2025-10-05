import React from "react";
import PostCard from "./PostCard";

function PostList({ posts }) {
  return (
    <div style={{ display: "grid", gap: "10px", padding: "20px" }}>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default PostList;
