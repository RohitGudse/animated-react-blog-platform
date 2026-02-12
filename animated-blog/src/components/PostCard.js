import { motion } from "framer-motion";


export default function PostCard({ post, select }) {
    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            className="card"
            onClick={() => select(post)}>
            <h3>{post.title}</h3>
            <p>{post.content.slice(0, 80)}...</p>
        </motion.div>
    );
}