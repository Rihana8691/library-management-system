import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { FiArrowLeft, FiSave, FiClock, FiBookOpen, FiDollarSign, FiUsers, FiRefreshCw } from 'react-icons/fi';

const SettingsPage = () => {
    const [settings, setSettings] = useState({
        fineRatePerDay: 0.50,
        maxBorrowLimit: 5,
        defaultLoanDays: 14,
        membershipFee: 0,
        lateReturnGracePeriod: 1
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const response = await api.get('/api/admin/settings');
            if (response.data.data) {
                setSettings(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching settings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: parseFloat(value)
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        setMessage('');
        try {
            await api.put('/api/admin/settings', settings);
            setMessage('Settings saved successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Failed to save settings');
            setTimeout(() => setMessage(''), 3000);
        } finally {
            setSaving(false);
        }
    };

    const handleReset = () => {
        if (window.confirm('Reset all settings to default values?')) {
            setSettings({
                fineRatePerDay: 0.50,
                maxBorrowLimit: 5,
                defaultLoanDays: 14,
                membershipFee: 0,
                lateReturnGracePeriod: 1
            });
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-amber-700">Loading settings...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-800 to-amber-700 text-white shadow-lg">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/admin/dashboard')}
                            className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 px-3 py-2 rounded-lg transition"
                        >
                            <FiArrowLeft />
                            Back to Dashboard
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold">System Settings</h1>
                            <p className="text-amber-200 text-sm mt-1">Configure library rules and policies</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {message && (
                    <div className={`mb-6 p-4 rounded-lg ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {message}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Fine Settings */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-yellow-100 p-2 rounded-lg">
                                <FiDollarSign className="text-yellow-600 text-xl" />
                            </div>
                            <h2 className="text-xl font-bold text-amber-800">Fine Settings</h2>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Fine Rate Per Day ($)</label>
                                <input
                                    type="number"
                                    name="fineRatePerDay"
                                    value={settings.fineRatePerDay}
                                    onChange={handleChange}
                                    step="0.10"
                                    min="0"
                                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                                />
                                <p className="text-xs text-gray-500 mt-1">Amount charged per day for late returns</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Grace Period (days)</label>
                                <input
                                    type="number"
                                    name="lateReturnGracePeriod"
                                    value={settings.lateReturnGracePeriod}
                                    onChange={handleChange}
                                    min="0"
                                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                                />
                                <p className="text-xs text-gray-500 mt-1">Days allowed after due date before fines apply</p>
                            </div>
                        </div>
                    </div>

                    {/* Borrowing Rules */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-blue-100 p-2 rounded-lg">
                                <FiBookOpen className="text-blue-600 text-xl" />
                            </div>
                            <h2 className="text-xl font-bold text-amber-800">Borrowing Rules</h2>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Max Borrow Limit</label>
                                <input
                                    type="number"
                                    name="maxBorrowLimit"
                                    value={settings.maxBorrowLimit}
                                    onChange={handleChange}
                                    min="1"
                                    max="20"
                                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                                />
                                <p className="text-xs text-gray-500 mt-1">Maximum books a member can borrow at once</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Default Loan Period (days)</label>
                                <input
                                    type="number"
                                    name="defaultLoanDays"
                                    value={settings.defaultLoanDays}
                                    onChange={handleChange}
                                    min="1"
                                    max="60"
                                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                                />
                                <p className="text-xs text-gray-500 mt-1">Standard borrowing period for books</p>
                            </div>
                        </div>
                    </div>

                    {/* Membership Settings */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-green-100 p-2 rounded-lg">
                                <FiUsers className="text-green-600 text-xl" />
                            </div>
                            <h2 className="text-xl font-bold text-amber-800">Membership Settings</h2>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Membership Fee ($)</label>
                                <input
                                    type="number"
                                    name="membershipFee"
                                    value={settings.membershipFee}
                                    onChange={handleChange}
                                    min="0"
                                    step="5"
                                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                                />
                                <p className="text-xs text-gray-500 mt-1">Annual membership fee (0 for free)</p>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-purple-100 p-2 rounded-lg">
                                <FiRefreshCw className="text-purple-600 text-xl" />
                            </div>
                            <h2 className="text-xl font-bold text-amber-800">Actions</h2>
                        </div>
                        <div className="space-y-4">
                            <button
                                onClick={handleReset}
                                className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
                            >
                                Reset to Defaults
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="w-full bg-gradient-to-r from-amber-700 to-amber-600 text-white py-2 rounded-lg hover:from-amber-800 hover:to-amber-700 transition flex items-center justify-center gap-2"
                            >
                                {saving ? (
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    <>
                                        <FiSave />
                                        Save Settings
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Info Box */}
                <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-sm text-blue-800">
                        <strong>Note:</strong> Changes to these settings will affect all future transactions. 
                        Current active borrowings will not be affected.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
