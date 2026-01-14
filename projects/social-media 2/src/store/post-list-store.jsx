import { createContext, useReducer, useState, useEffect} from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  fetching: false,
  deletePost: () => {},
});

const postListReducer = (currPostList, action) => {
  let newPostList = currPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currPostList.filter(
      (post) => post.id !== action.payload.postId
    );
  } else if (action.type === "ADD_INITIAL_POSTS") {
    newPostList = action.payload.posts;
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...currPostList];
  }
  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);

   const [fetching, setfetching] = useState(false);


  const addPost = (post) => {
    dispatchPostList({
      type: "ADD_POST",
      payload: post,
    });
  };

  const addIntialPosts = (posts) => {
    dispatchPostList({
      type: "ADD_INITIAL_POSTS",
      payload: {
        posts,
      },
    });
  };

  const deletePost = (postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: {
        postId,
      },
    });
  };


  useEffect(() => {
    setfetching(true);
    const controller = new AbortController();
    const signal = controller.signal;

    fetch("https://dummyjson.com/posts", { signal })
      .then((res) => res.json())
      .then((data) => {
        // 👉 reactions को single number में convert किया
        const fixedPosts = data.posts.map((p) => ({
          ...p,
          reactions: p.reactions.likes + p.reactions.dislikes,
        }));
        addIntialPosts(fixedPosts);
        setfetching(false);
      })
      .catch((err) => {
        // 👈 नया .catch() यहां जोड़ा गया है
        if (err.name === "AbortError") {
          // यह वह एरर है जब कॉम्पोनेंट अनमाउंट होने पर रिक्वेस्ट कैंसिल होती है।
          // console.log("Fetch request aborted."); // आप इसे हटा सकते हैं, केवल Debugging के लिए है।
        } else {
          // नेटवर्क या अन्य वास्तविक एरर
          console.error("An unexpected error occurred:", err);
        }
      });

    return () => {
      // console.log("cleaning up useEffect.");
      controller.abort();
    };
  }, []);
 

  return (
    <PostList.Provider
      value={{ postList, fetching, addPost, deletePost }}
    >
      {children}
    </PostList.Provider>
  );
};

export default PostListProvider;
