import { motion } from "framer-motion";


export default function LikeButton({ post, like }) {
    return (
        <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={() => like(post.id)}>
            ❤️ {post.likes}
        </motion.button>
    );
}