import { useState } from "react";


export default function CommentSection({ post, add }) {
    const [text, setText] = useState("");


    return (
        <div>
            <h4>Comments</h4>


            {post.comments.map((c, i) => (<p key={i}>{c}</p>))}


            <input
                value={text}
                onChange={e => setText(e.target.value)}
            />


            <button onClick={() => { add(post.id, text); setText("") }}>
                Add Comment
            </button>
        </div>
    );
}