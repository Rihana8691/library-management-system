import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { FiBookOpen, FiSearch, FiArrowLeft, FiPlus, FiEdit2, FiTrash2, FiCheckCircle, FiXCircle, FiCalendar } from 'react-icons/fi';

const BooksPage = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingBook, setEditingBook] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const response = await api.get('/api/books');
            setBooks(response.data.data);
        } catch (error) {
            console.error('Error fetching books:', error);
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteBook = async (id, title) => {
        if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
        
        try {
            await api.delete(`/api/books/${id}`);
            alert('Book deleted successfully');
            fetchBooks();
        } catch (error) {
            console.error('Error deleting book:', error);
            alert(error.response?.data?.message || 'Failed to delete book');
        }
    };

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (book.isbn && book.isbn.includes(searchTerm)) ||
        (book.category && book.category.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-amber-700">Loading books...</p>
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
                                <h1 className="text-2xl font-bold">Book Management</h1>
                                <p className="text-amber-200 text-sm mt-1">View and manage all books in the library</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg flex items-center gap-2 transition"
                        >
                            <FiPlus />
                            Add New Book
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
                        <FiBookOpen className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Total Books</p>
                        <p className="text-3xl font-bold">{books.length}</p>
                    </div>
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
                        <FiCheckCircle className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Available</p>
                        <p className="text-3xl font-bold">{books.filter(b => b.availableCopies > 0).length}</p>
                    </div>
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
                        <FiXCircle className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Borrowed</p>
                        <p className="text-3xl font-bold">{books.filter(b => b.availableCopies === 0).length}</p>
                    </div>
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                        <FiCalendar className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">New This Month</p>
                        <p className="text-3xl font-bold">
                            {books.filter(b => {
                                const daysAgo = (new Date() - new Date(b.createdAt)) / (1000 * 60 * 60 * 24);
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
                            placeholder="Search by title, author, ISBN, or category..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Books Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredBooks.map((book) => (
                        <div key={book._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-200">
                            {/* Book Cover Placeholder */}
                            <div className="bg-gradient-to-r from-amber-100 to-orange-100 h-32 flex items-center justify-center">
                                <FiBookOpen className="text-5xl text-amber-600" />
                            </div>
                            
                            {/* Book Info */}
                            <div className="p-4">
                                <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-1">{book.title}</h3>
                                <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
                                
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {book.category && (
                                        <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">
                                            {book.category}
                                        </span>
                                    )}
                                    {book.isbn && (
                                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                            ISBN: {book.isbn}
                                        </span>
                                    )}
                                </div>
                                
                                <div className="flex justify-between items-center mb-3">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-gray-500">Copies:</span>
                                        <span className="font-semibold">{book.totalCopies}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-gray-500">Available:</span>
                                        <span className={`font-semibold ${book.availableCopies > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                            {book.availableCopies}
                                        </span>
                                    </div>
                                </div>
                                
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setEditingBook(book)}
                                        className="flex-1 bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition text-sm flex items-center justify-center gap-1"
                                    >
                                        <FiEdit2 size={14} />
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDeleteBook(book._id, book.title)}
                                        className="flex-1 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition text-sm flex items-center justify-center gap-1"
                                    >
                                        <FiTrash2 size={14} />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                {filteredBooks.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-xl">
                        <FiBookOpen className="text-4xl text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">No books found</p>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="mt-4 bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition"
                        >
                            Add Your First Book
                        </button>
                    </div>
                )}
            </div>

            {/* Add/Edit Book Modal (simplified for now) */}
            {(showAddModal || editingBook) && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 w-full max-w-md">
                        <h2 className="text-xl font-bold mb-4">
                            {editingBook ? 'Edit Book' : 'Add New Book'}
                        </h2>
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            alert('Book management feature coming soon!');
                            setShowAddModal(false);
                            setEditingBook(null);
                        }}>
                            <input type="text" placeholder="Title" className="w-full p-2 border rounded mb-3" defaultValue={editingBook?.title} required />
                            <input type="text" placeholder="Author" className="w-full p-2 border rounded mb-3" defaultValue={editingBook?.author} required />
                            <input type="text" placeholder="ISBN" className="w-full p-2 border rounded mb-3" defaultValue={editingBook?.isbn} />
                            <input type="text" placeholder="Category" className="w-full p-2 border rounded mb-3" defaultValue={editingBook?.category} />
                            <input type="number" placeholder="Total Copies" className="w-full p-2 border rounded mb-3" defaultValue={editingBook?.totalCopies || 1} />
                            <textarea placeholder="Description" className="w-full p-2 border rounded mb-3" rows="3" defaultValue={editingBook?.description} />
                            <div className="flex gap-2">
                                <button type="submit" className="flex-1 bg-amber-600 text-white py-2 rounded hover:bg-amber-700">
                                    {editingBook ? 'Update' : 'Add'} Book
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAddModal(false);
                                        setEditingBook(null);
                                    }}
                                    className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BooksPage;
