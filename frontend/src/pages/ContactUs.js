import React, { useState } from 'react';

const ContactUs = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [responseMsg, setResponseMsg] = useState('');
    const [isError, setIsError] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setResponseMsg('');
        setIsError(false);

        try {
            const response = await fetch('/contact/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            if (response.ok) {
                setResponseMsg(data.message);
                setFormData({ name: '', email: '', message: '' }); // Clear form
            } else {
                throw new Error(data.detail || 'Failed to send message.');
            }
        } catch (err) {
            setResponseMsg(err.message);
            setIsError(true);
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-10">
            <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Get in Touch</h2>
                <p className="text-center text-gray-500 mb-8">Have a question or feedback? Fill out the form below and we'll get back to you as soon as possible.</p>
                
                {responseMsg && (
                    <div className={`p-4 mb-4 rounded-md ${isError ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {responseMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Name</label>
                        <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="w-full p-3 border rounded-md" required />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email</label>
                        <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="w-full p-3 border rounded-md" required />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Message</label>
                        <textarea name="message" id="message" rows="5" value={formData.message} onChange={handleChange} className="w-full p-3 border rounded-md" required></textarea>
                    </div>
                    <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 transition-colors">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ContactUs;