import React, { useState } from 'react';

function Header({ onSearch, error }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(inputValue);
  };

  return (
    <header className="header">
      <h1>IP Address Tracker</h1>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search for any IP address or domain"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">
          <img src="/images/icon-arrow.svg" alt="Search" />
        </button>
      </form>
      {error && <p className="error-text">{error}</p>}
    </header>
  );
}

export default Header;
