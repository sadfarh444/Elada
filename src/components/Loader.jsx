import React from "react";
import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div className="loader" style={{ backgroundColor: "#2d3436" }}>
      <motion.div
        className="loader-content"
        initial={{ y: -20 }}
        animate={{
          y: [0, -10, 0, 10, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <img
          src="/static/images/logo.svg"
          alt="Элада"
          className="loader-logo"
        />
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Загрузка...
        </motion.h3>
      </motion.div>
    </div>
  );
};

export default Loader;
