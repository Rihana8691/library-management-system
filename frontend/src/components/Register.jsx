import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import OTPVerification from './OTPVerification';
import { FiEye, FiEyeOff, FiMail, FiLock, FiUser, FiPhone, FiUserPlus, FiCheck } from 'react-icons/fi';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [showEmailOTP, setShowEmailOTP] = useState(false);
    const [showPhoneOTP, setShowPhoneOTP] = useState(false);
    const [emailVerified, setEmailVerified] = useState(false);
    const [phoneVerified, setPhoneVerified] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Check if verification is needed
        if (!emailVerified) {
            setShowEmailOTP(true);
            return;
        }
        
        if (formData.phone && !phoneVerified) {
            setShowPhoneOTP(true);
            return;
        }
        
        // Proceed with registration
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const response = await api.post('/api/auth/register', formData);
            if (response.data.success) {
                setSuccess('Registration successful! Redirecting to login...');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                setError(response.data.message);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-amber-50 to-orange-50">
                <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
                    <div className="text-center mb-8">
                        <div className="bg-gradient-to-r from-amber-700 to-amber-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <span className="text-3xl">í³š</span>
                        </div>
                        <h2 className="text-2xl font-bold text-amber-900">Create Account</h2>
                        <p className="text-amber-600 mt-2">Join our library community</p>
                    </div>

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm text-center">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-600 text-sm text-center">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400" />
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full pl-10 pr-4 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
                            />
                        </div>

                        <div className="relative">
                            <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400" />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className={`w-full pl-10 pr-4 py-3 border rounded-lg outline-none transition ${
                                    emailVerified ? 'border-green-500 bg-green-50' : 'border-amber-200 focus:ring-2 focus:ring-amber-500'
                                }`}
                            />
                            {emailVerified && (
                                <FiCheck className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500" />
                            )}
                        </div>

                        <div className="relative">
                            <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400" />
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full pl-10 pr-12 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-amber-400 hover:text-amber-600"
                            >
                                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                            </button>
                        </div>

                        <div className="relative">
                            <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400" />
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone (optional)"
                                value={formData.phone}
                                onChange={handleChange}
                                className={`w-full pl-10 pr-4 py-3 border rounded-lg outline-none transition ${
                                    phoneVerified ? 'border-green-500 bg-green-50' : 'border-amber-200 focus:ring-2 focus:ring-amber-500'
                                }`}
                            />
                            {phoneVerified && (
                                <FiCheck className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500" />
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-amber-700 to-amber-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:from-amber-800 hover:to-amber-700 transition disabled:opacity-50"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    <FiUserPlus />
                                    Create Account
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center mt-6 text-amber-600">
                        Already have an account?{' '}
                        <a href="/login" className="text-amber-700 font-semibold hover:underline">
                            Sign In
                        </a>
                    </p>
                </div>
            </div>

            {/* OTP Modals */}
            {showEmailOTP && (
                <OTPVerification
                    type="email"
                    identifier={formData.email}
                    onVerified={() => {
                        setEmailVerified(true);
                        setShowEmailOTP(false);
                        // If phone exists, show phone OTP next
                        if (formData.phone && !phoneVerified) {
                            setShowPhoneOTP(true);
                        } else {
                            handleSubmit(new Event('submit'));
                        }
                    }}
                    onClose={() => setShowEmailOTP(false)}
                />
            )}

            {showPhoneOTP && (
                <OTPVerification
                    type="phone"
                    identifier={formData.phone}
                    onVerified={() => {
                        setPhoneVerified(true);
                        setShowPhoneOTP(false);
                        handleSubmit(new Event('submit'));
                    }}
                    onClose={() => setShowPhoneOTP(false)}
                />
            )}
        </>
    );
};

export default Register;
