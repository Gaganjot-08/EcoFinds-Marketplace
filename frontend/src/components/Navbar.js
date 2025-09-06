import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext, CartContext } from '../App';

// Inlined SVG icons for a clean, dependency-free component
const LogoIcon = () => (
    <svg width="120" height="40" viewBox="0 0 150 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-green-400">
        <text x="50" y="28" fontFamily="Arial, sans-serif" fontSize="20" fill="currentColor" fontWeight="bold">EcoFinds</text>
        <path d="M40.2,15.2c-2.4-1.4-5.2-1.4-7.6,0c-3.1,1.9-5,5.2-5,8.8c0,3.6,1.9,6.9,5,8.8c2.4,1.4,5.2,1.4,7.6,0 c3.1-1.9,5-5.2,5-8.8C45.2,20.4,43.3,17.1,40.2,15.2z M37.6,29.7c-1.6,1-3.6,1-5.2,0c-2.1-1.3-3.4-3.5-3.4-6c0-2.5,1.3-4.8,3.4-6 c1.6-1,3.6-1,5.2,0c2.1,1.3,3.4,3.5,3.4,6C41,26.2,39.7,28.4,37.6,29.7z" fill="currentColor"/>
        <path d="M26.8,15.2c-2.4-1.4-5.2-1.4-7.6,0c-3.1,1.9-5,5.2-5,8.8c0,3.6,1.9,6.9,5,8.8c2.4,1.4,5.2,1.4,7.6,0 c3.1-1.9,5-5.2,5-8.8C31.8,20.4,29.9,17.1,26.8,15.2z M24.2,29.7c-1.6,1-3.6,1-5.2,0c-2.1-1.3-3.4-3.5-3.4-6c0-2.5,1.3-4.8,3.4-6 c1.6-1,3.6-1,5.2,0c2.1,1.3,3.4,3.5,3.4,6C27.6,26.2,26.3,28.4,24.2,29.7z" fill="currentColor"/>
    </svg>
);

const HamburgerIcon = ({ onClick }) => (
    <button onClick={onClick} className="text-white focus:outline-none md:hidden">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
    </button>
);

const CartIcon = () => {
    const { cart } = useContext(CartContext);
    return (
        <Link to="/cart" className="relative text-white hover:text-gray-300">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            {cart && cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cart.length}</span>
            )}
        </Link>
    );
};

const UserIcon = () => (
    <Link to="/dashboard" className="text-white hover:text-gray-300">
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
    </Link>
);

const CATEGORIES = ["Clothing & Accessories", "Electronics & Gadgets", "Furniture & Home Decor", "Books & Stationery", "Sports & Fitness", "Vehicles"];

const Navbar = ({ onCategorySelect }) => {
    const { user } = useContext(AuthContext);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            {/* Top Bar */}
            <div className="bg-gray-700">
                <div className="container mx-auto px-4 flex justify-between items-center py-2">
                    <HamburgerIcon onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
                    <Link to="/"><LogoIcon /></Link>
                    <div className="flex items-center space-x-5">
                        <CartIcon />
                        {user ? <UserIcon /> : <Link to="/login"><UserIcon /></Link>}
                    </div>
                </div>
            </div>
            {/* Category Bar & Mobile Menu */}
            <div className={`bg-gray-200 border-b border-gray-300 ${isMobileMenuOpen ? 'block' : 'hidden'} md:block`}>
                <div className="container mx-auto px-4 flex flex-col md:flex-row md:justify-center md:items-center">
                    {CATEGORIES.map(category => (
                        <button 
                            key={category} 
                            onClick={() => { 
                                if (onCategorySelect) onCategorySelect(category); 
                                setIsMobileMenuOpen(false); 
                            }} 
                            className="w-full md:w-auto px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-300 transition-colors duration-200 text-left md:text-center"
                        >
                            {category.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>
        </header>
    );
};

export default Navbar;