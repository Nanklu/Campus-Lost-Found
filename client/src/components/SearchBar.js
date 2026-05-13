import React, { useState } from 'react';

const SearchBar = ({ onSearch, onFilter }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState('');

  const categories = ['Phone', 'Wallet', 'ID Card', 'Electronics', 'Other'];

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({ search: searchTerm, category, location, status });
  };

  const handleReset = () => {
    setSearchTerm('');
    setCategory('');
    setLocation('');
    setStatus('');
    onSearch({ search: '', category: '', location: '', status: '' });
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            placeholder="Search by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="filter-select"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="filter-input"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="filter-select"
          >
            <option value="">All Status</option>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
          <button type="submit" className="search-button">
            🔍 Search
          </button>
          <button type="button" onClick={handleReset} className="reset-button">
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
