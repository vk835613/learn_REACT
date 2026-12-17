import { useState, useEffect } from 'react';
import DemoAPI from '../components/demoAPI';
import SearchAPI from '../components/SearchAPI';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);

  const [text, setText] = useState('');
  const [search, setSearch] = useState('');

  const [suggestion, setSuggestion] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const [isLocked, setIsLocked] = useState(false);

  const limit = 6;


  console.log("products: ", products);
  useEffect(() => {
    if (text === search) return;

    const timer = setTimeout(() => {
      setProducts([]);
      setSkip(0);
      setSearch(text);
    }, 1000);

    return () => clearTimeout(timer);
  }, [text, search]);

  const changePage = (newSkip) => {
    if (isLocked) return;

    setSkip(newSkip);
    setIsLocked(true);

    setTimeout(() => {
      setIsLocked(false);
    }, 3000);
  };

  const currentProducts = products.slice(skip, skip + limit);

  return (
    <>
      <DemoAPI
        products={products}
        setProducts={setProducts}
        setTotal={setTotal}
        skip={skip}
        limit={limit}
        searchQuery={search}
      />

      <SearchAPI
        text={text}
        setSuggestion={setSuggestion}
        limit={5}
      />

      <h1 className="heading">Welcome to the Home Page...</h1>

      <div className="searchBox">
        <input
          className="searchInput"
          type="text"
          placeholder="Search products..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setShowDropdown(true);
          }}
        />

        {showDropdown && text !== '' && (
          <div className="dropdown">
            {suggestion.length === 0 ? (
              <p className="dropdownItem">No item found</p>
            ) : (
              suggestion.map((item) => (
                <p
                  key={item.id}
                  className="dropdownItem"
                  onClick={() => {
                    setText(item.title);
                    setShowDropdown(false);
                  }}
                >
                  {item.title}
                </p>
              ))
            )}
          </div>
        )}
      </div>

      <div className="mainDiv">
        {currentProducts.length === 0 ? (
          <p className="noItem">No item found</p>
        ) : (
          currentProducts.map((item) => (
            <ProductCard
              key={item.id}
              image={item.thumbnail}
              title={item.title}
              price={item.price}
            />
          ))
        )}
      </div>

      <div className="pagination">
        <button
          className="buttons"
          onClick={() => changePage(skip - limit)}
          disabled={skip === 0}
        >
          Previous
        </button>

        <span>
          Showing {total === 0 ? 0 : skip + 1} - {skip + currentProducts.length} of {total}
        </span>

        <button
          className="buttons"
          onClick={() => changePage(skip + limit)}
          disabled={skip + limit >= total}
        >
          Next
        </button>
      </div>
    </>
  );
}