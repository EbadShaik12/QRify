import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { QrCode, ShieldCheck, Zap, Globe, Lock, Clock } from 'lucide-react';

const Landing = () => {
    const { user } = React.useContext(AuthContext);

    if (user) {
        return <Navigate to="/dashboard" />;
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center text-center px-4">
            <div className="max-w-4xl pt-20 pb-16">
                <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600 mb-6 drop-shadow-sm">
                    Dynamic QR Codes for Everything
                </h1>
                <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                    Create trackable, dynamic QR codes with expiration, password protection, and one-time use features. Custom redirect links tailored to your needs.
                </p>
                <Link to="/signup" className="px-10 py-4 bg-primary text-white text-lg rounded-full font-bold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all">
                    Get Started for Free
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full px-4 mb-20 animate-fade-in-up">
                <FeatureCard
                    icon={<Globe className="w-10 h-10 text-blue-500" />}
                    title="Dynamic Redirects"
                    desc="Update where your QR code points anytime without changing the code itself."
                />
                <FeatureCard
                    icon={<Zap className="w-10 h-10 text-yellow-500" />}
                    title="Scan Tracking"
                    desc="Monitor how many times your QR codes have been scanned."
                />
                <FeatureCard
                    icon={<Lock className="w-10 h-10 text-purple-500" />}
                    title="Secure Access"
                    desc="Protect sensitive destination links with a password or set them to expire automatically."
                />
            </div>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="glass p-8 rounded-2xl flex flex-col items-center hover:shadow-2xl transition-shadow text-center">
        <div className="mb-4 bg-gray-100 p-4 rounded-full">{icon}</div>
        <h3 className="text-2xl font-bold mb-3 text-secondary">{title}</h3>
        <p className="text-gray-600">{desc}</p>
    </div>
);

export default Landing;
