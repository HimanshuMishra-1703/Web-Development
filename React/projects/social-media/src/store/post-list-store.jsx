import { createContext, useReducer } from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

const postListReducer = (currPostList, action) => {
  return currPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    DEFAULT_POST_LIST
  );

  const addPost = () => {};

  const deletePost = () => {};

  return (
    <PostList.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};

const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "going to mumbai",
    body: "Hi friends, I am going to mumbai to mumbai for vacation",
    reaction: 2,
    tags: ["vacation", "mumbai", "enjoy"],
  },

  {
    id: "2",
    title: "Paas ho bhai",
    body: "4 saal ki masti phir bhi pass, hard to believe",
    reaction: 2,
    tags: ["Graduating", "college", "B.tech"],
  },
];

export default PostListProvider;
