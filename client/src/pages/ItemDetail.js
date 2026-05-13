import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getItem, claimItem, deleteItem, getCurrentUser, IMAGE_BASE_URL } from '../services/api';
import '../styles/ItemDetail.css';

const ItemDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    fetchItem();
    fetchUser();
  }, [id]);

  const fetchItem = async () => {
    try {
      const response = await getItem(id);
      setItem(response.data);
    } catch (error) {
      console.error(error);
      alert('Failed to load item details');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const response = await getCurrentUser();
        setUser(response.data);
      } catch (error) {
        // User not authenticated
      }
    }
  };

  const handleClaim = async () => {
    if (!window.confirm('Mark this item as claimed?')) {
      return;
    }

    try {
      setClaiming(true);
      await claimItem(id);
      setItem(prev => ({ ...prev, is_claimed: true }));
      alert('Item marked as claimed successfully!');
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to claim item');
    } finally {
      setClaiming(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    try {
      await deleteItem(id);
      alert('Item deleted successfully!');
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to delete item');
    }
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

  if (loading) {
    return <div className="loading">Loading item details...</div>;
  }

  if (!item) {
    return <div className="error">Item not found</div>;
  }

  return (
    <div className="item-detail">
      <div className="item-detail-container">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back
        </button>

        <div className="item-detail-content">
          <div className="item-detail-image-section">
            {item.image_path ? (
              <img
                src={`${IMAGE_BASE_URL}${item.image_path}`}
                alt={item.title}
                className="item-detail-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/500x400?text=No+Image';
                }}
              />
            ) : (
              <div className="item-detail-placeholder">
                {getCategoryIcon(item.category)}
              </div>
            )}
          </div>

          <div className="item-detail-info">
            <div className="item-detail-header">
              <h1>{item.title}</h1>
              <div className="item-detail-badges">
                <span className={`status-badge ${item.status === 'Lost' ? 'status-lost' : 'status-found'}`}>
                  {item.status}
                </span>
                {item.is_claimed && (
                  <span className="claimed-badge">✓ Claimed</span>
                )}
              </div>
            </div>

            <div className="item-detail-meta">
              <div className="meta-item">
                <span className="meta-label">Category:</span>
                <span className="meta-value">
                  {getCategoryIcon(item.category)} {item.category}
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Location:</span>
                <span className="meta-value">📍 {item.location}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Date:</span>
                <span className="meta-value">
                  📅 {new Date(item.date).toLocaleDateString()}
                </span>
              </div>
            </div>

            {item.description && (
              <div className="item-detail-description">
                <h3>Description</h3>
                <p>{item.description}</p>
              </div>
            )}

            <div className="item-detail-contact">
              <h3>Contact Information</h3>
              <div className="contact-info">
                {item.contact.includes('@') ? (
                  <a href={`mailto:${item.contact}`} className="contact-link">
                    📧 {item.contact}
                  </a>
                ) : (
                  <a href={`tel:${item.contact}`} className="contact-link">
                    📞 {item.contact}
                  </a>
                )}
              </div>
            </div>

            <div className="item-detail-actions">
              {!item.is_claimed && (
                <button onClick={handleClaim} className="claim-button" disabled={claiming}>
                  {claiming ? 'Claiming...' : 'Mark as Claimed'}
                </button>
              )}
              {user && user.role === 'admin' && (
                <button onClick={handleDelete} className="delete-button">
                  Delete Item
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;
