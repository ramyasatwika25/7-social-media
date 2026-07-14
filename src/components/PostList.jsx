import { useContext, useEffect } from "react";
import Post from "./Post";
import { PostList as PostListData } from "../store/post-list-store";
import WelcomeMessage from "./WelcomeMessage";
import { useLoaderData } from "react-router-dom";
const POST_STORAGE_KEY = "social-media-posts";
const PostList = () => {
  const { postList, addIntialPosts } = useContext(PostListData);
  const loadedPosts = useLoaderData();
  useEffect(() => {
    if(postList.length === 0 && loadedPosts.length > 0)
    {
      addIntialPosts(loadedPosts);
    }
  }, []);
  return (
    <>
      {
        postList.length === 0 && <WelcomeMessage />
      }


      {
        postList.map((post)=>(
          <Post
            key={post.id}
            post={post}
          />
        ))
      }

    </>
  );
};
export const postLoader = async()=>{
  const storedPosts = JSON.parse(
    localStorage.getItem(POST_STORAGE_KEY) || "[]"
  );
  const response = await fetch(
    "https://dummyjson.com/posts"
  );
  const data = await response.json();
  const serverPosts = data.posts || [];
  const mergedPosts = [
    ...storedPosts,
    ...serverPosts.filter(
      serverPost =>
      !storedPosts.some(
        storedPost => storedPost.id === serverPost.id
      )
    )
  ];
  return mergedPosts;
};
export default PostList;