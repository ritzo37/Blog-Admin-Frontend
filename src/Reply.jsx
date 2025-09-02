import styles from "./Reply.module.css";
function Reply({
  authorName,
  content,
  postUrl,
  setComments,
  commentId,
  replyId,
  pageNumber,
}) {
  async function handleDelete() {
    const token = JSON.parse(localStorage.getItem("token"));
    const url = postUrl + "comments/" + commentId + "/reply/" + replyId;
    await fetch(url, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const postData = await fetch(postUrl + "comments/" + pageNumber);
    const data = await postData.json();
    setComments(data);
  }
  return (
    <div className={styles.reply}>
      <p>Content : {content}</p>
      <p>Author : {authorName}</p>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
export default Reply;
