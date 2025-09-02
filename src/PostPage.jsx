import Post from "./Post";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const postsUrl = "http://localhost:3000/author/posts";
import styles from "./PostPage.module.css";
function PostPage() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token"));
    const getPosts = async () => {
      const response = await fetch(postsUrl, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status === 401) {
        navigate("/log-in");
      }
      const data = await response.json();
      setPosts(data);
    };
    getPosts();
  }, [navigate]);
  function handleAddPost() {
    navigate("/posts/add");
  }
  return (
    <>
      <div className={styles.postsContainer}>
        {posts.map((currPost) => {
          return (
            <Post
              key={currPost.postId}
              title={currPost.title}
              authorName={currPost.author.name}
              postId={currPost.postId}
              setPosts={setPosts}
              posts={posts}
              published={currPost.published}
            ></Post>
          );
        })}
        <button className={styles.button} onClick={handleAddPost}>
          Add Post
        </button>
      </div>
    </>
  );
}
export default PostPage;
