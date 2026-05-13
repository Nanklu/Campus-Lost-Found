import React, { useState, useEffect } from 'react';
import { getItems } from '../services/api';
import ItemCard from '../components/ItemCard';
import SearchBar from '../components/SearchBar';
import '../styles/Home.css';

const Home = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async (searchFilters = {}) => {
    try {
      setLoading(true);
      const response = await getItems(searchFilters);
      setItems(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load items. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchFilters) => {
    setFilters(searchFilters);
    fetchItems(searchFilters);
  };

  return (
    <div className="home">
      <div className="home-header">
        <h1>Campus Lost & Found Portal</h1>
        <p>Find and report lost items on campus</p>
      </div>

      <SearchBar onSearch={handleSearch} />

      {loading ? (
        <div className="loading">Loading items...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : items.length === 0 ? (
        <div className="no-items">
          <p>No items found. Be the first to post an item!</p>
        </div>
      ) : (
        <div className="items-grid">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
