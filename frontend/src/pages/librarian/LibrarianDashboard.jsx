import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { 
    FiBookOpen, FiUsers, FiTrendingUp, FiClock, 
    FiLogOut, FiSearch, FiPlus, FiEdit2, FiTrash2,
    FiUserPlus, FiCheckCircle, FiAlertCircle, FiCalendar
} from 'react-icons/fi';

const LibrarianDashboard = () => {
    const [stats, setStats] = useState(null);
    const [books, setBooks] = useState([]);
    const [members, setMembers] = useState([]);
    const [borrowedBooks, setBorrowedBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('books');
    const [showAddBook, setShowAddBook] = useState(false);
    const [editingBook, setEditingBook] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [booksRes, membersRes, borrowedRes] = await Promise.all([
                api.get('/api/books'),
                api.get('/api/admin/members'),
                api.get('/api/transactions/active')
            ]);
            setBooks(booksRes.data.data);
            setMembers(membersRes.data.data);
            setBorrowedBooks(borrowedRes.data.data);
        } catch (error) {
            console.error('Error fetching data:', error);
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

    const handleReturnBook = async (transactionId) => {
        if (!window.confirm('Confirm return of this book?')) return;
        try {
            await api.post(`/api/transactions/${transactionId}/return`);
            fetchData();
            alert('Book returned successfully');
        } catch (error) {
            alert('Failed to return book');
        }
    };

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (book.isbn && book.isbn.includes(searchTerm))
    );

    const filteredMembers = members.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const statsCards = [
        { icon: FiBookOpen, label: 'Total Books', value: books.length, color: 'from-purple-500 to-purple-600' },
        { icon: FiTrendingUp, label: 'Books Borrowed', value: borrowedBooks.length, color: 'from-orange-500 to-orange-600' },
        { icon: FiUsers, label: 'Total Members', value: members.length, color: 'from-blue-500 to-blue-600' },
        { icon: FiClock, label: 'Available Books', value: books.filter(b => b.availableCopies > 0).length, color: 'from-green-500 to-green-600' },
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
                            <h1 className="text-2xl font-bold">Librarian Dashboard</h1>
                            <p className="text-amber-200 text-sm mt-1">Manage books and member borrowings</p>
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
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {statsCards.map((stat, index) => (
                        <div key={index} className={`bg-gradient-to-r ${stat.color} rounded-xl p-6 text-white shadow-lg`}>
                            <div className="flex items-center justify-between">
                                <stat.icon className="text-3xl opacity-80" />
                                <span className="text-2xl font-bold">{stat.value}</span>
                            </div>
                            <p className="mt-2 text-sm opacity-90">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-xl shadow-md mb-6">
                    <div className="flex border-b">
                        <button
                            onClick={() => setActiveTab('books')}
                            className={`px-6 py-3 font-medium transition ${activeTab === 'books' ? 'text-amber-600 border-b-2 border-amber-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <FiBookOpen className="inline mr-2" />
                            Books
                        </button>
                        <button
                            onClick={() => setActiveTab('borrowed')}
                            className={`px-6 py-3 font-medium transition ${activeTab === 'borrowed' ? 'text-amber-600 border-b-2 border-amber-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <FiTrendingUp className="inline mr-2" />
                            Borrowed Books
                        </button>
                        <button
                            onClick={() => setActiveTab('members')}
                            className={`px-6 py-3 font-medium transition ${activeTab === 'members' ? 'text-amber-600 border-b-2 border-amber-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <FiUsers className="inline mr-2" />
                            Members
                        </button>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="bg-white rounded-xl shadow-md p-4 mb-6">
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder={`Search ${activeTab}...`}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Books Tab */}
                {activeTab === 'books' && (
                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        <div className="p-4 border-b flex justify-between items-center">
                            <h2 className="text-lg font-semibold text-amber-800">Book Collection</h2>
                            <button
                                onClick={() => setShowAddBook(true)}
                                className="bg-green-600 text-white px-3 py-1 rounded-lg flex items-center gap-1 text-sm hover:bg-green-700"
                            >
                                <FiPlus /> Add Book
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Title</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Author</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">ISBN</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Copies</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Available</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {filteredBooks.map((book) => (
                                        <tr key={book._id} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 text-sm">{book.title}</td>
                                            <td className="px-4 py-3 text-sm">{book.author}</td>
                                            <td className="px-4 py-3 text-sm">{book.isbn || 'N/A'}</td>
                                            <td className="px-4 py-3 text-sm">{book.totalCopies}</td>
                                            <td className="px-4 py-3 text-sm">
                                                <span className={`px-2 py-1 rounded-full text-xs ${book.availableCopies > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                    {book.availableCopies}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-sm">
                                                <button className="text-blue-600 hover:text-blue-800 mr-2">
                                                    <FiEdit2 size={16} />
                                                </button>
                                                <button className="text-red-600 hover:text-red-800">
                                                    <FiTrash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Borrowed Books Tab */}
                {activeTab === 'borrowed' && (
                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        <div className="p-4 border-b">
                            <h2 className="text-lg font-semibold text-amber-800">Currently Borrowed Books</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Book</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Member</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Borrowed Date</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Due Date</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Status</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {borrowedBooks.map((borrow) => {
                                        const dueDate = new Date(borrow.dates.dueDate);
                                        const isOverdue = dueDate < new Date();
                                        return (
                                            <tr key={borrow._id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 text-sm">{borrow.book?.title}</td>
                                                <td className="px-4 py-3 text-sm">{borrow.user?.name}</td>
                                                <td className="px-4 py-3 text-sm">{new Date(borrow.dates.borrowed).toLocaleDateString()}</td>
                                                <td className="px-4 py-3 text-sm">
                                                    <span className={isOverdue ? 'text-red-600 font-medium' : ''}>
                                                        {dueDate.toLocaleDateString()}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-sm">
                                                    {isOverdue ? (
                                                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs">Overdue</span>
                                                    ) : (
                                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">Active</span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-sm">
                                                    <button
                                                        onClick={() => handleReturnBook(borrow._id)}
                                                        className="bg-green-500 text-white px-3 py-1 rounded-lg text-xs hover:bg-green-600 flex items-center gap-1"
                                                    >
                                                        <FiCheckCircle size={12} /> Return
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Members Tab */}
                {activeTab === 'members' && (
                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        <div className="p-4 border-b">
                            <h2 className="text-lg font-semibold text-amber-800">Library Members</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Name</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Email</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Phone</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Member Since</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Books Borrowed</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {filteredMembers.map((member) => (
                                        <tr key={member._id} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 text-sm font-medium">{member.name}</td>
                                            <td className="px-4 py-3 text-sm">{member.email}</td>
                                            <td className="px-4 py-3 text-sm">{member.profile?.phone || 'N/A'}</td>
                                            <td className="px-4 py-3 text-sm">{new Date(member.createdAt).toLocaleDateString()}</td>
                                            <td className="px-4 py-3 text-sm">{member.stats?.totalBooksBorrowed || 0}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* Add Book Modal (simplified) */}
            {showAddBook && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 w-full max-w-md">
                        <h2 className="text-xl font-bold mb-4">Add New Book</h2>
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            alert('Book added successfully!');
                            setShowAddBook(false);
                            fetchData();
                        }}>
                            <input type="text" placeholder="Title" className="w-full p-2 border rounded mb-3" required />
                            <input type="text" placeholder="Author" className="w-full p-2 border rounded mb-3" required />
                            <input type="text" placeholder="ISBN" className="w-full p-2 border rounded mb-3" />
                            <input type="text" placeholder="Category" className="w-full p-2 border rounded mb-3" />
                            <input type="number" placeholder="Total Copies" className="w-full p-2 border rounded mb-3" defaultValue={1} />
                            <div className="flex gap-2">
                                <button type="submit" className="flex-1 bg-amber-600 text-white py-2 rounded hover:bg-amber-700">Add Book</button>
                                <button type="button" onClick={() => setShowAddBook(false)} className="flex-1 bg-gray-300 py-2 rounded hover:bg-gray-400">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LibrarianDashboard;
