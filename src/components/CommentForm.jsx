import { useState } from "react";

function CommentForm({ onAddComment }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) return;

    onAddComment({
      id: Date.now(),
      name,
      text: comment,
    });

    setName("");
    setComment("");
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="comment-input"
      />

      <textarea
        placeholder="Your comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
        className="comment-textarea"
      />

      <button type="submit" className="comment-button">
        Submit
      </button>
    </form>
  );
}

export default CommentForm;