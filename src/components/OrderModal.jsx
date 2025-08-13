// OrderModal.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";

const OrderModal = ({ equipment, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    technic: equipment?.title || "",
    start_date: "",
    end_date: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState(null);

  const equipmentOptions = [
    "Гусеничный погрузчик",
    "Мини экскаваторы",
    "Экскаваторы погрузчики",
    "Краны",
    "Манипуляторы",
    "Мини погрузчики",
    "КаМазы 10-20 кубов",
    "HighTop 30 RUMM",
    "Экскаватор Premium",
    "Погрузчик X-Treme",
    "Кран HeavyLift",
    "Манипулятор FlexArm",
    "Мини погрузчик Compact",
    "Самосвал КамАЗ-6520",
    "Бульдозер PowerPush",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitMessage({
        type: "success",
        text: "Заявка отправлена! Мы свяжемся с вами в ближайшее время.",
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        technic: equipment?.title || "",
        start_date: "",
        end_date: "",
        message: "",
      });
    } catch (error) {
      setSubmitMessage({
        type: "error",
        text: "Произошла ошибка. Пожалуйста, попробуйте еще раз.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        className="modal-content"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <button className="modal-close" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>

        <h2>Форма заказа</h2>
        {equipment && <p className="modal-price">{equipment.price}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Ваше имя *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Телефон *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="technic">Выберите технику *</label>
            <select
              id="technic"
              name="technic"
              value={formData.technic}
              onChange={handleChange}
              required
            >
              <option value="">Выберите технику</option>
              {equipmentOptions.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="start_date">Дата начала аренды *</label>
              <input
                type="date"
                id="start_date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="end_date">Дата окончания аренды *</label>
              <input
                type="date"
                id="end_date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Сообщение</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-submit">
            <button type="submit" className="btn" disabled={isSubmitting}>
              {isSubmitting ? "Отправка..." : "Отправить заявку"}
            </button>
          </div>

          {submitMessage && (
            <div className={`response-message ${submitMessage.type}`}>
              {submitMessage.text}
            </div>
          )}
        </form>
      </motion.div>
    </motion.div>
  );
};

export default OrderModal;
