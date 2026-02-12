import PostCard from "./PostCard";


export default function PostList({ posts, select }) {
    return posts.map(p => (
        <PostCard key={p.id} post={p} select={select} />
    ));
}