import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getItems, deleteItem, getCurrentUser } from '../services/api';
import '../styles/AdminPanel.css';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAdmin();
    fetchItems();
  }, []);

  const checkAdmin = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const response = await getCurrentUser();
      if (response.data.role !== 'admin') {
        alert('Access denied. Admin only.');
        navigate('/');
        return;
      }
      setUser(response.data);
    } catch (error) {
      navigate('/login');
    }
  };

  const fetchItems = async () => {
    try {
      const response = await getItems();
      setItems(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    try {
      await deleteItem(id);
      setItems(items.filter(item => item.id !== id));
      alert('Item deleted successfully!');
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to delete item');
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="admin-panel">
      <div className="admin-container">
        <h1>Admin Panel</h1>
        <p className="admin-subtitle">Manage all lost and found items</p>

        <div className="admin-stats">
          <div className="stat-card">
            <h3>Total Items</h3>
            <p>{items.length}</p>
          </div>
          <div className="stat-card">
            <h3>Lost Items</h3>
            <p>{items.filter(i => i.status === 'Lost').length}</p>
          </div>
          <div className="stat-card">
            <h3>Found Items</h3>
            <p>{items.filter(i => i.status === 'Found').length}</p>
          </div>
          <div className="stat-card">
            <h3>Claimed Items</h3>
            <p>{items.filter(i => i.is_claimed).length}</p>
          </div>
        </div>

        <div className="admin-items">
          <h2>All Items</h2>
          {items.length === 0 ? (
            <p>No items found.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Location</th>
                  <th>Contact</th>
                  <th>Claimed</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.title}</td>
                    <td>{item.category}</td>
                    <td>
                      <span className={`status-badge ${item.status === 'Lost' ? 'status-lost' : 'status-found'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>{item.location}</td>
                    <td>{item.contact}</td>
                    <td>{item.is_claimed ? '✓' : '✗'}</td>
                    <td>
                      <button
                        onClick={() => navigate(`/item/${item.id}`)}
                        className="view-button"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="delete-button"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
