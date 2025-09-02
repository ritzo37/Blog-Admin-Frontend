import { useState } from "react";
import styles from "./AddPost.module.css";
let postUrl = "http://localhost:3000/author/posts/";
import { useNavigate } from "react-router-dom";
const token = JSON.parse(localStorage.getItem("token"));
export default function AddPost() {
  let navigate = useNavigate();
  const [title, setTitle] = useState();
  const [content, setContent] = useState();
  async function handleSubmit(e) {
    e.preventDefault();
    await fetch(postUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, content }),
    });
    navigate("/posts");
  }
  return (
    <>
      <h1 className={styles.heading}>Add Post :</h1>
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
        <textarea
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
