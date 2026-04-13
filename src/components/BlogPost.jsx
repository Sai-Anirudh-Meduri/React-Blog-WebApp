import React, { useState } from "react";
import { Link } from "react-router-dom";

function BlogPost({ post }) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  
  const [comments, setComments] = useState([
    { id: 1, text: "Great post!" },
    { id: 2, text: "Thanks for sharing!" },
  ]);
  const [newComment, setNewComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, { id: Date.now(), text: newComment }]);
    setNewComment("");
  };

  const toggleLike = () => {
    if (liked) {
      setLikes(likes - 1);
      setLiked(false);
    } else {
      setLikes(likes + 1);
      setLiked(true);
    }
  };

  return (
    <div className="blog-post">
      <h2>
        <Link to={`/post/${post.id}`}>{post.title}</Link>
      </h2>
      <p className="meta">
        Author: {post.author} <br />
        Date: {post.date}
      </p>
      <p>{post.content}</p>
      
      <button className={`like-button ${liked ? "liked" : ""}`} onClick={toggleLike}>
        ❤️ {likes} Like{likes !== 1 ? "s" : ""}
      </button>

      <div className="comments">
        <h3>Comments</h3>
        <ul>
          {comments.map((c) => (
            <li key={c.id}>{c.text}</li>
          ))}
        </ul>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default BlogPost;