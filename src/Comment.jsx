import Reply from "./Reply";
import styles from "./Comment.module.css";
function Comment({
  commentId,
  commentContent,
  author,
  upvotes,
  downvotes,
  replies,
  postUrl,
  setComments,
  setTotalComments,
  pageNumber,
}) {
  const token = JSON.parse(localStorage.getItem("token"));
  async function handleUpvote() {}
  async function handleDownvote() {}
  async function handleDelete() {
    const url = postUrl + "comments/" + commentId;
    await fetch(url, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const newCommentsData = postUrl + "comments/" + pageNumber;
    const res = await fetch(newCommentsData);
    const data = await res.json();
    setComments(data);
    setTotalComments((prev) => {
      return prev - 1;
    });
  }
  return (
    <div className={styles.commentContainer}>
      <p className={styles.commentContent}>{commentContent}</p>
      <p>Author : {author}</p>
      <div className={styles.upvoteDownvoteContainer}>
        <button className={styles.upvoteBtn} onClick={handleUpvote}>
          Upvotes : {upvotes}
        </button>
        <button className={styles.downvoteBtn} onClick={handleDownvote}>
          Downvotes : {downvotes}
        </button>
        <button className={styles.deleteBtn} onClick={handleDelete}>
          Delete
        </button>
      </div>
      <div className={styles.replyContainer}>
        <h1>Replies : </h1>
        {replies.map((currReply) => {
          return (
            <Reply
              key={currReply.cid}
              authorName={currReply.user.name}
              content={currReply.content}
              postUrl={postUrl}
              commentId={commentId}
              replyId={currReply.cid}
              setComments={setComments}
              pageNumber={pageNumber}
            ></Reply>
          );
        })}
      </div>
    </div>
  );
}
export default Comment;
