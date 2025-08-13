import React from "react";
import { motion } from "framer-motion";

const FeatureBox = ({ icon, title, description, minHeight = "250px" }) => {
  return (
    <motion.div
      className="feature-box"
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      style={{
        minHeight,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div className="feature-icon">
        <i className={icon}></i>
      </div>
      <h3>{title}</h3>
      <p style={{ flexGrow: 1 }}>{description}</p>
    </motion.div>
  );
};

export default FeatureBox;
