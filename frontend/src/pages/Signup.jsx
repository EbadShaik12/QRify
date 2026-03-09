import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`http://${window.location.hostname}:5000/api/auth/signup`, formData);
            login(res.data.token, res.data.user);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.msg || 'An error occurred');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center px-4">
            <div className="glass p-10 rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden">
                <h2 className="text-4xl font-extrabold text-center mb-8 text-secondary">Create Account</h2>
                {error && <p className="bg-red-100 text-red-600 p-3 rounded-lg mb-6 text-center font-medium shadow-sm">{error}</p>}
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="relative">
                        <input type="text" name="name" required placeholder="Full Name" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm bg-white/50 backdrop-blur-sm" />
                    </div>
                    <div className="relative">
                        <input type="email" name="email" required placeholder="Email Address" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm bg-white/50 backdrop-blur-sm" />
                    </div>
                    <div className="relative">
                        <input type="password" name="password" required placeholder="Password" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm bg-white/50 backdrop-blur-sm" />
                    </div>
                    <button type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-bold text-lg hover:bg-indigo-700 hover:shadow-lg transition-all transform hover:-translate-y-0.5 mt-2">
                        Sign Up
                    </button>
                </form>
                <p className="mt-8 text-center text-gray-600 font-medium">
                    Already have an account? <Link to="/login" className="text-primary hover:text-indigo-800 hover:underline transition-all">Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
