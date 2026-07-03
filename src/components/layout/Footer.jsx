import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin, FiShield } from 'react-icons/fi';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 pt-16 pb-8 text-gray-300">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    
                    {/* Brand & Description */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2 group inline-flex">
                            <img src="/favicon.svg" alt="TrustCover Logo" className="w-8 h-8 drop-shadow-md group-hover:scale-110 transition-transform duration-300" />
                            <span className="text-xl font-bold text-white tracking-tight">
                                TrustCover<span className="text-primary-500">.</span>
                            </span>
                        </Link>
                        <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
                            Premium, transparent, and hassle-free insurance solutions. TrustCover protects what matters most to you with our modern digital platform.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors duration-300">
                                <FiFacebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors duration-300">
                                <FiTwitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors duration-300">
                                <FiInstagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors duration-300">
                                <FiLinkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="text-sm hover:text-primary-400 transition-colors">About Us</Link></li>
                            <li><Link to="/insurance-plans" className="text-sm hover:text-primary-400 transition-colors">Insurance Plans</Link></li>
                            <li><Link to="/claim-process" className="text-sm hover:text-primary-400 transition-colors">Claims Process</Link></li>
                            <li><Link to="/faq" className="text-sm hover:text-primary-400 transition-colors">FAQs</Link></li>
                            <li><Link to="/contact" className="text-sm hover:text-primary-400 transition-colors">Contact Support</Link></li>
                        </ul>
                    </div>

                    {/* Popular Products */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Popular Products</h4>
                        <ul className="space-y-3">
                            <li><Link to="/health-insurance" className="text-sm hover:text-primary-400 transition-colors">Health Insurance</Link></li>
                            <li><Link to="/car-insurance" className="text-sm hover:text-primary-400 transition-colors">Car Insurance</Link></li>
                            <li><Link to="/life-insurance" className="text-sm hover:text-primary-400 transition-colors">Life Insurance</Link></li>
                            <li><Link to="/travel-insurance" className="text-sm hover:text-primary-400 transition-colors">Travel Insurance</Link></li>
                            <li><Link to="/investment-plans" className="text-sm hover:text-primary-400 transition-colors">Investment Plans</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <FiMapPin className="mt-1 text-primary-500 shrink-0" size={18} />
                                <span className="text-sm">123 TrustCover Tower, Financial District, New York, NY 10001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiPhone className="text-primary-500 shrink-0" size={18} />
                                <a href="tel:+18001234567" className="text-sm hover:text-primary-400 transition-colors">1-800-123-4567</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiMail className="text-primary-500 shrink-0" size={18} />
                                <a href="mailto:support@trustcover.com" className="text-sm hover:text-primary-400 transition-colors">support@trustcover.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">
                        &copy; {currentYear} TrustCover Insurance. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link to="#" className="text-xs text-gray-500 hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="#" className="text-xs text-gray-500 hover:text-white transition-colors">Terms of Service</Link>
                        <Link to="#" className="text-xs text-gray-500 hover:text-white transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
