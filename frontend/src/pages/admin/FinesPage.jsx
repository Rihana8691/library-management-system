import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { FiDollarSign, FiUser, FiBookOpen, FiCalendar, FiArrowLeft, FiSearch, FiClock, FiTrendingUp } from 'react-icons/fi';

const FinesPage = () => {
    const [fines, setFines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const fetchFines = useCallback(async () => {
        try {
            const response = await api.get('/api/fines');
            setFines(response.data.data);
        } catch (error) {
            console.error('Error fetching fines:', error);
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        fetchFines();
    }, [fetchFines]);

    const filteredFines = fines.filter(fine =>
        fine.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fine.user?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fine.book?.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalCollected = fines.reduce((sum, fine) => sum + fine.amount, 0);
    const totalPending = fines.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-amber-700">Loading fines...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-yellow-800 to-yellow-700 text-white shadow-lg">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/admin/dashboard')}
                            className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-500 px-3 py-2 rounded-lg transition"
                        >
                            <FiArrowLeft />
                            Back to Dashboard
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold">Fines Collected</h1>
                            <p className="text-yellow-200 text-sm mt-1">Track and manage library fines</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
                        <FiDollarSign className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Total Collected</p>
                        <p className="text-3xl font-bold">${totalCollected.toFixed(2)}</p>
                    </div>
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
                        <FiClock className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Pending Fines</p>
                        <p className="text-3xl font-bold">${totalPending.toFixed(2)}</p>
                    </div>
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                        <FiTrendingUp className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Total Transactions</p>
                        <p className="text-3xl font-bold">{fines.length}</p>
                    </div>
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
                        <FiUser className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Members with Fines</p>
                        <p className="text-3xl font-bold">{new Set(fines.map(f => f.user?._id)).size}</p>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by member name, email, or book title..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Fines Table */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Member</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Book</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {filteredFines.map((fine) => (
                                    <tr key={fine._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                                                    <FiUser className="text-blue-600" size={14} />
                                                </div>
                                                <div className="ml-3">
                                                    <div className="text-sm font-medium text-gray-900">{fine.user?.name}</div>
                                                    <div className="text-xs text-gray-500">{fine.user?.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-8 w-8 bg-amber-100 rounded-full flex items-center justify-center">
                                                    <FiBookOpen className="text-amber-600" size={14} />
                                                </div>
                                                <div className="ml-3">
                                                    <div className="text-sm font-medium text-gray-900">{fine.book?.title}</div>
                                                    <div className="text-xs text-gray-500">by {fine.book?.author}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-bold text-yellow-600">
                                                ${fine.amount.toFixed(2)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(fine.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                fine.status === 'paid' 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                                {fine.status === 'paid' ? 'Paid' : 'Pending'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    
                    {filteredFines.length === 0 && (
                        <div className="text-center py-12">
                            <FiDollarSign className="text-4xl text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500">No fines recorded</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FinesPage;
