import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext, AuthContext } from '../App';

const ProductDetail = () => {
    const { productId } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [mainImage, setMainImage] = useState('');
    
    const { addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`/products/${productId}`);
                if (!response.ok) throw new Error('Product not found');
                const data = await response.json();
                setProduct(data);
                if (data.images && data.images.length > 0) {
                    setMainImage(data.images[0].url);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [productId]);
    
    // ... (handleAddToCart function remains the same)

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!product) return <div>Product not found.</div>;

    return (
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Image Gallery */}
                <div>
                    <div className="w-full h-96 mb-4">
                        <img src={`/${mainImage}`} alt={product.title} className="w-full h-full object-cover rounded-lg shadow-md" />
                    </div>
                    <div className="flex space-x-2">
                        {product.images.map(image => (
                            <img 
                                key={image.id}
                                src={`/${image.url}`} 
                                alt="thumbnail" 
                                onClick={() => setMainImage(image.url)}
                                className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 ${mainImage === image.url ? 'border-green-500' : 'border-transparent'}`} 
                            />
                        ))}
                    </div>
                </div>

                {/* Product Details */}
                <div>
                    {/* ... (details section from before: category, title, price, description, add to cart button) ... */}
                </div>
            </div>
        </div>
    );
};
export default ProductDetail;