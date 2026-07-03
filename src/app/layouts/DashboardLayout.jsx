import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { FiHome, FiFileText, FiDollarSign, FiClock, FiSettings, FiMenu, FiX, FiShield, FiLogOut } from 'react-icons/fi';
import { useAuth } from '@/app/providers/AuthContext';
import { CONFIG } from '@/app/config';

const DashboardLayout = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const isAdmin = user?.role === CONFIG.ROLES.ADMIN;
    const basePath = isAdmin ? CONFIG.ENDPOINTS.ADMIN.DASHBOARD : CONFIG.ENDPOINTS.USER.DASHBOARD;

    const navItems = isAdmin ? [
        { icon: FiHome, label: 'Overview', path: basePath },
        { icon: FiFileText, label: 'All Policies', path: basePath + '/policies' },
        { icon: FiClock, label: 'Manage Claims', path: basePath + '/claims' },
        { icon: FiDollarSign, label: 'Revenue', path: basePath + '/revenue' },
        { icon: FiSettings, label: 'Settings', path: basePath + '/settings' },
    ] : [
        { icon: FiHome, label: 'My Dashboard', path: basePath },
        { icon: FiFileText, label: 'My Policies', path: basePath + '/policies' },
        { icon: FiClock, label: 'My Claims', path: basePath + '/claims' },
        { icon: FiDollarSign, label: 'Payments', path: basePath + '/payments' },
        { icon: FiSettings, label: 'Settings', path: basePath + '/settings' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-100 fixed h-full z-40">
                <div className="p-6">
                    <Link to="/" className="flex items-center gap-2 group">
                        <img src="/favicon.svg" alt="TrustCover Logo" className="w-8 h-8 drop-shadow-md group-hover:scale-110 transition-transform duration-300" />
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">
                            TrustCover.
                        </span>
                    </Link>
                </div>
                
                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${
                                location.pathname === item.path 
                                ? 'bg-primary-50 text-primary-600' 
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                        >
                            <item.icon size={18} />
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <div className="flex items-center gap-3 px-4 py-3">
                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold uppercase">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button 
                        onClick={logout}
                        className="mt-2 flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    >
                        <FiLogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="md:hidden fixed w-full top-0 bg-white border-b border-gray-100 z-40 px-4 py-3 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2">
                    <img src="/favicon.svg" alt="TrustCover Logo" className="w-8 h-8 drop-shadow-sm" />
                    <span className="text-lg font-bold">TrustCover</span>
                </Link>
                <button onClick={() => setSidebarOpen(true)} className="p-2 text-gray-600">
                    <FiMenu size={24} />
                </button>
            </div>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <>
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSidebarOpen(false)}
                            className="md:hidden fixed inset-0 bg-gray-900/50 z-40 backdrop-blur-sm"
                        />
                        <motion.aside
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="md:hidden fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-100 z-50 flex flex-col shadow-2xl"
                        >
                            <div className="p-4 flex items-center justify-between border-b border-gray-100">
                                <span className="text-xl font-bold">Menu</span>
                                <button onClick={() => setSidebarOpen(false)} className="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100">
                                    <FiX size={20} />
                                </button>
                            </div>
                            <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setSidebarOpen(false)}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${
                                            location.pathname === item.path 
                                            ? 'bg-primary-50 text-primary-600' 
                                            : 'text-gray-600 hover:bg-gray-50'
                                        }`}
                                    >
                                        <item.icon size={18} />
                                        {item.label}
                                    </Link>
                                ))}
                            </nav>
                            <div className="p-4 border-t border-gray-100">
                                <button 
                                    onClick={logout}
                                    className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                                >
                                    <FiLogOut size={18} />
                                    Sign Out
                                </button>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 pt-16 md:pt-0 min-h-screen">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
