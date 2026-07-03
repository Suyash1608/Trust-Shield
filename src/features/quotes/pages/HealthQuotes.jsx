import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FiFilter, FiChevronDown, FiShield, FiZap, FiPlus, FiArrowRight, FiEdit2, FiCheckCircle } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';

const HealthQuotes = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [selectedCover, setSelectedCover] = useState('5L');
    
    // Fetch data from backend
    const { data, loading: isLoading, error } = useApi(CONFIG.ENDPOINTS.QUOTES.HEALTH);
    
    const insuranceData = data || [];

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                <Card className="p-8 text-center max-w-md w-full">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Failed to load quotes</h2>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <Button onClick={() => window.location.reload()} fullWidth>Try Again</Button>
                </Card>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center"
                >
                    <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-6"></div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Fetching best plans for you...</h2>
                    <p className="text-gray-500">Comparing 30+ insurers to find the lowest premiums</p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header Summary */}
            <div className="bg-white border-b sticky top-16 z-20 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4 text-sm font-medium text-gray-700 bg-gray-100 px-4 py-2 rounded-full">
                            <span>{location.state?.gender || 'Male'}</span>
                            <span className="text-gray-300">|</span>
                            <span>{location.state?.members?.length || 1} Members</span>
                            <span className="text-gray-300">|</span>
                            <span>{location.state?.city || 'Mumbai'}</span>
                        </div>
                        <button 
                            onClick={() => navigate('/health-insurance')}
                            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
                        >
                            <FiEdit2 /> Edit search
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-1/4">
                        <Card className="p-6 sticky top-40">
                            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <FiFilter className="text-primary-600" /> Filters
                            </h3>
                            
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Cover Amount</label>
                                    <div className="relative">
                                        <select 
                                            value={selectedCover} 
                                            onChange={(e) => setSelectedCover(e.target.value)}
                                            className="w-full appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                        >
                                            <option value="5L">₹5 Lakhs</option>
                                            <option value="10L">₹10 Lakhs</option>
                                            <option value="25L">₹25 Lakhs</option>
                                            <option value="1Cr">₹1 Crore</option>
                                        </select>
                                        <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Policy Term</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {['1 yr', '2 yrs', '3 yrs'].map((term, i) => (
                                            <button 
                                                key={term}
                                                className={`py-2 px-3 text-sm font-medium rounded-lg border transition-colors ${i === 0 ? 'bg-primary-50 border-primary-200 text-primary-700' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                                            >
                                                {term}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </aside>

                    {/* Quotes List */}
                    <main className="w-full lg:w-3/4 space-y-6">
                        <div className="flex items-center justify-between mb-2">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">{insuranceData.length} Health Insurance Plans</h2>
                                <p className="text-sm text-gray-500 mt-1">Prices are inclusive of taxes</p>
                            </div>
                        </div>

                        {insuranceData.map((plan, index) => (
                            <motion.div 
                                key={plan.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card hover className="overflow-hidden border-2 border-transparent hover:border-primary-100 transition-all duration-300">
                                    <div className="p-6">
                                        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 rounded-xl border border-gray-100 p-2 flex items-center justify-center bg-white shadow-sm">
                                                    <img src={plan.logo} alt={plan.company} className="max-w-full max-h-full object-contain" />
                                                </div>
                                                <div>
                                                    <h4 className="text-lg font-bold text-gray-900">{plan.company}</h4>
                                                    <p className="text-sm text-gray-500 font-medium">{plan.planName}</p>
                                                </div>
                                            </div>
                                            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-semibold">
                                                <FiShield /> {plan.cashlessHospitals} Cashless hospitals
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                                            <div className="col-span-2 space-y-3">
                                                {plan.features.map((feature, idx) => (
                                                    <div key={idx} className="flex items-start gap-3">
                                                        <FiCheckCircle className="text-primary-500 mt-1 flex-shrink-0" /> 
                                                        <span className="text-gray-600 text-sm">{feature}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            
                                            <div className="col-span-1 bg-gray-50 rounded-xl p-5 flex flex-col justify-between border border-gray-100">
                                                <div className="mb-4">
                                                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Cover amount</p>
                                                    <div className="text-lg font-bold text-gray-900">{plan.coverAmount}</div>
                                                </div>
                                                <div>
                                                    <div className="flex items-end gap-1 mb-3">
                                                        <span className="text-2xl font-bold text-gray-900">₹{plan.premium}</span>
                                                        <span className="text-sm text-gray-500 mb-1">/{plan.period}</span>
                                                    </div>
                                                    <Button fullWidth className="flex items-center justify-center gap-2 group">
                                                        Buy Now <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50/80 px-6 py-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                                        <label className="flex items-center gap-2 cursor-pointer group">
                                            <div className="w-5 h-5 rounded border-2 border-gray-300 group-hover:border-primary-500 flex items-center justify-center transition-colors">
                                                <FiPlus className="text-transparent group-hover:text-primary-500" size={14} />
                                            </div>
                                            <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">Add to compare</span>
                                        </label>
                                        <button className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1 transition-colors">
                                            View all features <FiChevronDown />
                                        </button>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default HealthQuotes;
