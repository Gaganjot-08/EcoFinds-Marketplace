import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../App';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Use the useContext hook to get the setToken function from the AuthContext provided by App.js
    const { setToken } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // FastAPI's OAuth2PasswordRequestForm expects data in this specific 'x-www-form-urlencoded' format.
        const formData = new URLSearchParams();
        formData.append('username', email); // The backend's form expects the email in the 'username' field.
        formData.append('password', password);

        try {
            // 1. Send the login request to the backend's /token endpoint.
            const response = await fetch('/token', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: formData,
            });

            // 2. Check if the login was successful.
            if (response.ok) {
                const data = await response.json();

                // 3. This is the most critical step: update the token in the main App's state.
                // This will cause App.js to re-render, recognize the user is logged in, and
                // pass the new token down to all other components.
                setToken(data.access_token);
                
                // 4. Save the token in localStorage to persist the session across page reloads.
                localStorage.setItem('token', data.access_token);
                
                // 5. Redirect to the homepage.
                navigate('/');
            } else {
                // If the backend returns an error (e.g., 401 Unauthorized for wrong password), display it.
                const errorData = await response.json();
                setError(errorData.detail || 'Login failed. Please check your credentials.');
            }
        } catch (err) {
            // This catches network errors (e.g., if the backend server is not running).
            setError('A network error occurred. Please ensure the server is running and try again.');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10">
            <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Welcome Back!</h2>
                {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email</label>
                        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 border rounded-md" required />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Password</label>
                        <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 border rounded-md" required />
                    </div>
                    <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700">Login</button>
                </form>
                <p className="text-center text-sm text-gray-600 mt-4">
                    Don't have an account? <Link to="/signup" className="text-green-600 hover:underline">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;