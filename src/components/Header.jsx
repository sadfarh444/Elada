import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isContactsOpen, setIsContactsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);

    handleScroll();
    checkMobile();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsContactsOpen(false);
  }, [location]);

  const navLinks = [
    { path: "/", label: "Главная" },
    { path: "/technic", label: "Техника" },
    { path: "/about", label: "О нас" },
    { path: "/contact", label: "Контакты" },
  ];

  const contacts = [
    { name: "Евгений", phone: "+7 (921) 410-10-65" },
    { name: "Арсен", phone: "+7 (929) 255-56-37" },
  ];

  const toggleContacts = () => {
    if (isMobile) {
      setIsContactsOpen(!isContactsOpen);
    }
  };

  return (
    <motion.header
      className={`header ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container header-container">
        <div className="header-left">
          <NavLink to="/" className="logo">
            <motion.img
              src="/static/images/logo.svg"
              alt="Элада"
              className="logo-image"
              whileHover={{
                rotate: [0, -5, 5, -5, 5, 0],
                transition: { duration: 0.5 },
              }}
            />
          </NavLink>

          <nav className={`nav ${isMenuOpen ? "open" : ""}`}>
            <ul>
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="contacts-wrapper">
          <div
            className="contacts-container"
            onMouseEnter={!isMobile ? () => setIsContactsOpen(true) : undefined}
            onMouseLeave={
              !isMobile ? () => setIsContactsOpen(false) : undefined
            }
          >
            {isMobile ? (
              <button className="contacts-trigger" onClick={toggleContacts}>
                <i className="fas fa-phone"></i> Свяжитесь с нами
              </button>
            ) : (
              <a
                href={`tel:${contacts[0].phone.replace(/\D/g, "")}`}
                className="contacts-trigger"
              >
                <i className="fas fa-phone"></i> Свяжитесь с нами
              </a>
            )}

            {isContactsOpen && (
              <div
                className={`contacts-dropdown ${isMobile ? "mobile" : ""}`}
                onMouseEnter={
                  !isMobile ? () => setIsContactsOpen(true) : undefined
                }
              >
                {contacts.map((contact, index) => (
                  <a
                    key={index}
                    href={`tel:${contact.phone.replace(/\D/g, "")}`}
                    className="contact-item"
                    onClick={() => isMobile && setIsContactsOpen(false)}
                  >
                    <span className="contact-name">{contact.name}</span>
                    <span className="contact-phone">{contact.phone}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <i className="fas fa-times"></i>
          ) : (
            <i className="fas fa-bars"></i>
          )}
        </button>
      </div>
    </motion.header>
  );
};

export default Header;
