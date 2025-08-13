import React from "react";
import { motion } from "framer-motion";

const TestimonialCard = ({ name, position, text, image }) => {
  return (
    <motion.div
      className="testimonial-card"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <p className="testimonial-text">"{text}"</p>
      <div className="testimonial-author">
        <div
          className="author-image"
          style={{
            backgroundImage: `url(/static/images/testimonials/${image})`,
          }}
        ></div>
        <div className="author-info">
          <h4>{name}</h4>
          <p>{position}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
