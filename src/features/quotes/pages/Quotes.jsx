import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiFilter, FiShield, FiEdit2 } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';

const Quotes = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const carDetails = location.state?.carDetails || {};

    // Fetch data from backend
    const { data, loading: isLoading, error } = useApi(CONFIG.ENDPOINTS.QUOTES.MOTOR);
    
    const quotes = data || [];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                <Card className="p-8 text-center max-w-md w-full">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Failed to load motor quotes</h2>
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
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Finding best car insurance...</h2>
                </motion.div>
            </div>
        );
    }

    const carName = carDetails.make ? `${carDetails.make} ${carDetails.model}`.toUpperCase() : 'YOUR CAR';
    const carCity = carDetails.city ? carDetails.city.split('-')[0].trim() : 'MUMBAI';
    const carFuel = carDetails.fuel || 'PETROL';

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header Summary */}
            <div className="bg-white border-b shadow-sm sticky top-16 z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <h2 className="text-lg font-bold text-gray-900">{carName}</h2>
                            <div className="flex gap-2">
                                <span className="bg-gray-100 text-gray-700 text-xs font-bold px-2 py-1 rounded">{carFuel.toUpperCase()}</span>
                                <span className="bg-gray-100 text-gray-700 text-xs font-bold px-2 py-1 rounded">{carCity.toUpperCase()}</span>
                            </div>
                        </div>
                        <button 
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors text-sm"
                        >
                            <FiEdit2 size={14} /> Edit Details
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-1/4">
                        <Card className="p-6 sticky top-36">
                            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <FiFilter className="text-primary-600" /> Filters
                            </h3>
                            
                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Plan Type</h4>
                                    <div className="space-y-2">
                                        <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors border-primary-200 bg-primary-50">
                                            <input type="radio" name="plan" defaultChecked className="w-4 h-4 text-primary-600 focus:ring-primary-500" />
                                            <span className="text-sm font-medium text-gray-900">Comprehensive Cover</span>
                                        </label>
                                        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                                            <input type="radio" name="plan" className="w-4 h-4 text-primary-600 focus:ring-primary-500" />
                                            <span className="text-sm font-medium text-gray-700">Third Party Only</span>
                                        </label>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">IDV (Car Value)</h4>
                                    <select className="w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium text-sm">
                                        <option>Market Recommended</option>
                                        <option>Customize IDV</option>
                                    </select>
                                </div>

                                <div>
                                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Popular Add-ons</h4>
                                    <div className="space-y-3">
                                        {[
                                            { id: 'zero-dep', label: 'Zero Depreciation', checked: true },
                                            { id: 'engine', label: 'Engine Protection', checked: false },
                                            { id: 'rsa', label: '24x7 Roadside Asst.', checked: false },
                                            { id: 'consumables', label: 'Consumables Cover', checked: false }
                                        ].map((addon) => (
                                            <label key={addon.id} className="flex items-center gap-3 cursor-pointer group">
                                                <input 
                                                    type="checkbox" 
                                                    defaultChecked={addon.checked} 
                                                    className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500" 
                                                />
                                                <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">{addon.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </aside>

                    {/* Main Content */}
                    <div className="w-full lg:w-3/4 space-y-6">
                        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-6 text-white flex items-center gap-4 shadow-lg">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                                <FiShield size={24} className="text-white" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold">Showing {quotes.length} plans tailored for you</h4>
                                <p className="text-primary-100 text-sm mt-1">Prices shown are exclusive of 18% GST</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {quotes.map((quote, index) => (
                                <motion.div 
                                    key={quote.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card hover className="overflow-hidden border-2 border-transparent hover:border-primary-100 transition-all duration-300">
                                        <div className="flex flex-col sm:flex-row relative">
                                            {quote.tag && (
                                                <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-lg">
                                                    {quote.tag}
                                                </div>
                                            )}
                                            
                                            <div className="p-6 sm:w-1/3 border-b sm:border-b-0 sm:border-r border-gray-100 flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-2">
                                                <div className="w-14 h-14 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center font-bold text-gray-400 text-xl shrink-0">
                                                    {quote.provider.substring(0, 2).toUpperCase()}
                                                </div>
                                                <h4 className="text-base font-bold text-gray-900 leading-tight">{quote.provider}</h4>
                                            </div>

                                            <div className="p-6 sm:w-1/3 flex flex-row sm:flex-col justify-between sm:justify-center border-b sm:border-b-0 sm:border-r border-gray-100 gap-4">
                                                <div>
                                                    <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">IDV Cover</span>
                                                    <span className="text-lg font-bold text-gray-900">₹ {quote.idv}</span>
                                                </div>
                                                <div>
                                                    <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-1">Cashless Garages</span>
                                                    <span className="text-lg font-bold text-green-600">{quote.garages}+</span>
                                                </div>
                                            </div>

                                            <div className="p-6 sm:w-1/3 flex flex-col items-center justify-center bg-gray-50/50">
                                                <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-end gap-1">
                                                    ₹{quote.premium.toLocaleString('en-IN')} <span className="text-sm text-gray-500 font-normal mb-1">/yr</span>
                                                </h3>
                                                <Button 
                                                    onClick={() => navigate('/contact', { state: { selectedQuote: quote, carDetails } })}
                                                    fullWidth 
                                                    className="justify-center"
                                                >
                                                    Buy Now
                                                </Button>
                                                <span className="text-[10px] text-primary-600 font-bold uppercase tracking-wider mt-3 cursor-pointer hover:underline">Premium details</span>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Quotes;
