import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { FiBookOpen, FiClock, FiLogOut, FiUser, FiCalendar } from 'react-icons/fi';

const MemberDashboard = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchUserData();
    }, []);

    const fetchUserData = async () => {
        try {
            const response = await api.get('/api/auth/me');
            setUser(response.data.data.user);
        } catch (error) {
            console.error('Error fetching user:', error);
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-amber-700">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-800 to-amber-700 text-white shadow-lg">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold">Library Management System</h1>
                            <p className="text-amber-200 text-sm mt-1">Member Dashboard</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 px-4 py-2 rounded-lg transition-all duration-200"
                        >
                            <FiLogOut />
                            Logout
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {/* Welcome Section */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <div className="flex items-center gap-4">
                        <div className="bg-amber-100 p-3 rounded-full">
                            <FiUser className="text-amber-700 text-2xl" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-amber-800">Welcome, {user?.name}!</h2>
                            <p className="text-amber-600 mt-1">Member ID: {user?.membership?.memberId || 'Not assigned'}</p>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                        <FiBookOpen className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Books Borrowed</p>
                        <p className="text-3xl font-bold">{user?.stats?.totalBooksBorrowed || 0}</p>
                    </div>
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
                        <FiClock className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Currently Reading</p>
                        <p className="text-3xl font-bold">{user?.stats?.currentlyBorrowed || 0}</p>
                    </div>
                    <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-6 text-white shadow-lg">
                        <FiCalendar className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Member Since</p>
                        <p className="text-lg font-bold">{new Date(user?.createdAt).toLocaleDateString()}</p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                        <h3 className="text-lg font-semibold text-amber-800 mb-2">Browse Books</h3>
                        <p className="text-amber-600 text-sm mb-4">Explore our collection of books</p>
                        <button className="text-amber-600 hover:text-amber-800 font-medium">Browse Now →</button>
                    </div>
                    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                        <h3 className="text-lg font-semibold text-amber-800 mb-2">My Borrowings</h3>
                        <p className="text-amber-600 text-sm mb-4">View your borrowed books</p>
                        <button className="text-amber-600 hover:text-amber-800 font-medium">View →</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MemberDashboard;
