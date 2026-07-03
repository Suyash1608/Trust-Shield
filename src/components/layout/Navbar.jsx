import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiSun, FiMoon, FiUser, FiChevronDown, FiShield } from 'react-icons/fi';
import { useTheme } from '@/app/providers/ThemeContext';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/app/providers/AuthContext';
import { CONFIG } from '@/app/config';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();
    const { user, token, logout } = useAuth();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        setActiveDropdown(null);
    }, [location.pathname]);

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About Us' },
        {
            path: '/insurance-plans',
            label: 'Insurance Plans',
            dropdown: [
                { path: '/car-insurance', label: 'Car Insurance' },
                { path: '/bike-insurance', label: 'Bike Insurance' },
                { path: '/health-insurance', label: 'Health Insurance' },
                { path: '/travel-insurance', label: 'Travel Insurance' },
                { path: '/life-insurance', label: 'Life Insurance' },
                { path: '/investment-plans', label: 'Investment Plans' },
            ]
        },
        { path: '/claim-process', label: 'Claims' },
        { path: '/contact', label: 'Contact' },
    ];

    return (
        <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between">
                    
                    {/* Brand */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <img src="/favicon.svg" alt="TrustCover Logo" className="w-10 h-10 drop-shadow-md group-hover:scale-110 transition-transform duration-300" />
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 tracking-tight">
                            TrustCover<span className="text-primary-600">.</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <div 
                                key={link.path} 
                                className="relative"
                                onMouseEnter={() => setActiveDropdown(link.label)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <Link
                                    to={link.path}
                                    className={`flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                                        location.pathname === link.path ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
                                    }`}
                                >
                                    {link.label}
                                    {link.dropdown && <FiChevronDown className={`transition-transform duration-200 ${activeDropdown === link.label ? 'rotate-180' : ''}`} />}
                                </Link>

                                {/* Dropdown Menu */}
                                {link.dropdown && activeDropdown === link.label && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2"
                                    >
                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.path}
                                                to={item.path}
                                                className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                                            >
                                                {item.label}
                                            </Link>
                                        ))}
                                    </motion.div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Right Actions */}
                    <div className="hidden lg:flex items-center gap-4">
                        <button 
                            onClick={toggleTheme}
                            className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors"
                        >
                            {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
                        </button>
                        
                        {token && user ? (
                            <div className="flex items-center gap-3">
                                <Link to={user.role === CONFIG.ROLES.ADMIN ? CONFIG.ENDPOINTS.ADMIN.DASHBOARD : CONFIG.ENDPOINTS.USER.DASHBOARD}>
                                    <Button variant="outline" size="sm">Dashboard</Button>
                                </Link>
                                <Button variant="ghost" size="sm" onClick={logout}>Logout</Button>
                            </div>
                        ) : (
                            <Link to="/login">
                                <Button variant="primary" size="sm" className="gap-2">
                                    <FiUser size={16} /> Sign In
                                </Button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <button 
                        className="lg:hidden p-2 text-gray-600"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <div key={link.path}>
                                    <Link
                                        to={link.path}
                                        className={`block py-2 text-base font-medium ${location.pathname === link.path ? 'text-primary-600' : 'text-gray-700'}`}
                                    >
                                        {link.label}
                                    </Link>
                                    {link.dropdown && (
                                        <div className="pl-4 flex flex-col gap-2 mt-2 border-l-2 border-gray-100">
                                            {link.dropdown.map(item => (
                                                <Link 
                                                    key={item.path} 
                                                    to={item.path}
                                                    className="text-sm text-gray-500 py-1"
                                                >
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <div className="pt-4 mt-2 border-t border-gray-100">
                                {token && user ? (
                                    <div className="flex flex-col gap-2">
                                        <Link to={user.role === CONFIG.ROLES.ADMIN ? CONFIG.ENDPOINTS.ADMIN.DASHBOARD : CONFIG.ENDPOINTS.USER.DASHBOARD}>
                                            <Button fullWidth>Go to Dashboard</Button>
                                        </Link>
                                        <Button variant="outline" fullWidth onClick={logout}>Logout</Button>
                                    </div>
                                ) : (
                                    <Link to="/login" className="block">
                                        <Button fullWidth>Sign In</Button>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
