import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
            <Link to={`/products/${product.id}`}>
                <img src={product.image_url} alt={product.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 truncate">{product.title}</h3>
                    <p className="text-gray-500 text-sm mt-1">{product.category}</p>
                    <p className="text-xl font-bold text-green-600 mt-2">${product.price.toFixed(2)}</p>
                </div>
            </Link>
        </div>
    );
};

export default ProductCard;