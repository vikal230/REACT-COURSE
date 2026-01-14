import { useContext, useEffect, useState } from "react";
import Post from "./Post";
import { PostList as PostListData } from "../store/post-list-store";
import WelcomeMessage from "./WelcomeMessage";
import { useLoaderData } from "react-router-dom";
// import LoadingSpinner from "./LoadingSpinner";

const PostList = () => {
  // const { postList, /*fetching*/ } = useContext(PostListData);
  const postList = useLoaderData();

  return (
    <>
      {/* {fetching && <LoadingSpinner />} */}
      {/*!fetching &&*/ postList.length === 0 && <WelcomeMessage />}
      {
        /*!fetching &&*/ postList.map((post) => (
          <Post key={post.id} post={post} />
        ))
      }
    </>
  );
};

// export const postLoader = async () => {
//   const res = await fetch("https://dummyjson.com/posts");
//   const data = await res.json();
//   return data.posts;
// };

export const postLoader = () => {
  return fetch("https://dummyjson.com/posts")
    .then((res) => res.json())
    .then((data) => {

      const fixedPosts = data.posts.map((p) => ({
        ...p,
        reactions: p.reactions.likes + p.reactions.dislikes,
      }));
     return fixedPosts;
    });
};

export default PostList;
