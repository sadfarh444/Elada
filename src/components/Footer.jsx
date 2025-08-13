import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="footer-content">
          <div className="footer-column footer-about">
            <div className="logo-footer">
              <img
                src="/static/images/logo.svg"
                alt="Элада"
                className="footer-logo"
              />
            </div>
            <p className="footer-about-text">
              Профессиональная аренда строительной техники в Санкт-Петербурге
            </p>
            <div className="social-links">
              {["facebook", "twitter", "instagram", "linkedin"].map(
                (social) => (
                  <motion.a
                    key={social}
                    href="#"
                    whileHover={{ y: -5, scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Наша страница в ${social}`}
                  >
                    <i className={`fab fa-${social}`}></i>
                  </motion.a>
                )
              )}
            </div>
          </div>

          <div className="footer-column footer-menu">
            <h3>Техника</h3>
            <ul className="footer-links">
              {[
                "Экскаваторы",
                "Погрузчики",
                "Краны",
                "Самосвалы",
                "Мини-техника",
              ].map((item) => (
                <li key={item}>
                  <NavLink to="/technic">{item}</NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column footer-menu">
            <h3>Компания</h3>
            <ul className="footer-links">
              <li>
                <NavLink to="/about">О нас</NavLink>
              </li>
              <li>
                <NavLink to="/about#team">Команда</NavLink>
              </li>
              <li>
                <NavLink to="#">Вакансии</NavLink>
              </li>
              <li>
                <NavLink to="#">Партнеры</NavLink>
              </li>
              <li>
                <NavLink to="/contact">Контакты</NavLink>
              </li>
            </ul>
          </div>

          <div className="footer-column footer-contacts">
            <h3>Контакты</h3>
            <div className="contact-info">
              <p>
                <i className="fas fa-map-marker-alt"></i>
                г. Санкт-Петербург, шоссе Революции, Д 69
              </p>
              <p>
                <i className="fas fa-phone"></i>
                +7 (921) 410-10-65
              </p>
              <p>
                <i className="fas fa-envelope"></i>
                EvgenNumberOne@mail.ru
              </p>
              <p>
                <i className="fas fa-clock"></i>
                Пн-Вс: 9:00 - 18:00
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Элада. Все права защищены.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
