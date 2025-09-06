import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../App';

const UserDashboard = () => {
    const { user, token, setUser, logout } = useContext(AuthContext);
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (user) {
            setUsername(user.username);
            setEmail(user.email);
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const response = await fetch('/users/me/', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ username, email })
            });

            if (response.ok) {
                const updatedUser = await response.json();
                setUser(updatedUser); // Update user in context
                setSuccess('Profile updated successfully!');
                
                // If email was changed, user needs to log in again with new email
                if (user.email !== email) {
                    setTimeout(() => {
                        logout(); // Force logout
                    }, 2000);
                }

            } else {
                const errorData = await response.json();
                setError(errorData.detail || 'Failed to update profile.');
            }
        } catch (err) {
            setError('An error occurred.');
        }
    };
    
    if (!user) {
        return <p>Loading...</p>
    }

    return (
        <div className="max-w-2xl mx-auto mt-10">
            <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="flex items-center space-x-4 mb-8">
                    <img
                        className="w-20 h-20 rounded-full object-cover"
                        src={`https://ui-avatars.com/api/?name=${username}&background=0D8ABC&color=fff&size=128`}
                        alt="User Avatar"
                    />
                    <div>
                         <h1 className="text-3xl font-bold text-gray-800">User Dashboard</h1>
                         <p className="text-gray-500">Edit your profile information below.</p>
                    </div>
                </div>

                {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</p>}
                {success && <p className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</p>}
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                            Username
                        </label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            required
                        />
                         {user && user.email !== email && (
                            <p className="text-sm text-yellow-600 mt-2">Warning: Changing your email will require you to log in again.</p>
                        )}
                    </div>
                    <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors">
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UserDashboard;