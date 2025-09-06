import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../App';
import { Link } from 'react-router-dom';

const MyListings = () => {
    const { token, user } = useContext(AuthContext);
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // For the edit modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const fetchListings = async () => {
        if (!user) return;
        setLoading(true);
        try {
            // No direct endpoint, so we fetch all and filter client-side
            const response = await fetch('/products/');
            if (!response.ok) throw new Error('Could not fetch products.');
            const data = await response.json();
            setListings(data.filter(p => p.owner_id === user.id));
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchListings();
    }, [user]);

    const handleDelete = async (productId) => {
        if (window.confirm('Are you sure you want to delete this listing?')) {
            try {
                const response = await fetch(`/products/${productId}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` },
                });
                if (response.ok) {
                    setListings(listings.filter(p => p.id !== productId));
                } else {
                    alert('Failed to delete listing.');
                }
            } catch (err) {
                alert('An error occurred.');
            }
        }
    };
    
    const handleEditClick = (product) => {
        setEditingProduct({ ...product });
        setIsModalOpen(true);
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`/products/${editingProduct.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    title: editingProduct.title,
                    description: editingProduct.description,
                    price: parseFloat(editingProduct.price),
                    category: editingProduct.category,
                })
            });
            if (response.ok) {
                setIsModalOpen(false);
                setEditingProduct(null);
                fetchListings(); // Refresh the list
            } else {
                alert('Failed to update product');
            }
        } catch(err) {
            alert('An error occurred during update');
        }
    };
    
    const handleModalInputChange = (e) => {
        const { name, value } = e.target;
        setEditingProduct(prev => ({ ...prev, [name]: value }));
    };


    if (loading) return <p>Loading your listings...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">My Listings</h1>
                <Link to="/add-product" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-medium">
                    + Add New
                </Link>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
                {listings.length === 0 ? (
                    <p className="text-center text-gray-500">You haven't listed any items yet.</p>
                ) : (
                    <div className="space-y-4">
                        {listings.map(product => (
                            <div key={product.id} className="flex items-center justify-between p-4 border rounded-md">
                                <div className="flex items-center space-x-4">
                                    <img src={product.image_url} alt={product.title} className="w-16 h-16 object-cover rounded-md" />
                                    <div>
                                        <h3 className="font-semibold text-lg">{product.title}</h3>
                                        <p className="text-gray-600">${product.price.toFixed(2)}</p>
                                    </div>
                                </div>
                                <div className="flex space-x-2">
                                    <button onClick={() => handleEditClick(product)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Edit</button>
                                    <button onClick={() => handleDelete(product.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            {isModalOpen && editingProduct && (
                 <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                     <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-lg">
                         <h2 className="text-2xl font-bold mb-4">Edit Listing</h2>
                         <form onSubmit={handleUpdate}>
                             {/* Form fields pre-filled with editingProduct data */}
                             <div className="mb-4">
                                <label>Title</label>
                                <input type="text" name="title" value={editingProduct.title} onChange={handleModalInputChange} className="w-full mt-1 p-2 border rounded" />
                             </div>
                            <div className="mb-4">
                                <label>Description</label>
                                <textarea name="description" value={editingProduct.description} onChange={handleModalInputChange} className="w-full mt-1 p-2 border rounded" />
                            </div>
                            <div className="mb-4">
                                <label>Price</label>
                                <input type="number" name="price" value={editingProduct.price} onChange={handleModalInputChange} className="w-full mt-1 p-2 border rounded" />
                            </div>
                             <div className="flex justify-end space-x-4 mt-6">
                                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
                                 <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Save Changes</button>
                             </div>
                         </form>
                     </div>
                 </div>
            )}
        </div>
    );
};

export default MyListings;