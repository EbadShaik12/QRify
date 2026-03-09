import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { QrCode, LogOut, User, LayoutDashboard, PlusCircle } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="fixed top-0 w-full glass z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
                    <QrCode className="w-8 h-8" />
                    <span>QRify</span>
                </Link>
                <div className="flex items-center gap-6 font-medium">
                    {user ? (
                        <>
                            <Link to="/dashboard" className="flex items-center gap-2 hover:text-primary transition-colors">
                                <LayoutDashboard className="w-5 h-5" />
                                <span className="hidden sm:inline">Dashboard</span>
                            </Link>
                            <Link to="/create" className="flex items-center gap-2 hover:text-primary transition-colors">
                                <PlusCircle className="w-5 h-5" />
                                <span className="hidden sm:inline">Create QR</span>
                            </Link>
                            <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 hover:text-red-700 transition-colors">
                                <LogOut className="w-5 h-5" />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hover:text-primary transition-colors">Login</Link>
                            <Link to="/signup" className="px-5 py-2 bg-primary text-white rounded-full hover:bg-indigo-700 transition-all font-semibold shadow-lg hover:shadow-xl">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
