import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { FiBookOpen, FiUser, FiCalendar, FiArrowLeft, FiSearch, FiClock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const BorrowedBooksPage = () => {
    const [borrowedBooks, setBorrowedBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const fetchBorrowedBooks = useCallback(async () => {
        try {
            const response = await api.get('/api/transactions/active');
            setBorrowedBooks(response.data.data);
        } catch (error) {
            console.error('Error fetching borrowed books:', error);
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        fetchBorrowedBooks();
    }, [fetchBorrowedBooks]);

    const handleReturnBook = async (transactionId) => {
        if (!window.confirm('Confirm return of this book?')) return;
        
        try {
            await api.post(`/api/transactions/${transactionId}/return`);
            alert('Book returned successfully');
            fetchBorrowedBooks();
        } catch (error) {
            console.error('Error returning book:', error);
            alert(error.response?.data?.message || 'Failed to return book');
        }
    };

    const filteredBooks = borrowedBooks.filter(book =>
        book.book?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const stats = {
        total: borrowedBooks.length,
        overdue: borrowedBooks.filter(b => new Date(b.dates.dueDate) < new Date()).length,
        dueToday: borrowedBooks.filter(b => {
            const dueDate = new Date(b.dates.dueDate);
            const today = new Date();
            return dueDate.toDateString() === today.toDateString();
        }).length,
        dueThisWeek: borrowedBooks.filter(b => {
            const dueDate = new Date(b.dates.dueDate);
            const today = new Date();
            const weekLater = new Date();
            weekLater.setDate(today.getDate() + 7);
            return dueDate <= weekLater && dueDate >= today;
        }).length
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-amber-700">Loading borrowed books...</p>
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
                            <h1 className="text-2xl font-bold">Books Borrowed</h1>
                            <p className="text-amber-200 text-sm mt-1">View and manage currently borrowed books</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                        <FiBookOpen className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Total Borrowed</p>
                        <p className="text-3xl font-bold">{stats.total}</p>
                    </div>
                    <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-white shadow-lg">
                        <FiAlertCircle className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Overdue Books</p>
                        <p className="text-3xl font-bold">{stats.overdue}</p>
                    </div>
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
                        <FiClock className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Due Today</p>
                        <p className="text-3xl font-bold">{stats.dueToday}</p>
                    </div>
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
                        <FiCalendar className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Due This Week</p>
                        <p className="text-3xl font-bold">{stats.dueThisWeek}</p>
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
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Borrowed Books Table */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Book</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Member</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Borrowed Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {filteredBooks.map((borrow) => {
                                    const dueDate = new Date(borrow.dates.dueDate);
                                    const today = new Date();
                                    const isOverdue = dueDate < today;
                                    const isDueToday = dueDate.toDateString() === today.toDateString();
                                    
                                    return (
                                        <tr key={borrow._id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10 bg-amber-100 rounded-full flex items-center justify-center">
                                                        <FiBookOpen className="text-amber-600" />
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">{borrow.book?.title}</div>
                                                        <div className="text-sm text-gray-500">by {borrow.book?.author}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                                                        <FiUser className="text-blue-600" size={14} />
                                                    </div>
                                                    <div className="ml-3">
                                                        <div className="text-sm font-medium text-gray-900">{borrow.user?.name}</div>
                                                        <div className="text-xs text-gray-500">{borrow.user?.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {new Date(borrow.dates.borrowed).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className={`text-sm font-medium ${isOverdue ? 'text-red-600' : isDueToday ? 'text-orange-600' : 'text-gray-600'}`}>
                                                    {dueDate.toLocaleDateString()}
                                                    {isOverdue && (
                                                        <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">
                                                            Overdue
                                                        </span>
                                                    )}
                                                    {isDueToday && !isOverdue && (
                                                        <span className="ml-2 px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded-full">
                                                            Due Today
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                    borrow.status === 'active' ? 'bg-green-100 text-green-800' :
                                                    borrow.status === 'overdue' ? 'bg-red-100 text-red-800' :
                                                    'bg-gray-100 text-gray-800'
                                                }`}>
                                                    {borrow.status === 'active' ? 'Borrowed' : borrow.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <button
                                                    onClick={() => handleReturnBook(borrow._id)}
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
                            <FiBookOpen className="text-4xl text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500">No borrowed books found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BorrowedBooksPage;
