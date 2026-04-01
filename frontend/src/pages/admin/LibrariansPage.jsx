import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import AddLibrarianModal from '../../components/admin/AddLibrarianModal';
import { FiUsers, FiMail, FiPhone, FiCalendar, FiArrowLeft, FiSearch, FiUserCheck, FiUserX, FiRefreshCw, FiTrash2 } from 'react-icons/fi';

const LibrariansPage = () => {
    const [librarians, setLibrarians] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchLibrarians();
    }, []);

    const fetchLibrarians = async () => {
        try {
            const response = await api.get('/api/admin/librarians');
            setLibrarians(response.data.data);
        } catch (error) {
            console.error('Error fetching librarians:', error);
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveLibrarian = async (id, name) => {
        if (!window.confirm(`Are you sure you want to remove ${name}?`)) return;
        
        try {
            await api.delete(`/api/admin/librarians/${id}`);
            alert('Librarian removed successfully');
            fetchLibrarians();
        } catch (error) {
            console.error('Error removing librarian:', error);
            alert(error.response?.data?.message || 'Failed to remove librarian');
        }
    };

    const handleResetPassword = async (id, name) => {
        if (!window.confirm(`Reset password for ${name}?`)) return;
        
        try {
            const response = await api.post(`/api/admin/librarians/${id}/reset-password`);
            alert(`New temporary password: ${response.data.data.temporaryPassword}`);
        } catch (error) {
            console.error('Error resetting password:', error);
            alert('Failed to reset password');
        }
    };

    const filteredLibrarians = librarians.filter(librarian =>
        librarian.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        librarian.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (librarian.profile?.phone && librarian.profile.phone.includes(searchTerm))
    );

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-amber-700">Loading librarians...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-800 to-amber-700 text-white shadow-lg">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => navigate('/admin/dashboard')}
                                className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 px-3 py-2 rounded-lg transition"
                            >
                                <FiArrowLeft />
                                Back to Dashboard
                            </button>
                            <div>
                                <h1 className="text-2xl font-bold">Librarian Management</h1>
                                <p className="text-amber-200 text-sm mt-1">View and manage all librarians</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg flex items-center gap-2 transition"
                        >
                            <FiUserCheck />
                            Add Librarian
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
                        <FiUsers className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Total Librarians</p>
                        <p className="text-3xl font-bold">{librarians.length}</p>
                    </div>
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                        <FiUserCheck className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Active Librarians</p>
                        <p className="text-3xl font-bold">{librarians.filter(l => l.isActive).length}</p>
                    </div>
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
                        <FiRefreshCw className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Recently Added</p>
                        <p className="text-3xl font-bold">
                            {librarians.filter(l => {
                                const daysAgo = (new Date() - new Date(l.createdAt)) / (1000 * 60 * 60 * 24);
                                return daysAgo <= 30;
                            }).length}
                        </p>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name, email, or phone..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Librarians Table */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Librarian</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {filteredLibrarians.map((librarian) => (
                                    <tr key={librarian._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
                                                    <span className="text-green-600 font-semibold">{librarian.name.charAt(0)}</span>
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">{librarian.name}</div>
                                                    <div className="text-sm text-gray-500">{librarian.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            <div className="flex items-center gap-1">
                                                <FiPhone className="text-gray-400" size={14} />
                                                {librarian.profile?.phone || 'Not provided'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(librarian.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                librarian.isActive 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                                {librarian.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleResetPassword(librarian._id, librarian.name)}
                                                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition text-sm"
                                                    title="Reset Password"
                                                >
                                                    <FiRefreshCw size={14} className="inline mr-1" />
                                                    Reset
                                                </button>
                                                <button
                                                    onClick={() => handleRemoveLibrarian(librarian._id, librarian.name)}
                                                    className="px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition text-sm"
                                                    title="Remove"
                                                >
                                                    <FiTrash2 size={14} className="inline mr-1" />
                                                    Remove
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    
                    {filteredLibrarians.length === 0 && (
                        <div className="text-center py-12">
                            <FiUsers className="text-4xl text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500">No librarians found</p>
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="mt-4 bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition"
                            >
                                Add Your First Librarian
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Add Librarian Modal */}
            <AddLibrarianModal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                onSuccess={() => {
                    fetchLibrarians();
                    setShowAddModal(false);
                }}
            />
        </div>
    );
};

export default LibrariansPage;
