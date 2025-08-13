import React from "react";
import { motion } from "framer-motion";
import FeatureBox from "../components/FeatureBox";

const About = () => {
  const values = [
    {
      icon: "fas fa-shield-alt",
      title: "Надежность",
      description:
        "Наша техника всегда в отличном состоянии и готова к работе. Мы гарантируем бесперебойную работу оборудования.",
    },
    {
      icon: "fas fa-award",
      title: "Профессионализм",
      description:
        "Наши специалисты проходят регулярное обучение и имеют многолетний опыт работы со строительной техникой.",
    },
    {
      icon: "fas fa-lightbulb",
      title: "Инновации",
      description:
        "Мы постоянно обновляем парк современной техникой, внедряем новые технологии и методы работы.",
    },
    {
      icon: "fas fa-leaf",
      title: "Ответственность",
      description:
        "Мы заботимся о безопасности, экологии и соблюдении всех нормативных требований при выполнении работ.",
    },
  ];

  const timeline = [
    {
      year: "2024 год",
      title: "Основание компании",
      description: "Старт с парка из 2 единиц техники. Первые клиенты.",
    },
    {
      year: "2025 год",
      title: "Развитие",
      description: "Увеличение клиентской базы и улучшение сервиса.",
    },
  ];

  const team = [
    {
      name: "Евгений",
      position: "Основатель и генеральный директор",
      description:
        "Инженер-строитель с 20-летним стажем. Основал компанию в 2024 году.",
      image: "evgeniy.jpg",
    },
    {
      name: "Арсен",
      position: "Технический директор",
      description:
        "Эксперт по строительной технике с 15-летним опытом. Отвечает за состояние парка.",
      image: "arsen.jpg",
    },
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section
        className="hero"
        style={{ backgroundImage: "url('/static/images/hero/about-bg.jpg')" }}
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
              О компании
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Строим будущее вместе с вами с 2024 года
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* History Section */}
      <section className="section history">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Наша история
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            От небольшого парка техники до лидера рынка аренды строительного
            оборудования
          </motion.p>

          <div className="history-content">
            <motion.div
              className="history-text"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p>
                Компания "Элада" начала свою работу в 2024 году с парка из 2
                единиц техники. Несмотря на небольшой старт, мы стремимся к
                качественному обслуживанию наших клиентов.
              </p>
              <p>
                На текущий момент мы предлагаем в аренду экскаваторы и
                погрузчики, которые идеально подходят для небольших строительных
                проектов и частных работ.
              </p>
            </motion.div>
            <motion.div
              className="history-image"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div
                className="image-container"
                style={{
                  backgroundImage: "url('/static/images/about/fon-about.jpg')",
                }}
              ></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section
        className="section values"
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
            Наши ценности
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Принципы, которые лежат в основе нашей работы
          </motion.p>

          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="value-card-wrapper"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <FeatureBox
                  icon={value.icon}
                  title={value.title}
                  description={value.description}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section timeline-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Хронология развития
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Ключевые этапы становления нашей компании
          </motion.p>

          <div className="timeline">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-date">{item.year}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Наша команда
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Профессионалы с многолетним опытом в строительстве и технике
          </motion.p>

          <div className="team-grid" id="team">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="team-member"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div
                  className="member-image"
                  style={{
                    backgroundImage: `url('/static/images/team/${member.image}')`,
                  }}
                ></div>
                <h3>{member.name}</h3>
                <p className="position">{member.position}</p>
                <p className="description">{member.description}</p>
                <div className="social-links">
                  {["linkedin", "twitter", "envelope"].map((social) => (
                    <a
                      key={social}
                      href="#"
                      aria-label={`${member.name} ${social}`}
                    >
                      <i className={`fab fa-${social}`}></i>
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
