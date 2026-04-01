import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
    FiUsers, FiBookOpen, FiUserPlus, FiBarChart2, 
    FiSettings, FiLogOut, FiMenu, FiX, FiShield,
    FiBell, FiDownload, FiMail
} from 'react-icons/fi';

const AdminLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { icon: FiBarChart2, label: 'Dashboard', path: '/admin/dashboard' },
        { icon: FiUsers, label: 'Librarians', path: '/admin/librarians' },
        { icon: FiUserPlus, label: 'Add Librarian', path: '/admin/librarians/add' },
        { icon: FiBookOpen, label: 'Users', path: '/admin/users' },
        { icon: FiMail, label: 'Broadcast', path: '/admin/broadcast' },
        { icon: FiDownload, label: 'Reports', path: '/admin/reports' },
        { icon: FiSettings, label: 'Settings', path: '/admin/settings' },
        { icon: FiShield, label: 'Security', path: '/admin/security' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
            {/* Mobile Menu Button */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg"
            >
                {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>

            {/* Sidebar */}
            <aside className={`fixed top-0 left-0 h-full w-72 bg-gradient-to-b from-amber-900 to-amber-800 text-white z-40 shadow-xl transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="bg-amber-600 p-2 rounded-xl">
                            <FiShield className="text-white text-2xl" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold">Admin Panel</h1>
                            <p className="text-amber-300 text-sm">Library Management System</p>
                        </div>
                    </div>

                    <div className="mb-6 p-3 bg-amber-800/50 rounded-lg">
                        <p className="text-sm text-amber-300">Logged in as</p>
                        <p className="font-semibold">{user?.name}</p>
                        <p className="text-xs text-amber-300">{user?.email}</p>
                    </div>

                    <nav className="space-y-2">
                        {menuItems.map((item, index) => (
                            <Link
                                key={index}
                                to={item.path}
                                className="flex items-center gap-3 p-3 rounded-lg hover:bg-amber-700 transition-all duration-200"
                                onClick={() => setSidebarOpen(false)}
                            >
                                <item.icon size={20} />
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </nav>

                    <button
                        onClick={handleLogout}
                        className="absolute bottom-6 left-6 right-6 flex items-center justify-center gap-2 p-3 bg-red-600/20 hover:bg-red-600/30 rounded-lg transition-all text-red-300"
                    >
                        <FiLogOut />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={`lg:ml-72 transition-all duration-300 min-h-screen`}>
                <div className="p-6 lg:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
