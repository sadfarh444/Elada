import React, { useEffect } from "react";

const OfficeMap = () => {
  useEffect(() => {
    // Создаем карту после загрузки API
    if (window.ymaps) {
      window.ymaps.ready(initMap);
    } else {
      const script = document.createElement("script");
      script.src =
        "https://api-maps.yandex.ru/2.1/?apikey=ваш_api_ключ&lang=ru_RU";
      document.head.appendChild(script);
      script.onload = () => {
        window.ymaps.ready(initMap);
      };
    }

    function initMap() {
      const map = new window.ymaps.Map("map", {
        center: [55.751574, 37.573856], // Ваши координаты
        zoom: 16,
      });

      const placemark = new window.ymaps.Placemark(
        [55.751574, 37.573856], // Те же координаты
        {
          hintContent: "Наш офис",
          balloonContent: "Элада<br>Адрес: ул. Примерная, 123",
        },
        {
          iconLayout: "default#image",
          iconImageHref: "/static/images/map-marker.png",
          iconImageSize: [40, 40],
          iconImageOffset: [-20, -40],
        }
      );

      map.geoObjects.add(placemark);
    }

    return () => {
      // Очистка при размонтировании
    };
  }, []);

  return (
    <div className="office-map-container">
      <div id="map" style={{ width: "100%", height: "400px" }}></div>
      <div className="map-contacts">
        <h3>Наш офис</h3>
        <p>Адрес: ул. Примерная, 123</p>
        <p>Часы работы: Пн-Пт 9:00-18:00</p>
      </div>
    </div>
  );
};

export default OfficeMap;
