import { useEffect, useState } from "react";
import Comment from "./Comment";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
let postUrl = "http://localhost:3000/author/posts";
import styles from "./ExpandedPost.module.css";
import Pagination from "./Pagination";
function ExpandedPost() {
  let params = useParams();
  let navigate = useNavigate();
  const [post, setPost] = useState();
  const [state, setState] = useState("loading");
  const [totalComments, setTotalComments] = useState();
  const [pageNumber, setPageNumber] = useState(1);
  const [comments, setComments] = useState();
  const postId = params.postId;
  function getFormattedDate(oldDate) {
    let newDate = "";
    for (let i = 0; i < oldDate.length; i++) {
      if (oldDate[i] === "T") break;
      newDate += oldDate[i];
    }
    return newDate;
  }
  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token"));
    const getData = async function () {
      const responseForPostData = await fetch(postUrl + `/${postId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const resopnseForCommentsOnPost = await fetch(
        `http://localhost:3000/posts/${postId}/comments/${pageNumber}`
      );
      const responseForTotalComments = await fetch(
        `http://localhost:3000/posts/${postId}/comments/total`
      );
      if (responseForPostData.status === 401) {
        navigate("/log-in");
      }
      const postData = await responseForPostData.json();
      const commentsData = await resopnseForCommentsOnPost.json();
      const totalComments = await responseForTotalComments.json();
      setPost(postData);
      setTotalComments(totalComments);
      setComments(commentsData);
      setState("loaded");
    };
    getData();
  }, [pageNumber, navigate, postId]);

  if (state === "loading") {
    return <h1>Loading....</h1>;
  } else {
    return (
      <div className={styles.postContainer}>
        <div className={styles.headingPost}>
          <p className={styles.title}>Title : {post.title}</p>
          <div className="rightContainer">
            {" "}
            <p className={styles.author}>Author :{post.author.name}</p>
            <p className={styles.createdDate}>
              Created At: {getFormattedDate(post.createdAt)}
            </p>
            <p className={styles.updatedDate}>
              Last Updated: {getFormattedDate(post.updatedAt)}
            </p>
          </div>
        </div>{" "}
        <p className={styles.content}>{post.content}</p>
        <h1 className={styles.commentsHeading}>Comments :</h1>
        <div className={styles.commentsContainer}>
          {comments.length > 0 &&
            comments.map((currComment) => {
              return (
                <Comment
                  key={currComment.cid}
                  commentContent={currComment.content}
                  author={currComment.user.name}
                  upvotes={currComment.upvotes.length}
                  downvotes={currComment.downvotes.length}
                  commentId={currComment.cid}
                  postId={post.postId}
                  replies={currComment.replies}
                  postUrl={`http://localhost:3000/posts/${postId}/`}
                  setTotalComments={setTotalComments}
                  setComments={setComments}
                  pageNumber={pageNumber}
                ></Comment>
              );
            })}
        </div>
        <Pagination
          pageNumber={pageNumber}
          setPageNumber={setPageNumber}
          totalComments={totalComments}
        ></Pagination>
      </div>
    );
  }
}

export default ExpandedPost;
