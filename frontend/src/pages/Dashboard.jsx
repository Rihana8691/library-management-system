import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/Dashboard.css';

const Dashboard = () => {
    const { user, logout } = useAuth();

    const stats = [
        { label: 'Books Borrowed', value: user?.stats?.totalBooksBorrowed || 0 },
        { label: 'Currently Reading', value: user?.stats?.currentlyBorrowed || 0 },
        { label: 'Late Returns', value: user?.stats?.totalLateReturns || 0 },
        { label: 'Total Fines', value: `$${user?.stats?.totalFinesPaid || 0}` }
    ];

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1 className="dashboard-title">Library Management System</h1>
                <button onClick={logout} className="dashboard-logout-btn">Logout</button>
            </div>
            <div className="dashboard-content">
                <div className="dashboard-welcome">
                    <h2>Welcome back, {user?.name}!</h2>
                    <p>Here's what's happening with your library account</p>
                </div>
                <div className="dashboard-stats">
                    {stats.map((stat, index) => (
                        <div key={index} className="dashboard-stat-card">
                            <div className="dashboard-stat-value">{stat.value}</div>
                            <div className="dashboard-stat-label">{stat.label}</div>
                        </div>
                    ))}
                </div>
                <div className="dashboard-info-card">
                    <h3>Account Information</h3>
                    <div className="dashboard-info-grid">
                        <div>
                            <div className="dashboard-info-label">Full Name</div>
                            <div className="dashboard-info-value">{user?.name}</div>
                        </div>
                        <div>
                            <div className="dashboard-info-label">Email Address</div>
                            <div className="dashboard-info-value">{user?.email}</div>
                        </div>
                        <div>
                            <div className="dashboard-info-label">Role</div>
                            <div className="dashboard-info-value">{user?.role}</div>
                        </div>
                        {user?.membership?.memberId && (
                            <div>
                                <div className="dashboard-info-label">Member ID</div>
                                <div className="dashboard-info-value">{user.membership.memberId}</div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
