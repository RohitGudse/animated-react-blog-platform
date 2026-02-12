import { motion } from "framer-motion";


export default function Navbar() {
    return (
        <motion.div
            initial={{ y: -60 }}
            animate={{ y: 0 }}
            className="nav">
            <h2>Blog Platform</h2>
        </motion.div>
    );
}