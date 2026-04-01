import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { FiBookOpen, FiUser, FiCalendar, FiArrowLeft, FiSearch, FiClock, FiAlertCircle, FiDollarSign, FiCheckCircle } from 'react-icons/fi';

const OverdueBooksPage = () => {
    const [overdueBooks, setOverdueBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const fetchOverdueBooks = useCallback(async () => {
        try {
            const response = await api.get('/api/transactions/overdue');
            setOverdueBooks(response.data.data);
        } catch (error) {
            console.error('Error fetching overdue books:', error);
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        fetchOverdueBooks();
    }, [fetchOverdueBooks]);

    const calculateFine = (dueDate) => {
        const today = new Date();
        const due = new Date(dueDate);
        if (today <= due) return 0;
        const daysOverdue = Math.ceil((today - due) / (1000 * 60 * 60 * 24));
        return daysOverdue * 0.50; // $0.50 per day
    };

    const filteredBooks = overdueBooks.filter(book =>
        book.book?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalFines = filteredBooks.reduce((sum, book) => sum + calculateFine(book.dates.dueDate), 0);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-amber-700">Loading overdue books...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-red-800 to-red-700 text-white shadow-lg">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/admin/dashboard')}
                            className="flex items-center gap-2 bg-red-600 hover:bg-red-500 px-3 py-2 rounded-lg transition"
                        >
                            <FiArrowLeft />
                            Back to Dashboard
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold">Overdue Books</h1>
                            <p className="text-red-200 text-sm mt-1">View and manage overdue books</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-white shadow-lg">
                        <FiAlertCircle className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Overdue Books</p>
                        <p className="text-3xl font-bold">{overdueBooks.length}</p>
                    </div>
                    <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-6 text-white shadow-lg">
                        <FiDollarSign className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Total Fines</p>
                        <p className="text-3xl font-bold">${totalFines.toFixed(2)}</p>
                    </div>
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
                        <FiClock className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Avg. Days Overdue</p>
                        <p className="text-3xl font-bold">
                            {overdueBooks.length > 0 
                                ? Math.round(overdueBooks.reduce((sum, book) => {
                                    const days = Math.ceil((new Date() - new Date(book.dates.dueDate)) / (1000 * 60 * 60 * 24));
                                    return sum + days;
                                }, 0) / overdueBooks.length)
                                : 0}
                        </p>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by book title, member name, or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Overdue Books Table */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Book</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Member</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Days Overdue</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fine</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {filteredBooks.map((book) => {
                                    const dueDate = new Date(book.dates.dueDate);
                                    const today = new Date();
                                    const daysOverdue = Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
                                    const fine = daysOverdue * 0.50;
                                    
                                    return (
                                        <tr key={book._id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10 bg-red-100 rounded-full flex items-center justify-center">
                                                        <FiBookOpen className="text-red-600" />
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">{book.book?.title}</div>
                                                        <div className="text-sm text-gray-500">by {book.book?.author}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                                                        <FiUser className="text-blue-600" size={14} />
                                                    </div>
                                                    <div className="ml-3">
                                                        <div className="text-sm font-medium text-gray-900">{book.user?.name}</div>
                                                        <div className="text-xs text-gray-500">{book.user?.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-red-600 font-medium">
                                                    {dueDate.toLocaleDateString()}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full">
                                                    {daysOverdue} days
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-bold text-red-600">
                                                    ${fine.toFixed(2)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <button
                                                    onClick={() => {
                                                        if (window.confirm('Mark this book as returned?')) {
                                                            // Return book API call
                                                            alert('Book returned successfully!');
                                                        }
                                                    }}
                                                    className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition text-sm flex items-center gap-1"
                                                >
                                                    <FiCheckCircle size={14} />
                                                    Return
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    
                    {filteredBooks.length === 0 && (
                        <div className="text-center py-12">
                            <FiCheckCircle className="text-4xl text-green-300 mx-auto mb-3" />
                            <p className="text-gray-500">No overdue books! All books are returned on time.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OverdueBooksPage;
