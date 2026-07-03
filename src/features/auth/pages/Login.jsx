import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiPhone } from 'react-icons/fi';
import api from '@/lib/api/api';
import { CONFIG } from '@/app/config';
import { useAuth } from '@/app/providers/AuthContext';
import { Button } from '@/components/ui/Button';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';

const Login = () => {
    let navigate = useNavigate();
    const { login } = useAuth();
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        phone: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            const endpoint = isLogin ? CONFIG.ENDPOINTS.AUTH.LOGIN : CONFIG.ENDPOINTS.AUTH.REGISTER;
            const payload = isLogin 
                ? { email: formData.email, password: formData.password }
                : { name: formData.name, phone: formData.phone, email: formData.email, password: formData.password };

            const response = await api.post(endpoint, payload);

            if (response.data.success) {
                const { token, user } = response.data.data;
                login(user, token);
                navigate(user.role === CONFIG.ROLES.ADMIN ? CONFIG.ENDPOINTS.ADMIN.DASHBOARD : CONFIG.ENDPOINTS.USER.DASHBOARD);
            }
        } catch (err) {
            console.error('Auth error:', err);
            setError(err.response?.data?.message || 'Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const inputClasses = "w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 outline-none text-gray-700 text-sm";
    const iconClasses = "absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400";

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 bg-gray-50/50 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-400/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="w-full max-w-md relative z-10">
                <Card className="shadow-xl shadow-primary-900/5 border-white/60 bg-white/80 backdrop-blur-xl">
                    <CardHeader 
                        className="border-b-0 pb-2 pt-8 text-center"
                        title={<span className="text-2xl font-bold text-gray-900">{isLogin ? 'Welcome Back' : 'Create Account'}</span>}
                        subtitle={isLogin ? 'Sign in to access your dashboard' : 'Join TrustCover today'}
                    />
                    
                    <CardBody className="pt-4">
                        <AnimatePresence mode="wait">
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="p-3 mb-6 bg-red-50 border border-red-100 text-red-600 rounded-lg text-sm text-center"
                                >
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <AnimatePresence mode="sync">
                                {!isLogin && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="space-y-4 overflow-hidden"
                                    >
                                        <div className="relative">
                                            <FiUser className={iconClasses} />
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Full Name"
                                                required={!isLogin}
                                                className={inputClasses}
                                            />
                                        </div>
                                        <div className="relative">
                                            <FiPhone className={iconClasses} />
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="Phone Number"
                                                required={!isLogin}
                                                className={inputClasses}
                                            />
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="relative">
                                <FiMail className={iconClasses} />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Email Address"
                                    required
                                    className={inputClasses}
                                />
                            </div>

                            <div className="relative">
                                <FiLock className={iconClasses} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Password"
                                    required
                                    className={inputClasses}
                                />
                                <button
                                    type="button"
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </button>
                            </div>

                            {isLogin && (
                                <div className="flex items-center justify-between pt-2 pb-4">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500" />
                                        <span className="text-sm text-gray-600">Remember me</span>
                                    </label>
                                    <Link to="/forgot-password" className="text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors">
                                        Forgot Password?
                                    </Link>
                                </div>
                            )}

                            <Button 
                                type="submit" 
                                fullWidth 
                                isLoading={isLoading}
                                className={!isLogin ? 'mt-6' : ''}
                            >
                                {isLogin ? 'Sign In' : 'Create Account'}
                            </Button>
                        </form>

                        <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center gap-2 text-sm text-gray-600">
                            {isLogin ? "Don't have an account?" : "Already have an account?"}
                            <button
                                type="button"
                                onClick={() => {
                                    setIsLogin(!isLogin);
                                    setError(null);
                                }}
                                className="font-semibold text-primary-600 hover:text-primary-700 focus:outline-none transition-colors"
                            >
                                {isLogin ? 'Sign Up' : 'Sign In'}
                            </button>
                        </div>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
};

export default Login;
