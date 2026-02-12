import { marked } from "marked";
import LikeButton from "./LikeButton";
import CommentSection from "./CommentSection";


export default function PostView({ post, like, comment }) {
    if (!post) return <h3>Select Post</h3>;


    return (
        <div>
            <h2>{post.title}</h2>


            <div
                dangerouslySetInnerHTML={{
                    __html: marked(post.content)
                }}
            />


            <LikeButton post={post} like={like} />
            <CommentSection post={post} add={comment} />
        </div>
    );
}