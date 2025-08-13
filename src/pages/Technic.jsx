// Technic.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import EquipmentCard from "../components/EquipmentCard";
import FeatureBox from "../components/FeatureBox";
import OrderModal from "../components/OrderModal";

const Technic = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState(null);

  const openOrderModal = (equipment) => {
    setSelectedEquipment(equipment);
    setIsModalOpen(true);
  };

  const equipmentData = [
    {
      id: 1,
      title: "HighTop 30 RUMM",
      price: "от 25 000 руб/сутки",
      description: "Гусеничный погрузчик для сложных условий",
      image: "C772075.jpg",
      specs: [
        "Грузоподъемность: 3 500 кг",
        "Объем ковша: 1.8 м³",
        "Мощность двигателя: 130 л.с.",
        "Вес: 8 200 кг",
        "Глубина копания: 4.2 м",
      ],
    },
    {
      id: 2,
      title: "Экскаватор Premium",
      price: "от 23 000 руб/сутки",
      description: "Мини-экскаватор для работ в стесненных условиях",
      image: "ecscovator.jpg",
      specs: [
        "Грузоподъемность: 1 200 кг",
        "Объем ковша: 0.3 м³",
        "Мощность двигателя: 45 л.с.",
        "Вес: 4 800 кг",
        "Глубина копания: 3.8 м",
      ],
    },
    {
      id: 3,
      title: "Погрузчик X-Treme",
      price: "от 20 000 руб/сутки",
      description: "Универсальный погрузчик для различных задач",
      image: "pogruzhic.jpg",
      specs: [
        "Грузоподъемность: 3 200 кг",
        "Объем ковша: 1.5 м³",
        "Мощность двигателя: 110 л.с.",
        "Вес: 7 500 кг",
        "Высота выгрузки: 2.8 м",
      ],
    },
    {
      id: 4,
      title: "Кран HeavyLift",
      price: "от 35 000 руб/сутки",
      description: "Мощный кран для сложных подъемных работ",
      image: "123.jpg",
      specs: [
        "Грузоподъемность: 25 000 кг",
        "Вылет стрелы: 30 м",
        "Мощность двигателя: 210 л.с.",
        "Вес: 32 000 кг",
        "Максимальная высота: 42 м",
      ],
    },
    {
      id: 5,
      title: "Манипулятор FlexArm",
      price: "от 15 000 руб/сутки",
      description: "Манипулятор для погрузочно-разгрузочных работ",
      image: "c3wlp4544tkogwk0ckws8scwswccc8.png",
      specs: [
        "Грузоподъемность: 5 000 кг",
        "Вылет стрелы: 6.5 м",
        "Мощность двигателя: 150 л.с.",
        "Вес: 12 000 кг",
        "Угол поворота: 360°",
      ],
    },
    {
      id: 6,
      title: "Мини погрузчик Compact",
      price: "от 12 000 руб/сутки",
      description: "Компактный погрузчик для узких пространств",
      image: "pogruzhic.jpg",
      specs: [
        "Грузоподъемность: 1 000 кг",
        "Объем ковша: 0.5 м³",
        "Мощность двигателя: 65 л.с.",
        "Вес: 3 200 кг",
        "Ширина: 1.5 м",
      ],
    },
  ];

  const additionalServices = [
    {
      icon: "fas fa-tools",
      title: "Техническое обслуживание",
      description:
        "Полный комплекс ТО для вашей техники с использованием оригинальных запчастей",
      minHeight: "300px",
    },
    {
      icon: "fas fa-user-tie",
      title: "Квалифицированные операторы",
      description:
        "Предоставляем опытных операторов для работы на сложной технике",
      minHeight: "300px",
    },
    {
      icon: "fas fa-truck-moving",
      title: "Доставка техники",
      description:
        "Организуем транспортировку техники к месту работ по всей России",
      minHeight: "300px",
    },
    {
      icon: "fas fa-file-contract",
      title: "Консультации",
      description: "Поможем подобрать оптимальную технику для вашего проекта",
      minHeight: "300px",
    },
  ];

  return (
    <div className="technic-page">
      {/* Hero Section */}
      <section
        className="hero"
        style={{ backgroundImage: "url('/static/images/hero/technic-bg.jpg')" }}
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
              Наша техника
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Широкий выбор строительной техники для любых задач и проектов
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Equipment Catalog */}
      <section className="section equipment-catalog">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Каталог техники
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Вся техника проходит регулярное техническое обслуживание
          </motion.p>

          <div className="equipment-grid">
            {equipmentData.map((item, index) => (
              <motion.div
                key={item.id}
                className="equipment-card-wrapper"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <EquipmentCard
                  title={item.title}
                  price={item.price}
                  description={item.description}
                  image={item.image}
                  specs={item.specs}
                  showSpecs={true}
                  onOrderClick={() => openOrderModal(item)}
                  hideDetailsButton={true}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section
        className="section services"
        style={{ backgroundColor: "#f9f9f9" }}
      >
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Дополнительные услуги
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Мы предлагаем комплексное обслуживание для вашего удобства
          </motion.p>

          <div className="services-grid">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                className="service-card-wrapper"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <FeatureBox
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  minHeight={service.minHeight}
                />
              </motion.div>
            ))}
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

export default Technic;
