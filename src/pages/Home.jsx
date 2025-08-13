// Home.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { NavLink } from "react-router-dom";
import EquipmentCard from "../components/EquipmentCard";
import FeatureBox from "../components/FeatureBox";
import OrderModal from "../components/OrderModal";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState(null);

  const openOrderModal = (equipment) => {
    setSelectedEquipment(equipment);
    setIsModalOpen(true);
  };

  const equipmentData = [
    {
      id: 1,
      title: "Гусеничный погрузчик",
      price: "от 25 000 руб/сутки",
      description: "Незаменим для грязи и болотистой местности",
      image: "C772075.jpg",
      specs: [
        "Грузоподъемность: 3.5 тонны",
        "Мощность: 130 л.с.",
        "Объем ковша: 1.8 м³",
      ],
    },
    {
      id: 2,
      title: "Мини экскаваторы",
      price: "от 23 000 руб/сутки",
      description: "Услуги мини экскаватора с профессиональным оператором",
      image: "ecscovator.jpg",
      specs: ["Вес: 2.8 тонны", "Глубина копания: 3.2 м", "Мощность: 24 л.с."],
    },
    {
      id: 3,
      title: "Экскаваторы погрузчики",
      price: "от 20 000 руб/сутки",
      description:
        "Подготовка строительной площадки. Планирование и отсыпка участков",
      image: "1583219876103_bulletin.jpg",
      specs: [
        "Грузоподъемность: 1.8 тонны",
        "Мощность: 92 л.с.",
        "Объем ковша: 1.0 м³",
      ],
    },
    {
      id: 4,
      title: "Краны",
      price: "от 15 000 руб/сутки",
      description: "Грузоподъемность от 20 до 200 тонн для различных задач",
      image: "123.jpg",
      specs: [
        "Грузоподъемность: 25 тонн",
        "Вылет стрелы: 30 м",
        "Мощность: 210 л.с.",
      ],
    },
  ];

  const features = [
    {
      icon: "fas fa-check-circle",
      title: "Надежная техника",
      description:
        "Все машины проходят регулярное техническое обслуживание и готовы к работе",
      minHeight: "250px",
    },
    {
      icon: "fas fa-clock",
      title: "Круглосуточная поддержка",
      description:
        "Наши специалисты всегда на связи для решения любых вопросов",
      minHeight: "250px",
    },
    {
      icon: "fas fa-ruble-sign",
      title: "Гибкие цены",
      description:
        "Специальные условия для долгосрочной аренды и постоянных клиентов",
      minHeight: "250px",
    },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section
        className="hero"
        style={{ backgroundImage: "url('/static/images/hero/home-bg.jpg')" }}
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
              Профессиональная аренда строительной техники
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Полный спектр строительной техники для любых задач в
              Санкт-Петербурге и ЛО
            </motion.p>
            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <motion.a
                href="/technic"
                className="btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Выбрать технику
              </motion.a>
              <motion.a
                href="/contact"
                className="btn btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Связаться с нами
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Почему выбирают нас
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Мы предлагаем не просто аренду техники, а комплексное решение для
            вашего строительного проекта
          </motion.p>

          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <FeatureBox
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  minHeight={feature.minHeight}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Equipment Section */}
      <section className="section equipment-slider">
        <div className="container">
          {/* ... заголовки ... */}

          <div className="slider-container">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={30}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              loop={true}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
            >
              {equipmentData.map((item) => (
                <SwiperSlide key={item.id}>
                  <EquipmentCard
                    title={item.title}
                    price={item.price}
                    description={item.description}
                    image={item.image}
                    onOrderClick={() => openOrderModal(item)}
                    showSpecs={false}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* New CTA Section */}
      <section className="cta">
        <div className="container">
          <h2 className="section-title">Готовы начать проект?</h2>
          <p className="section-subtitle">
            Свяжитесь с нами сегодня и получите бесплатную консультацию по
            подбору техники
          </p>
          <div className="cta-button">
            <NavLink to="/contact" className="btn">
              Связаться с нами
            </NavLink>
          </div>
        </div>
      </section>

      {/* Order Modal */}
      {isModalOpen && (
        <OrderModal
          equipment={selectedEquipment}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Home;
