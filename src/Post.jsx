import { useNavigate } from "react-router-dom";
import styles from "./Post.module.css";
let postUrl = "http://localhost:3000/author/posts/";
function Post({ postId, title, authorName, setPosts, posts, published }) {
  let navigate = useNavigate();

  function expandPost() {
    const navigateUrl = `/posts/${postId}`;
    navigate(navigateUrl);
  }

  function editPost() {
    const navigateUrl = `/posts/edit/` + postId;
    navigate(navigateUrl);
  }

  async function deletePost() {
    const token = JSON.parse(localStorage.getItem("token"));
    await fetch(postUrl + postId, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const newPosts = posts.filter((currPost) => currPost.postId !== postId);
    setPosts(newPosts);
  }

  async function handlePublish() {
    const token = JSON.parse(localStorage.getItem("token"));
    await fetch(postUrl + postId + "/publishToggle", {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const newPosts = posts.map((currPost) => {
      if (currPost.postId === postId) {
        return {
          ...currPost,
          published: !published,
        };
      } else {
        return currPost;
      }
    });
    setPosts(newPosts);
  }

  return (
    <>
      <div className={styles.postContainer}>
        <p>Title : {title}</p>
        <p>Author : {authorName}</p>
        <button onClick={expandPost} className={styles.button}>
          View More
        </button>
        <button onClick={editPost} className={styles.button}>
          Edit Post
        </button>
        <button onClick={deletePost} className={styles.button}>
          Delete
        </button>
        <button className={styles.button} onClick={handlePublish}>
          {published ? "Unpublish" : "Publish"}
        </button>
      </div>
    </>
  );
}

export default Post;
