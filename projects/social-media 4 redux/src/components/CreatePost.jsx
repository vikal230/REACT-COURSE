import { Form, redirect } from "react-router-dom";

const CreatePost = () => {
  // const { addPost } = useContext(PostList);
  // const navigate = useNavigate()
//  }

  return (
    <Form method="POST" className="create-post" /*onSubmit={handleSubmit}*/>
      <div className="mb-3">
        <label htmlFor="User Id" className="form-label">
          Enter Your User Id Here
        </label>
        <input
          type="text"
          // ref={userIdElement}
          name="userId"
          className="form-control"
          id="User Id"
          placeholder="Your User Id"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="title" className="form-label">
          post title
        </label>
        <input
          type="text"
          // ref={postTitleElement}
          name="title"
          className="form-control"
          id="title"
          placeholder="How are you felling today..."
        />
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">
          post content
        </label>
        <textarea
          type="text"
          // ref={postBodyElement}
          name="body"
          rows="4"
          className="form-control"
          id="title"
          placeholder="Tell us more about it"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="Reactions" className="form-label">
          Number of Reactions
        </label>
        <input
          type="text"
          // ref={reactionsElement}
          name="reactions"
          className="form-control"
          id="Reactions"
          placeholder="How many people reacted to this post "
        />
      </div>

      <div className="mb-3">
        <label htmlFor="Tags" className="form-label">
          Enter your Hashtags here
        </label>
        <input
          type="text"
          // ref={tagsElement}
          name="tags"
          className="form-control"
          id="Tags"
          placeholder="Please Enter Tags using Space"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </Form>
  );
};

export async function createPostAction(data) {
  const formData = await data.request.formData();
  const postData = Object.fromEntries(formData);
  postData.tags = postData.tags.split(" ");
  console.log(postData);

  fetch("https://dummyjson.com/posts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" }, 
    body: JSON.stringify(
      postData
    ),
  })
    .then((res) => res.json())
    .then((post) => {
      console.log(post);
      // addPost(post);
      // navigate("/");
    });
  return redirect("/");
}

export default CreatePost;
