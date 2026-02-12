import { useState } from "react";
import { motion } from "framer-motion";
import { v4 as id } from "uuid";


export default function PostEditor({ add }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");


    const submit = e => {
        e.preventDefault();
        add({ id: id(), title, content, likes: 0, comments: [] });
        setTitle("");
        setContent("");
    }


    return (
        <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={submit}>


            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />


            <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Markdown content" required />


            <button>Add Post</button>
        </motion.form>
    );
}