// src/components/EditBtn.jsx
import { motion } from "framer-motion";

export default function EditBtn({ onClick, label = "Edit" }) {
  return (
    <motion.button
      type="button"
      className="pf-edit-btn"
      onClick={onClick}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
    >
      <span>✎</span>
      <span>{label}</span>
    </motion.button>
  );
}
