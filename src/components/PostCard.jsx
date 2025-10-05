import React from "react";
import { useNavigate } from "react-router-dom";

function PostCard({ post }) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        cursor: "pointer",
        borderRadius: "5px"
      }}
      onClick={() => navigate(`/posts/${post.id}`)}
    >
      <h3>{post.title}</h3>
      <p>{post.body.slice(0, 50)}...</p>
      <button>Read More →</button>
    </div>
  );
}

export default PostCard;
