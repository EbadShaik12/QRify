import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Settings, Lock, Calendar, Zap, Link as LinkIcon, Edit3, Mail, Phone, Wifi, CheckCircle2 } from 'lucide-react';

const CreateQR = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        type: 'url',
        content: { url: '' },
        destinationUrl: '',
        expiresAt: '',
        password: '',
        oneTime: false
    });
    const [loading, setLoading] = useState(false);

    const typeIcons = {
        url: <LinkIcon className="w-5 h-5" />,
        text: <Edit3 className="w-5 h-5" />,
        email: <Mail className="w-5 h-5" />,
        phone: <Phone className="w-5 h-5" />,
        wifi: <Wifi className="w-5 h-5" />,
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (name === 'oneTime') {
            setFormData(prev => ({ ...prev, [name]: checked }));
        } else if (name.startsWith('content.')) {
            const field = name.split('.')[1];
            setFormData(prev => ({ ...prev, content: { ...prev.content, [field]: value } }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value,
                // Reset content when type changes
                ...(name === 'type' ? { content: {} } : {})
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Set destinationUrl based on content if not explicitly URL
        let payload = { ...formData };
        if (payload.type === 'url') {
            payload.destinationUrl = payload.content.url;
        }

        try {
            await axios.post(`http://${window.location.hostname}:5000/api/qr/create`, payload);
            navigate('/dashboard');
        } catch (err) {
            console.log("create qr error:", err);
            alert('Error creating QR Code');
        } finally {
            setLoading(false);
        }
    };

    const renderContentFields = () => {
        switch (formData.type) {
            case 'url':
                return (
                    <div className="mb-4 animate-fade-in-up">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Destination URL</label>
                        <input type="url" name="content.url" required placeholder="https://example.com" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all" />
                    </div>
                );
            case 'text':
                return (
                    <div className="mb-4 animate-fade-in-up">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Your Text Message</label>
                        <textarea name="content.text" required rows="4" placeholder="Enter text here..." onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all"></textarea>
                    </div>
                );
            case 'email':
                return (
                    <div className="space-y-4 animate-fade-in-up">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <input type="email" name="content.email" required placeholder="info@example.com" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Subject (Optional)</label>
                            <input type="text" name="content.subject" placeholder="Meeting inquiry" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Body (Optional)</label>
                            <textarea name="content.body" rows="3" placeholder="Hello..." onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all"></textarea>
                        </div>
                    </div>
                );
            case 'phone':
                return (
                    <div className="mb-4 animate-fade-in-up">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <input type="tel" name="content.phone" required placeholder="+1234567890" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all" />
                    </div>
                );
            case 'wifi':
                return (
                    <div className="space-y-4 animate-fade-in-up">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Network Name (SSID)</label>
                            <input type="text" name="content.ssid" required placeholder="MyWiFiNetwork" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <input type="text" name="content.password" placeholder="wifi_password" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Encryption Type</label>
                            <select name="content.encryption" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all bg-white">
                                <option value="WPA">WPA/WPA2</option>
                                <option value="WEP">WEP</option>
                                <option value="nopass">None</option>
                            </select>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <h1 className="text-4xl font-extrabold text-secondary mb-10 text-center">Create New QR Code</h1>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                <form onSubmit={handleSubmit} className="p-8 md:p-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                                QR Code Name <span className="text-red-500 ml-1">*</span>
                            </label>
                            <input type="text" name="name" required placeholder="e.g. Campaign Summer 24" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">QR Content Type</label>
                            <div className="relative">
                                <select name="type" value={formData.type} onChange={handleChange} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all bg-white appearance-none cursor-pointer">
                                    <option value="url">Website URL</option>
                                    <option value="text">Plain Text</option>
                                    <option value="email">Send Email</option>
                                    <option value="phone">Phone Call</option>
                                    <option value="wifi">WiFi Network</option>
                                </select>
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary pointer-events-none">
                                    {typeIcons[formData.type] || <LinkIcon className="w-5 h-5" />}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-2xl mb-10 border border-gray-100 shadow-inner">
                        <h3 className="text-lg font-bold text-secondary mb-6 flex items-center"><Edit3 className="w-5 h-5 mr-2 text-primary" /> Content Details</h3>
                        {renderContentFields()}
                    </div>

                    <div className="mb-10">
                        <h3 className="text-xl font-bold text-secondary mb-6 flex items-center border-b pb-4"><Settings className="w-6 h-6 mr-3 text-primary" /> Advanced Options <span className="ml-2 text-sm text-gray-400 font-normal border border-gray-200 px-2 py-0.5 rounded-full bg-white">(Optional)</span></h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                            <div className="bg-white p-5 rounded-xl border object-contain border-gray-200 hover:border-primary/50 transition-colors shadow-sm group">
                                <label className="flex items-center text-sm font-bold text-gray-700 mb-4 cursor-pointer">
                                    <Lock className="w-5 h-5 mr-2 text-purple-500 group-hover:scale-110 transition-transform" /> Password Protection
                                </label>
                                <input type="password" name="password" placeholder="Leave empty for public" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none shadow-sm transition-all text-sm" />
                                <p className="text-xs text-gray-500 mt-2">Require users to enter a password before viewing.</p>
                            </div>

                            <div className="bg-white p-5 rounded-xl border border-gray-200 hover:border-primary/50 transition-colors shadow-sm group">
                                <label className="flex items-center text-sm font-bold text-gray-700 mb-4 cursor-pointer">
                                    <Calendar className="w-5 h-5 mr-2 text-blue-500 group-hover:scale-110 transition-transform" /> Expiration Date
                                </label>
                                <input type="datetime-local" name="expiresAt" onChange={handleChange} className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none shadow-sm transition-all text-sm" />
                                <p className="text-xs text-gray-500 mt-2">QR code will become inactive after this date.</p>
                            </div>

                            <div className="bg-white p-5 rounded-xl border border-gray-200 hover:border-primary/50 transition-colors shadow-sm md:col-span-2 group flex items-start">
                                <div className="flex items-center h-5 mt-1">
                                    <input id="oneTime" name="oneTime" type="checkbox" onChange={handleChange} className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary focus:ring-2 cursor-pointer transition-all" />
                                </div>
                                <div className="ml-4">
                                    <label htmlFor="oneTime" className="text-sm font-bold text-gray-700 flex items-center cursor-pointer">
                                        <Zap className="w-5 h-5 mr-2 text-yellow-500 group-hover:scale-110 transition-transform" /> One-Time Scan
                                    </label>
                                    <p className="text-xs text-gray-500 mt-1">The QR code will automatically deactivate after its first successful scan.</p>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="flex justify-end pt-6 border-t border-gray-100">
                        <button type="submit" disabled={loading} className="px-10 py-4 bg-primary text-white text-lg rounded-full font-bold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center disabled:opacity-70 disabled:hover:translate-y-0">
                            {loading ? 'Creating...' : <><CheckCircle2 className="w-6 h-6 mr-2" /> Generate QR Code</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateQR;
