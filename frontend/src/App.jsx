import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import AdminDashboard from './pages/admin/AdminDashboard';
import MembersPage from './pages/admin/MembersPage';
import LibrariansPage from './pages/admin/LibrariansPage';
import BooksPage from './pages/admin/BooksPage';
import BorrowedBooksPage from './pages/admin/BorrowedBooksPage';
import OverdueBooksPage from './pages/admin/OverdueBooksPage';
import FinesPage from './pages/admin/FinesPage';
import ReportsPage from './pages/admin/ReportsPage';
import SettingsPage from './pages/admin/SettingsPage';
import LibrarianDashboard from './pages/librarian/LibrarianDashboard';

function App() {
    const token = localStorage.getItem('token');
    const isAuthenticated = !!token;

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route 
                    path="/admin/dashboard" 
                    element={
                        isAuthenticated ? <AdminDashboard /> : <Navigate to="/login" />
                    } 
                />
                <Route 
                    path="/admin/members" 
                    element={
                        isAuthenticated ? <MembersPage /> : <Navigate to="/login" />
                    } 
                />
                <Route 
                    path="/admin/librarians" 
                    element={
                        isAuthenticated ? <LibrariansPage /> : <Navigate to="/login" />
                    } 
                />
                <Route 
                    path="/admin/books" 
                    element={
                        isAuthenticated ? <BooksPage /> : <Navigate to="/login" />
                    } 
                />
                <Route 
                    path="/admin/borrowed-books" 
                    element={
                        isAuthenticated ? <BorrowedBooksPage /> : <Navigate to="/login" />
                    } 
                />
                <Route 
                    path="/admin/overdue-books" 
                    element={
                        isAuthenticated ? <OverdueBooksPage /> : <Navigate to="/login" />
                    } 
                />
                <Route 
                    path="/admin/fines" 
                    element={
                        isAuthenticated ? <FinesPage /> : <Navigate to="/login" />
                    } 
                />
                <Route 
                    path="/admin/reports" 
                    element={
                        isAuthenticated ? <ReportsPage /> : <Navigate to="/login" />
                    } 
                />
                <Route 
                    path="/admin/settings" 
                    element={
                        isAuthenticated ? <SettingsPage /> : <Navigate to="/login" />
                    } 
                />
                <Route 
                    path="/librarian/dashboard" 
                    element={
                        isAuthenticated ? <LibrarianDashboard /> : <Navigate to="/login" />
                    } 
                />
                <Route path="/" element={<Navigate to="/login" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
