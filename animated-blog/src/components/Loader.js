import { motion } from "framer-motion";


export default function Loader() {
    return (
        <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1 }}
            style={{ fontSize: 30 }}>
            ⏳
        </motion.div>
    );
}