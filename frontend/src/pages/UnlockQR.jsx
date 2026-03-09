import React, { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Lock, Unlock } from 'lucide-react';

const UnlockQR = () => {
    const { shortId } = useParams();
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [content, setContent] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await axios.post(`http://${window.location.hostname}:5000/api/qr/unlock/${shortId}`, { password });
            if (res.data.success) {
                if (res.data.type === 'url') {
                    window.location.href = res.data.destinationUrl || res.data.content.url;
                } else {
                    setContent(res.data);
                }
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Invalid password or expired code');
        } finally {
            setLoading(false);
        }
    };

    if (content) {
        if (content.type === 'text') {
            return (
                <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                    <div className="glass p-10 rounded-2xl max-w-lg w-full shadow-2xl animate-fade-in-up">
                        <h2 className="text-3xl font-extrabold text-secondary mb-6 flex items-center gap-3"><Unlock className="text-green-500 w-8 h-8" /> Unlocked Text</h2>
                        <div className="bg-white p-6 rounded-xl border border-gray-100 whitespace-pre-wrap text-gray-800 text-lg shadow-inner">
                            {content.content.text}
                        </div>
                    </div>
                </div>
            );
        }
        if (content.type === 'wifi') {
            return (
                <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                    <div className="glass p-10 rounded-2xl max-w-lg w-full shadow-2xl animate-fade-in-up">
                        <h2 className="text-3xl font-extrabold text-secondary mb-6 flex items-center gap-3"><Unlock className="text-green-500 w-8 h-8" /> Unlocked WiFi</h2>
                        <div className="bg-white p-6 rounded-xl border border-gray-100 space-y-4 shadow-inner">
                            <p className="text-gray-600"><strong className="text-gray-900 block mb-1 text-sm uppercase tracking-wide">Network Name (SSID)</strong> <span className="text-xl font-medium">{content.content.ssid}</span></p>
                            <p className="text-gray-600"><strong className="text-gray-900 block mb-1 text-sm uppercase tracking-wide">Password</strong> <span className="font-mono bg-gray-100 px-3 py-1 rounded-md text-lg">{content.content.password}</span></p>
                            <p className="text-gray-600"><strong className="text-gray-900 block mb-1 text-sm uppercase tracking-wide">Encryption</strong> {content.content.encryption}</p>
                        </div>
                    </div>
                </div>
            );
        }
        // Handle others or generic fallback
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="glass p-10 rounded-2xl max-w-lg w-full shadow-2xl text-center">
                    <h2 className="text-3xl font-extrabold text-secondary mb-4">Content Unlocked</h2>
                    <p className="text-gray-600 mb-6 font-medium text-lg text-left bg-white p-4 rounded-xl">Type: {content.type}</p>
                    <pre className="text-left bg-gray-800 text-green-400 p-6 rounded-xl overflow-auto text-sm shadow-inner">{JSON.stringify(content.content, null, 2)}</pre>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center px-4">
            <div className="glass p-10 rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden backdrop-blur-xl border border-white/40">

                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 via-primary to-blue-500"></div>

                <div className="flex justify-center mb-8">
                    <div className="bg-purple-100 p-5 rounded-full shadow-inner ring-4 ring-purple-50">
                        <Lock className="w-12 h-12 text-purple-600" />
                    </div>
                </div>

                <h2 className="text-3xl font-extrabold text-center mb-3 text-secondary tracking-tight">Protected Content</h2>
                <p className="text-center text-gray-500 mb-8 font-medium">This QR code is secured. Please enter the password to view the destination.</p>

                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-lg animate-shake">
                        <p className="text-red-700 font-medium text-sm">{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="relative group">
                        <input
                            type="password"
                            required
                            placeholder="Enter Access Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-5 pr-5 py-4 bg-white/70 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-medium text-gray-700 text-lg shadow-sm group-hover:bg-white"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-secondary text-white py-4 rounded-2xl font-bold text-lg hover:bg-gray-800 focus:ring-4 focus:ring-gray-300 transition-all transform hover:-translate-y-1 mt-4 shadow-xl disabled:opacity-70 disabled:hover:translate-y-0"
                    >
                        {loading ? 'Verifying...' : 'Unlock Content'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UnlockQR;
