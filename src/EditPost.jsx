import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import styles from "./EditPost.module.css";
let postUrl = "http://localhost:3000/author/posts/";

export default function EditPost() {
  let params = useParams();
  let navigate = useNavigate();
  const token = JSON.parse(localStorage.getItem("token"));
  const [state, setState] = useState("Loading");
  const [title, setTitle] = useState();
  const [content, setContent] = useState();
  useEffect(() => {
    const fetchPosts = async function () {
      const res = await fetch(postUrl + params.postId, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setState("Loaded");
      setTitle(data.title);
      setContent(data.content);
    };
    fetchPosts();
  }, [params.postId, token]);
  async function handleSubmit(e) {
    e.preventDefault();
    await fetch(postUrl + params.postId, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, content }),
    });
    navigate("/posts");
  }
  if (state === "Loading") {
    return <h1>Loading</h1>;
  } else {
    return (
      <>
        <h1 className={styles.heading}>Edit Post</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label htmlFor="Title">Title</label>
          <input
            type="text"
            id="Title"
            value={title}
            className={styles.inputFields}
            required
            onChange={(e) => setTitle(e.target.value)}
          />
          <label htmlFor="Content">Content</label>
          <input
            type="text"
            id="content"
            value={content}
            required
            className={styles.inputFields}
            onChange={(e) => setContent(e.target.value)}
          />
          <button className={styles.button}>Submit</button>
        </form>
      </>
    );
  }
}
