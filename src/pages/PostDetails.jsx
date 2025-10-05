import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { PostContext } from "../context/PostContext";

function PostDetails() {
  const { id } = useParams();
  const { posts } = useContext(PostContext);

  const post = posts.find(p => p.id === parseInt(id));

  if (!post) return <p>Post not found!</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  );
}

export default PostDetails;
