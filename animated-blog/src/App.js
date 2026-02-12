import { useState } from "react";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostEditor from "./components/PostEditor";
import PostView from "./components/PostView";


export default function App() {
  const [posts, setPosts] = useState([]);
  const [selected, setSelected] = useState(null);


  const addPost = p => setPosts([p, ...posts]);


  const likePost = id =>
    setPosts(posts.map(p =>
      p.id === id ? { ...p, likes: p.likes + 1 } : p
    ));


  const addComment = (id, text) =>
    setPosts(posts.map(p =>
      p.id === id ? { ...p, comments: [...p.comments, text] } : p
    ));


  return (
    <div className="container">
      <Navbar />
      <PostEditor add={addPost} />
      <PostList posts={posts} select={setSelected} />
      <PostView post={selected} like={likePost} comment={addComment} />
    </div>
  );
}