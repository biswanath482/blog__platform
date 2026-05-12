import "../styles/PostCard.css";
import CommentSection from "./CommentSection";

function PostCard({ post }) {
  return (
    <div className="post-card">
      <div className="post-header">
        <span className="author-name">{post.author?.name || "Anonymous"}</span>
      </div>

      <h2>{post.title}</h2>

      <p>{post.content}</p>

      <CommentSection postId={post._id} />
    </div>
  );
}

export default PostCard;
