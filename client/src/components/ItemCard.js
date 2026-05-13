import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../services/api';
import '../styles/ItemCard.css';

const ItemCard = ({ item }) => {
  const getStatusColor = (status) => {
    return status === 'Lost' ? 'status-lost' : 'status-found';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Phone': '📱',
      'Wallet': '👛',
      'ID Card': '🪪',
      'Electronics': '💻',
      'Other': '📦'
    };
    return icons[category] || '📦';
  };

  return (
    <Link to={`/item/${item.id}`} className="item-card">
      <div className="item-card-image">
        {item.image_path ? (
          <img 
            src={`${IMAGE_BASE_URL}${item.image_path}`} 
            alt={item.title}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
            }}
          />
        ) : (
          <div className="item-card-placeholder">
            {getCategoryIcon(item.category)}
          </div>
        )}
        <span className={`item-status ${getStatusColor(item.status)}`}>
          {item.status}
        </span>
        {item.is_claimed && (
          <span className="item-claimed">✓ Claimed</span>
        )}
      </div>
      <div className="item-card-content">
        <h3 className="item-card-title">{item.title}</h3>
        <p className="item-card-category">
          {getCategoryIcon(item.category)} {item.category}
        </p>
        <p className="item-card-location">📍 {item.location}</p>
        <p className="item-card-date">📅 {new Date(item.date).toLocaleDateString()}</p>
        {item.description && (
          <p className="item-card-description">
            {item.description.length > 100 
              ? `${item.description.substring(0, 100)}...` 
              : item.description}
          </p>
        )}
      </div>
    </Link>
  );
};

export default ItemCard;
