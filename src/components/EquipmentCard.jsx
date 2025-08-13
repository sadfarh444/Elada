// EquipmentCard.jsx
import React from "react";
import { Link } from "react-router-dom";

const EquipmentCard = ({
  title,
  price,
  description,
  image,
  id,
  showSpecs = false,
  specs = [],
  hideDetailsButton = false,
  onOrderClick,
}) => {
  return (
    <div className="equipment-card">
      <div className="equipment-image-container">
        <div
          className="equipment-image"
          style={{ backgroundImage: `url(/static/images/${image})` }}
        />
      </div>
      <div className="equipment-content">
        <h3 className="equipment-title">{title}</h3>
        <p className="equipment-price">{price}</p>
        <p className="equipment-description">{description}</p>

        {showSpecs && specs.length > 0 && (
          <div className="equipment-specs">
            <h4>Характеристики:</h4>
            <ul>
              {specs.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="equipment-buttons">
          {!hideDetailsButton && (
            <Link to={`/technic#equipment-${id}`} className="btn btn-details">
              Подробнее
            </Link>
          )}
          <button className="btn btn-order" onClick={onOrderClick}>
            Заказать
          </button>
        </div>
      </div>
    </div>
  );
};

export default EquipmentCard;
