import React, { useState } from 'react';
import { FiMail, FiPhone, FiCheck, FiSend } from 'react-icons/fi';
import api from '../services/api';

const OTPVerification = ({ type, identifier, onVerified, onClose }) => {
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [otpSent, setOtpSent] = useState(false);

    const sendOTP = async () => {
        setSending(true);
        setError('');
        try {
            const endpoint = type === 'email' 
                ? '/api/auth/send-email-otp' 
                : '/api/auth/send-sms-otp';
            const payload = type === 'email' 
                ? { email: identifier } 
                : { phone: identifier };
            
            const response = await api.post(endpoint, payload);
            if (response.data.success) {
                setOtpSent(true);
                setSuccess('OTP sent! Check your ' + type);
            } else {
                setError(response.data.message);
            }
        } catch (err) {
            setError('Failed to send OTP');
        } finally {
            setSending(false);
        }
    };

    const verifyOTP = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await api.post('/api/auth/verify-otp', {
                identifier,
                otp
            });
            if (response.data.success) {
                setSuccess('Verified successfully!');
                setTimeout(() => {
                    onVerified();
                }, 1500);
            } else {
                setError(response.data.message);
            }
        } catch (err) {
            setError('Verification failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-amber-800">
                        Verify {type === 'email' ? 'Email' : 'Phone Number'}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        ✕
                    </button>
                </div>

                <div className="text-center mb-6">
                    <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                        {type === 'email' ? (
                            <FiMail className="text-amber-600 text-2xl" />
                        ) : (
                            <FiPhone className="text-amber-600 text-2xl" />
                        )}
                    </div>
                    <p className="text-gray-600">
                        {type === 'email' 
                            ? `We'll send a verification code to: ${identifier}`
                            : `We'll send a verification code to: ${identifier}`}
                    </p>
                </div>

                {!otpSent ? (
                    <button
                        onClick={sendOTP}
                        disabled={sending}
                        className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-amber-700 transition disabled:opacity-50"
                    >
                        {sending ? (
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <>
                                <FiSend />
                                Send Verification Code
                            </>
                        )}
                    </button>
                ) : (
                    <>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Enter 6-digit code
                            </label>
                            <input
                                type="text"
                                maxLength={6}
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                                placeholder="000000"
                                className="w-full px-4 py-3 border border-amber-200 rounded-lg text-center text-2xl tracking-wider focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                            />
                        </div>

                        <button
                            onClick={verifyOTP}
                            disabled={loading || otp.length !== 6}
                            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition disabled:opacity-50"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    <FiCheck />
                                    Verify
                                </>
                            )}
                        </button>
                    </>
                )}

                {error && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-600 text-sm">
                        {success}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OTPVerification;
