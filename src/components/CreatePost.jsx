import { Form, redirect } from "react-router-dom";

const POST_STORAGE_KEY = "social-media-posts";

const saveCreatedPost = (post) => {
  const storedPosts = JSON.parse(
    localStorage.getItem(POST_STORAGE_KEY) || "[]"
  );

  storedPosts.unshift(post);

  localStorage.setItem(
    POST_STORAGE_KEY,
    JSON.stringify(storedPosts)
  );
};

const CreatePost = () => {
  return (
    <Form method="POST" className="create-post">

      <div className="mb-3">
        <label htmlFor="userId" className="form-label">
          Enter Your userId here!
        </label>

        <input
          type="text"
          name="userId"
          className="form-control"
          id="userId"
          placeholder="userId"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="title" className="form-label">
          Post Title
        </label>

        <input
          type="text"
          name="title"
          className="form-control"
          id="title"
          placeholder="How are you feeling today..."
        />
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">
          Post Content
        </label>

        <textarea
          name="body"
          className="form-control"
          id="body"
          rows="4"
          placeholder="Tell us more about it"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="reactions" className="form-label">
          Number of reactions
        </label>

        <input
          type="text"
          name="reactions"
          className="form-control"
          id="reactions"
          placeholder="How Many People reacted to it"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="tags" className="form-label">
          Enter hashtags here
        </label>
        <input
          type="text"
          name="tags"
          className="form-control"
          id="tags"
          placeholder="Please Enter tags using spaces..."
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </Form>
  );
};
export async function CreatePostAction({request}) {
  const formData = await request.formData();
  const postData = Object.fromEntries(formData);
  postData.tags = postData.tags
    .trim()
    .split(" ")
    .filter(tag => tag !== "");
  const response = await fetch(
    "https://dummyjson.com/posts/add",
    {
      method: "POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify(postData)
    }
  );
  const serverPost = await response.json();
  const finalPost = {
    ...postData,
    id: Date.now(),
    reactions: Number(postData.reactions),
    tags: postData.tags
  };
  saveCreatedPost(finalPost);
  return redirect("/");
}
export default CreatePost;