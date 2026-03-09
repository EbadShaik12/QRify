import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { QRCodeSVG } from 'qrcode.react';
import { Trash2, ExternalLink, Activity, Clock, Lock, Zap } from 'lucide-react';
import { format } from 'date-fns';

const Dashboard = () => {
    const [qrs, setQrs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchQRs = async () => {
        try {
            const res = await axios.get(`http://${window.location.hostname}:5000/api/qr`);
            setQrs(res.data);
        } catch (err) {
            console.log("fetch error", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQRs();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this QR code?')) {
            try {
                await axios.delete(`http://${window.location.hostname}:5000/api/qr/${id}`);
                setQrs(qrs.filter(qr => qr._id !== id));
            } catch (err) {
                console.log(err);
            }
        }
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-4xl font-bold text-secondary">Your QR Codes</h1>
            </div>

            {qrs.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <QrCodeIcon className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                    <h3 className="text-xl font-medium text-gray-900 mb-2">No QR codes yet</h3>
                    <p className="text-gray-500">Get started by creating your first dynamic QR code.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {qrs.map(qr => (
                        <div key={qr._id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 group">
                            <div className="p-6 flex flex-col items-center border-b border-gray-50 bg-gray-50/50">
                                <div className="bg-white p-4 rounded-xl shadow-sm mb-4">
                                    <QRCodeSVG value={`http://${window.location.hostname}:5000/r/${qr.shortId}`} size={140} fgColor="#0f172a" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 text-center w-full truncate mb-1">{qr.name}</h3>
                                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wider">{qr.type}</span>
                            </div>

                            <div className="p-6">
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Activity className="w-4 h-4 mr-3 text-blue-500" />
                                        <span className="font-medium">{qr.scans} Scans</span>
                                    </div>
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Clock className="w-4 h-4 mr-3 text-gray-400" />
                                        <span>Created {format(new Date(qr.createdAt), 'MMM d, yyyy')}</span>
                                    </div>
                                    {qr.password && (
                                        <div className="flex items-center text-sm text-amber-600">
                                            <Lock className="w-4 h-4 mr-3" />
                                            <span>Password Protected</span>
                                        </div>
                                    )}
                                    {qr.oneTime && (
                                        <div className="flex items-center text-sm text-purple-600">
                                            <Zap className="w-4 h-4 mr-3" />
                                            <span>Single Use</span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <a href={`http://${window.location.hostname}:5000/r/${qr.shortId}`} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center text-sm font-medium text-primary hover:text-indigo-800 transition-colors">
                                        Visit Link <ExternalLink className="w-4 h-4 ml-1" />
                                    </a>
                                    <button onClick={() => handleDelete(qr._id)} className="text-red-400 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-lg">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;

const QrCodeIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="5" height="5" x="3" y="3" rx="1" />
        <rect width="5" height="5" x="16" y="3" rx="1" />
        <rect width="5" height="5" x="3" y="16" rx="1" />
        <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
        <path d="M21 21v.01" />
        <path d="M12 7v3a2 2 0 0 1-2 2H7" />
        <path d="M3 12h.01" />
        <path d="M12 3h.01" />
        <path d="M12 16v.01" />
        <path d="M16 12h1" />
        <path d="M21 12v.01" />
        <path d="M12 21v-1" />
    </svg>
);
