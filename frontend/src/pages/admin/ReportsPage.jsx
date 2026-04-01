import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { FiArrowLeft, FiDownload, FiCalendar, FiTrendingUp, FiUsers, FiBookOpen, FiDollarSign } from 'react-icons/fi';

const ReportsPage = () => {
    const [reportData, setReportData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
    const navigate = useNavigate();

    useEffect(() => {
        fetchReport();
    }, [selectedYear, selectedMonth]);

    const fetchReport = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/api/admin/reports/monthly?year=${selectedYear}&month=${selectedMonth}`);
            setReportData(response.data.data);
        } catch (error) {
            console.error('Error fetching report:', error);
        } finally {
            setLoading(false);
        }
    };

    const exportToCSV = () => {
        if (!reportData) return;
        
        const headers = ['Metric', 'Value'];
        const data = [
            ['New Members', reportData.newMembers],
            ['Books Borrowed', reportData.booksBorrowed],
            ['Books Returned', reportData.booksReturned],
            ['Fines Collected', `$${reportData.finesCollected}`]
        ];
        
        const csvContent = [headers, ...data].map(row => row.join(',')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `report_${selectedYear}_${selectedMonth}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-amber-700">Loading report...</p>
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
                            <h1 className="text-2xl font-bold">Library Reports</h1>
                            <p className="text-amber-200 text-sm mt-1">Monthly and yearly analytics</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {/* Date Selector */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <div className="flex flex-wrap gap-4 items-end">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                            <select
                                value={selectedYear}
                                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                                className="border border-gray-300 rounded-lg p-2 w-32 focus:ring-2 focus:ring-amber-500"
                            >
                                {[2023, 2024, 2025, 2026].map(year => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
                            <select
                                value={selectedMonth}
                                onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                                className="border border-gray-300 rounded-lg p-2 w-40 focus:ring-2 focus:ring-amber-500"
                            >
                                {months.map((month, index) => (
                                    <option key={index} value={index + 1}>{month}</option>
                                ))}
                            </select>
                        </div>
                        <button
                            onClick={exportToCSV}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition"
                        >
                            <FiDownload />
                            Export CSV
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                        <FiUsers className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">New Members</p>
                        <p className="text-3xl font-bold">{reportData?.newMembers || 0}</p>
                    </div>
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
                        <FiBookOpen className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Books Borrowed</p>
                        <p className="text-3xl font-bold">{reportData?.booksBorrowed || 0}</p>
                    </div>
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
                        <FiTrendingUp className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Books Returned</p>
                        <p className="text-3xl font-bold">{reportData?.booksReturned || 0}</p>
                    </div>
                    <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-6 text-white shadow-lg">
                        <FiDollarSign className="text-3xl mb-2" />
                        <p className="text-sm opacity-90">Fines Collected</p>
                        <p className="text-3xl font-bold">${reportData?.finesCollected || 0}</p>
                    </div>
                </div>

                {/* Popular Books Section */}
                {reportData?.popularBooks?.length > 0 && (
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <h2 className="text-xl font-bold text-amber-800 mb-4">Most Popular Books</h2>
                        <div className="space-y-3">
                            {reportData.popularBooks.map((book, index) => (
                                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <span className="text-lg font-bold text-amber-600">#{index + 1}</span>
                                        <div>
                                            <p className="font-medium text-gray-800">{book.title}</p>
                                            <p className="text-sm text-gray-500">{book.borrowCount} borrows</p>
                                        </div>
                                    </div>
                                    <div className="text-sm text-gray-600">
                                        {book.borrowCount} times
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReportsPage;
