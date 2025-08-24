import React, { useState, useEffect } from 'react';
import ProductList from './components/ProductList';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import productsData from './Data';

const App = () => {
  const [products, setProducts] = useState(productsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(productsData.map((product) => product.category))];

  useEffect(() => {
    let filteredProducts = productsData;

    // Filter by category
    if (selectedCategory !== 'All') {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Filter by search term
    if (searchTerm) {
      filteredProducts = filteredProducts.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setProducts(filteredProducts);
  }, [searchTerm, selectedCategory]);

  return (
    <div className="app-container">
      <header className="header">
        <h1>Product Listing</h1>
        <SearchBar onSearch={setSearchTerm} />
      </header>
      <main className="main-content">
        <aside className="sidebar">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </aside>
        <section className="product-display">
          <ProductList products={products} />
        </section>
      </main>
    </div>
  );
};

export default App;