import styles from "./Reply.module.css";
function Reply({ authorName, content, postUrl, replyId, setPost, commentId }) {
  async function handleDelete() {
    const token = JSON.parse(localStorage.getItem("token"));
    const url = postUrl + "/comments/" + commentId + "/reply/" + replyId;
    await fetch(url, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const postData = await fetch(postUrl);
    const data = await postData.json();
    setPost(data);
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
