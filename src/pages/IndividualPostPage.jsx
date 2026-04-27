import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function IndividualPostPage() {
  const { id } = useParams();
  const { user: authUser } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]);

  const [commentText, setCommentText] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);

        const postRes = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`
        );
        const postData = await postRes.json();
        setPost(postData);

        const userRes = await fetch(
          `https://jsonplaceholder.typicode.com/users/${postData.userId}`
        );
        const userData = await userRes.json();
        setUser(userData);

        const commentRes = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}/comments`
        );
        const commentData = await commentRes.json();
        setComments(commentData);

        setLoading(false);
      } catch (err) {
        setError("Failed to load data");
        setLoading(false);
      }
    };

    fetchAll();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!commentText.trim()) return;

    const newComment = {
      postId: id,
      name: authUser.username,
      body: commentText,
    };

    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newComment),
        }
      );

      const data = await res.json();

      setComments([...comments, data]);

      setCommentText("");
    } catch (err) {
      console.error("Failed to post comment");
    }
  };

  if (loading) return <p>Loading post...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="individual-post">
      <h2>{post.title}</h2>

      <p className="meta">
        By <strong>{user?.name}</strong> ({user?.email})
      </p>

      <p>{post.body}</p>

      <hr />

      <h3>Comments</h3>

      {comments.length === 0 ? (
        <p>No comments yet. Be the first to comment!</p>
      ) : (
        comments.map((c) => (
          <div key={c.id} className="individual-comment">
            <p><strong>{c.name}</strong></p>
            <p>{c.body}</p>
          </div>
        ))
      )}

      {authUser ? (
        <form onSubmit={handleSubmit} className="comment-form">
          <input
            type="text"
            value={authUser.username}
            disabled
          />

          <textarea
            placeholder="Your comment"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            required
          />

          <button type="submit">Add Comment</button>
        </form>
      ) : (
        <p>PLEASE LOG IN TO LEAVE A COMMENT!</p>
      )}
    </div>
  );
}

export default IndividualPostPage;