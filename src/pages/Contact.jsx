import React, { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    technic: "",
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
        text: "Сообщение отправлено! Мы свяжемся с вами в ближайшее время.",
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        technic: "",
        start_date: "",
        end_date: "",
        message: "",
      });
    } catch (error) {
      setSubmitMessage({
        type: "error",
        text: "Произошла ошибка при отправке. Пожалуйста, попробуйте еще раз.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section
        className="hero"
        style={{ backgroundImage: "url('/static/images/hero/contact-bg.png')" }}
      >
        <div className="hero-overlay"></div>
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Свяжитесь с нами
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Мы готовы ответить на все ваши вопросы и помочь с выбором техники
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="section-title">Наши контакты</h2>
              <p className="section-subtitle">
                Мы всегда рады помочь вам с выбором техники
              </p>

              <div className="contact-details">
                <p style={{ color: "#333" }}>
                  <i className="fas fa-map-marker-alt"></i>{" "}
                  <strong>Адрес:</strong> г. Санкт-Петербург, шоссе Революции, Д
                  69
                </p>
                <p style={{ color: "#333" }}>
                  <i className="fas fa-phone"></i> <strong>Телефон:</strong> +7
                  (921) 410-10-65 (Евгений)
                </p>
                <p style={{ color: "#333" }}>
                  <i className="fas fa-phone"></i> <strong>Телефон:</strong> +7
                  (929) 255-56-37 (Арсен)
                </p>
                <p style={{ color: "#333" }}>
                  <i className="fas fa-envelope"></i> <strong>Email:</strong>{" "}
                  EvgenNumberOne@mail.ru
                </p>
                <p style={{ color: "#333" }}>
                  <i className="fas fa-clock"></i> <strong>Часы работы:</strong>{" "}
                  Пн-Вс: 9:00 - 18:00
                </p>
              </div>

              <div className="social-section">
                <h3>Мы в социальных сетях</h3>
                <div className="social-links">
                  {["facebook", "twitter", "instagram", "linkedin"].map(
                    (social) => (
                      <motion.a
                        key={social}
                        href="#"
                        whileHover={{ y: -5, scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <i className={`fab fa-${social}`}></i>
                      </motion.a>
                    )
                  )}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              className="contact-form-container"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="contact-form">
                <h2>Форма обратной связи</h2>
                <p className="form-subtitle">
                  Заполните форму и мы свяжемся с вами в течение 30 минут
                </p>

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
                    <button
                      type="submit"
                      className="btn"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Отправка..." : "Отправить заявку"}
                    </button>
                  </div>

                  {submitMessage && (
                    <div className={`response-message ${submitMessage.type}`}>
                      {submitMessage.text}
                    </div>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Section */}
      <section className="section office">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Наш офис
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Мы представлены в городе Санкт-Петербург
          </motion.p>

          <div className="office-container">
            <motion.div
              className="office-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="card-content">
                <h3>Санкт-Петербург</h3>
                <p style={{ color: "#333" }}>
                  <i className="fas fa-map-marker-alt"></i> шоссе Революции, Д
                  69
                </p>
                <p style={{ color: "#333" }}>
                  <i className="fas fa-phone"></i> +7 (921) 410-10-65
                </p>
                <p style={{ color: "#333" }}>
                  <i className="fas fa-clock"></i> Пн-Вс: 9:00 - 18:00
                </p>
              </div>
            </motion.div>

            <motion.div
              className="office-map"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="map-placeholder">
                <p>Карта офиса будет здесь</p>
                <div className="map-icon">
                  <i className="fas fa-map-marked-alt"></i>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
