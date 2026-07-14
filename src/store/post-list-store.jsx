import { createContext, useReducer, useCallback } from "react";
export const PostList = createContext({
  postList:[],
  addPost:()=>{},
  addIntialPosts:()=>{},
  deletePost:()=>{}
});
const postListReducer = (currentList, action)=>{
  if(action.type==="ADD_POST")
  {
    return [
      action.payload,
      ...currentList
    ];
  }
  if(action.type==="ADD_INITIAL_POSTS")
  {
    return action.payload.posts;
  }
  if(action.type==="DELETE_POST")
  {
    return currentList.filter(
      post=>post.id !== action.payload.postId
    );
  }
  return currentList;
};
const PostListProvider = ({children})=>{
const [postList, dispatchPostList] = useReducer(
  postListReducer,
  []
);
const addPost = (post)=>{
  dispatchPostList({
    type:"ADD_POST",
    payload:post
  });
};

const addIntialPosts = (posts)=>{
  const formattedPosts = posts.map((post)=>({
    ...post,
    reactions:
      typeof post.reactions === "object"
      ?
      post.reactions.likes + post.reactions.dislikes
      :
      post.reactions
  }));
  dispatchPostList({
    type:"ADD_INITIAL_POSTS",
    payload:{
      posts:formattedPosts
    }
  });
};
const deletePost = useCallback((postId)=>{
  dispatchPostList({
    type:"DELETE_POST",
    payload:{
      postId
    }
  });
},[]);
return (
<PostList.Provider
value={{
  postList,
  addPost,
  addIntialPosts,
  deletePost
}}
>
{children}
</PostList.Provider>
);
};
export default PostListProvider;