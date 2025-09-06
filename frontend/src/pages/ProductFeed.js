import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const ProductFeed = ({ searchTerm, selectedCategory, onSearch, token }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- DEBUGGING LINE ---
    console.log('%c[ProductFeed.js] Component rendered. Token received as prop:', 'color: orange;', token);
    // --------------------

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            const params = new URLSearchParams();
            if (searchTerm) params.append('search', searchTerm);
            if (selectedCategory) params.append('category', selectedCategory);
            try {
                const response = await fetch(`/products/?${params.toString()}`);
                if (!response.ok) throw new Error('Failed to fetch products');
                setProducts(await response.json());
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [searchTerm, selectedCategory]);

    if (loading) return <div className="text-center mt-8 text-gray-500">Loading products...</div>;
    if (error) return <div className="text-center mt-8 text-red-500">Error: {error}</div>;

    return (
        <div>
            {token && (
              <div className="fixed bottom-8 left-8 z-40">
                  <Link to="/add-product" className="bg-green-600 text-white rounded-full p-4 shadow-lg hover:bg-green-700 transition-transform hover:scale-110 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                  </Link>
              </div>
            )}
            
            <div className="mb-8 p-6 bg-white rounded-lg shadow">
                 <h1 className="text-3xl font-bold text-gray-800 mb-4">Find Your Next Treasure</h1>
                 <input type="text" placeholder="Search for items..." value={searchTerm} onChange={(e) => onSearch(e.target.value)} className="w-full p-3 border border-gray-300 rounded-md"/>
            </div>
            
            {selectedCategory && <h2 className="text-2xl font-semibold text-gray-700 mb-4">Showing results for: {selectedCategory}</h2>}

            {products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map(product => (<ProductCard key={product.id} product={product} />))}
                </div>
            ) : (
                <div className="text-center mt-12 bg-white p-8 rounded-lg shadow">
                    <h2 className="text-2xl font-semibold text-gray-600">No products found.</h2>
                    <p className="text-gray-500 mt-2">Try a different search or select another category.</p>
                </div>
            )}
        </div>
    );
};

export default ProductFeed;