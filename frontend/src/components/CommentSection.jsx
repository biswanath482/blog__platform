import { useEffect, useState } from "react";
import API from "../api";

import "../styles/Comment.css";

function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const fetchComments = async () => {
    const res = await API.get(`/comments/${postId}`);
    setComments(res.data);
  };

  const addComment = async () => {
    if (!text) return;

    await API.post("/comments", {
      text,
      postId,
    });

    setText("");
    fetchComments();
  };

  useEffect(() => {
    fetchComments();
  }, []);

  return (
    <div className="comment-wrapper">
      <div className="comment-input-box">
        <input
          type="text"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addComment}>Send</button>
      </div>

      <div className="comments-list">
        {comments.map((comment) => (
          <div className="single-comment" key={comment._id}>
            <h4>{comment.user?.name}</h4>
            <p>{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CommentSection;
