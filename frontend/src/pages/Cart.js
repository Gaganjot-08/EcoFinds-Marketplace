import React, { useContext } from 'react';
import { CartContext } from '../App';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, clearCart } = useContext(CartContext);

    const totalPrice = cart.reduce((total, item) => total + item.price, 0);

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">My Cart</h1>
            <div className="bg-white p-6 rounded-lg shadow-lg">
                {cart.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-gray-500 text-lg">Your cart is empty.</p>
                        <Link to="/" className="mt-4 inline-block bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 font-medium">
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div>
                        <div className="space-y-4 mb-6">
                            {cart.map(item => (
                                <div key={item.id} className="flex items-center justify-between p-4 border rounded-md">
                                    <div className="flex items-center space-x-4">
                                        <img src={item.image_url} alt={item.title} className="w-16 h-16 object-cover rounded-md" />
                                        <div>
                                            <h3 className="font-semibold text-lg">{item.title}</h3>
                                            <p className="text-gray-600">${item.price.toFixed(2)}</p>
                                        </div>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className="border-t pt-4">
                            <div className="flex justify-between items-center font-bold text-xl mb-4">
                                <span>Total</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-end space-x-4">
                                <button onClick={clearCart} className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-400">
                                    Clear Cart
                                </button>
                                <button onClick={() => alert('Checkout functionality is not yet implemented.')} className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700">
                                    Checkout
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;