import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';

const CATEGORIES = ["Electronics", "Fashion", "Home & Garden", "Books", "Toys & Games", "Other"];

const AddProduct = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [imageFiles, setImageFiles] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { token } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setImageFiles(files);

        const previews = files.map(file => URL.createObjectURL(file));
        setImagePreviews(previews);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (imageFiles.length === 0) {
            setError("Please upload at least one image for the product.");
            return;
        }

        setIsLoading(true);
        let uploadedImageUrls = [];

        // Step 1: Upload images
        try {
            const formData = new FormData();
            imageFiles.forEach(file => formData.append('files', file));

            const imgResponse = await fetch('/upload-images/', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData,
            });

            if (!imgResponse.ok) throw new Error('Image upload failed.');
            
            const imgData = await imgResponse.json();
            uploadedImageUrls = imgData.image_urls;

        } catch (err) {
            setError(err.message || 'An error occurred during image upload.');
            setIsLoading(false);
            return;
        }

        // Step 2: Create product with uploaded image URLs
        try {
            const productResponse = await fetch('/products/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    title, description, price: parseFloat(price), category,
                    image_urls: uploadedImageUrls
                }),
            });

            if (productResponse.ok) {
                setSuccess('Product listed successfully!');
                setTimeout(() => navigate('/my-listings'), 1500);
            } else {
                const errorData = await productResponse.json();
                setError(errorData.detail || 'Failed to add product.');
            }
        } catch (err) {
            setError('An error occurred. Please try again later.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-10">
            <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">List a New Item</h2>
                {/* ... (form and other JSX as before, but modify the image input) ... */}
                 <div className="mb-6">
                     <label className="block text-gray-700 text-sm font-bold mb-2">Product Images</label>
                     <input type="file" multiple onChange={handleImageChange} accept="image/*" className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100" />
                     <div className="mt-4 grid grid-cols-3 gap-4">
                        {imagePreviews.map((preview, index) => (
                            <img key={index} src={preview} alt={`preview ${index}`} className="w-full h-24 object-cover rounded-md" />
                        ))}
                     </div>
                 </div>
                {/* ... (rest of the form and submit button) ... */}
            </div>
        </div>
    );
};
export default AddProduct;