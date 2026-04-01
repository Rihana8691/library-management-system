import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import AddLibrarianModal from '../../components/admin/AddLibrarianModal';
import AddAdminModal from '../../components/admin/AddAdminModal';
import { FiUsers, FiBookOpen, FiUserCheck, FiLogOut, FiTrendingUp, FiClock, FiDollarSign, FiUserPlus, FiShield } from 'react-icons/fi';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showAddLibrarian, setShowAddLibrarian] = useState(false);
    const [showAddAdmin, setShowAddAdmin] = useState(false);
    const navigate = useNavigate();

    const fetchStats = useCallback(async () => {
        try {
            const response = await api.get('/api/admin/dashboard/stats');
            setStats(response.data.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const statCards = [
        { 
            icon: FiUsers, 
            label: 'Total Members', 
            value: stats?.totalMembers || 0, 
            color: 'from-blue-500 to-blue-600',
            onClick: () => navigate('/admin/members'),
            clickable: true 
        },
        { 
            icon: FiUserCheck, 
            label: 'Librarians', 
            value: stats?.totalLibrarians || 0, 
            color: 'from-green-500 to-green-600',
            onClick: () => navigate('/admin/librarians'),
            clickable: true 
        },
        { 
            icon: FiBookOpen, 
            label: 'Total Books', 
            value: stats?.totalBooks || 0, 
            color: 'from-purple-500 to-purple-600',
            onClick: () => navigate('/admin/books'),
            clickable: true 
        },
        { 
            icon: FiTrendingUp, 
            label: 'Books Borrowed', 
            value: stats?.booksBorrowed || 0, 
            color: 'from-orange-500 to-orange-600',
            onClick: () => navigate('/admin/borrowed-books'),
            clickable: true 
        },  
        { 
            icon: FiClock, 
            label: 'Overdue Books', 
            value: stats?.overdueBooks || 0, 
            color: 'from-red-500 to-red-600',
            onClick: () => navigate('/admin/overdue-books'),
            clickable: true 
        },
        { 
            icon: FiDollarSign, 
            label: 'Fines Collected', 
            value: `$${stats?.totalFinesCollected || 0}`, 
            color: 'from-yellow-500 to-yellow-600',
            onClick: () => navigate('/admin/fines'),
            clickable: true 
        },
    ];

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
                            <p className="text-amber-200 text-sm mt-1">Admin Dashboard</p>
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
                {/* Welcome Section with Action Buttons */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <div className="flex justify-between items-center flex-wrap gap-4">
                        <div>
                            <h2 className="text-2xl font-bold text-amber-800">Welcome, Admin!</h2>
                            <p className="text-amber-600 mt-1">Here's an overview of your library's performance.</p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowAddAdmin(true)}
                                className="bg-gradient-to-r from-purple-700 to-purple-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:from-purple-800 hover:to-purple-700 transition"
                            >
                                <FiShield />
                                Add Admin
                            </button>
                            <button
                                onClick={() => setShowAddLibrarian(true)}
                                className="bg-gradient-to-r from-amber-700 to-amber-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:from-amber-800 hover:to-amber-700 transition"
                            >
                                <FiUserPlus />
                                Add Librarian
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stats Grid - Clickable cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {statCards.map((stat, index) => (
                        <div 
                            key={index} 
                            onClick={stat.clickable ? stat.onClick : undefined}
                            className={`bg-gradient-to-r ${stat.color} rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1 ${stat.clickable ? 'cursor-pointer hover:scale-105' : ''}`}
                        >
                            <div className="flex items-center justify-between">
                                <stat.icon className="text-4xl opacity-80" />
                                <span className="text-3xl font-bold">{stat.value}</span>
                            </div>
                            <p className="mt-3 text-sm opacity-90">{stat.label}</p>
                            {stat.clickable && (
                                <p className="mt-2 text-xs opacity-70">Click to view details →</p>
                            )}
                        </div>
                    ))}
                </div>

                {/* Quick Actions - All clickable */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div 
                        onClick={() => setShowAddLibrarian(true)}
                        className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer hover:scale-105 transform duration-200"
                    >
                        <h3 className="text-lg font-semibold text-amber-800 mb-2">Add Librarian</h3>
                        <p className="text-amber-600 text-sm mb-4">Create new librarian accounts</p>
                        <span className="text-amber-600 hover:text-amber-800 font-medium">Add Librarian →</span>
                    </div>
                    <div 
                        onClick={() => navigate('/admin/reports')}
                        className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer hover:scale-105 transform duration-200"
                    >
                        <h3 className="text-lg font-semibold text-amber-800 mb-2">View Reports</h3>
                        <p className="text-amber-600 text-sm mb-4">Monthly and yearly analytics</p>
                        <span className="text-amber-600 hover:text-amber-800 font-medium">View Reports →</span>
                    </div>
                    <div 
                        onClick={() => navigate('/admin/settings')}
                        className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer hover:scale-105 transform duration-200"
                    >
                        <h3 className="text-lg font-semibold text-amber-800 mb-2">System Settings</h3>
                        <p className="text-amber-600 text-sm mb-4">Configure library rules</p>
                        <span className="text-amber-600 hover:text-amber-800 font-medium">Configure →</span>
                    </div>
                </div>
            </div>

            {/* Modals */}
            <AddLibrarianModal
                isOpen={showAddLibrarian}
                onClose={() => setShowAddLibrarian(false)}
                onSuccess={() => fetchStats()}
            />
            <AddAdminModal
                isOpen={showAddAdmin}
                onClose={() => setShowAddAdmin(false)}
                onSuccess={() => fetchStats()}
            />
        </div>
    );
};

export default AdminDashboard;