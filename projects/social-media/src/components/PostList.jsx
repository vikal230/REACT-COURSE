import { useContext, useEffect, useState } from "react";
import Post from "./Post";
import { PostList as PostListData } from "../store/post-list-store";
import WelcomeMessage from "./WelcomeMessage";
import LoadingSpinner from "./LoadingSpinner";

const PostList = () => {
  const { postList, addIntialPosts } = useContext(PostListData);
  const [fetching, setfetching] = useState(false);
  
  useEffect(() => {
    setfetching(true);
    const controller = new AbortController();
    const signal = controller.signal;

    fetch("https://dummyjson.com/posts", { signal })
      .then((res) => res.json())
      .then((data) => {
        // 👉 reactions ko single number me convert kiya
        const fixedPosts = data.posts.map((p) => ({
          ...p,
          reactions: p.reactions.likes + p.reactions.dislikes,
        }));
        addIntialPosts(fixedPosts);
        setfetching(false);
      });
    return () => {
      console.log("cleaning up useEffect.");
      controller.abort();
    };
  }, []);

  return (
    <>
      {fetching && <LoadingSpinner />}
      {!fetching && postList.length === 0 && <WelcomeMessage />}
      {!fetching && postList.map((post) => <Post key={post.id} post={post} />)}
    </>
  );
};

export default PostList;
