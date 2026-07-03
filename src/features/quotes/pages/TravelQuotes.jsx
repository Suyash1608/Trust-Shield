import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFilter, FiCheck, FiChevronDown, FiCheckCircle } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';

const TravelQuotes = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [sortBy, setSortBy] = useState('relevance');
    const [selectedPlans, setSelectedPlans] = useState([]);
    const [expandedFeatures, setExpandedFeatures] = useState({});
    
    // Get data from navigation state
    const tripData = location.state || {
        destination: 'USA',
        startDate: '2024-04-01',
        endDate: '2024-04-10',
        travellers: 1,
        travellerAges: [28]
    };

    // Fetch data from backend
    const { data, loading: isLoading, error } = useApi(CONFIG.ENDPOINTS.QUOTES.TRAVEL);
    
    const plans = data || [];

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                <Card className="p-8 text-center max-w-md w-full">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Failed to load travel plans</h2>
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
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Finding best travel plans...</h2>
                </motion.div>
            </div>
        );
    }

    const toggleFeatures = (planId) => {
        setExpandedFeatures({
            ...expandedFeatures,
            [planId]: !expandedFeatures[planId]
        });
    };

    const handleCompare = (planId) => {
        if (selectedPlans.includes(planId)) {
            setSelectedPlans(selectedPlans.filter(id => id !== planId));
        } else if (selectedPlans.length < 3) {
            setSelectedPlans([...selectedPlans, planId]);
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    };

    const getLogoColor = (id) => {
        const colors = {
            1: '#C41E3A', // ICICI - Red
            2: '#8B0000', // IndusInd - Dark Red
            3: '#FF6600', // CARE - Orange
            4: '#004B8D', // HDFC - Blue
            5: '#0066CC', // Bajaj - Blue
            6: '#1E90FF', // TATA - Light Blue
            7: '#FF4500', // Reliance - Orange Red
            8: '#4169E1', // SBI - Royal Blue
            9: '#228B22', // United India - Green
            10: '#DC143C' // NIA - Crimson
        };
        return colors[id] || '#0066ff';
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-32">
            {/* Trip Summary Bar */}
            <div className="bg-white border-b sticky top-16 z-20 shadow-sm flex justify-center p-4">
                <div className="inline-flex items-center gap-3 md:gap-4 text-sm md:text-base font-medium text-gray-700 bg-gray-100 px-6 py-3 rounded-full shadow-inner">
                    <span className="text-primary-600 font-bold">{tripData.destination || 'United Arab Emirates'}</span>
                    <span className="text-gray-300">|</span>
                    <span>{tripData.travellers} member{tripData.travellers > 1 ? 's' : ''}</span>
                    <span className="text-gray-300">|</span>
                    <span>{tripData.startDate ? new Date(tripData.startDate).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'}) : '27 Mar'} - {tripData.endDate ? new Date(tripData.endDate).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'}) : '22 Apr'}</span>
                    <button onClick={() => navigate('/travel-insurance')} className="ml-2 text-primary-600 hover:text-primary-800 font-bold flex items-center transition-colors">
                        Edit <FiChevronDown className="-rotate-90 ml-1" />
                    </button>
                </div>
            </div>

            {/* Header Title */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Showing {plans.length} plans for {tripData.travellers} member{tripData.travellers > 1 ? 's' : ''}</h1>
            </div>

            {/* Filter Bar */}
            <div className="bg-white border-y border-gray-200 py-4 mb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
                        <span className="text-gray-500 font-medium whitespace-nowrap">Filters:</span>
                        {[
                            'Plan Type', 'Sum Insured', 'Sort by', 'Insurer', 'Visa Type', 'Coverages', 'Purpose'
                        ].map((filter, i) => (
                            <button 
                                key={filter} 
                                className={`flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full border text-sm font-medium transition-colors ${i === 2 ? 'bg-primary-50 border-primary-200 text-primary-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                            >
                                {filter} <FiChevronDown />
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Plans Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {plans.map((plan, index) => (
                        <motion.div 
                            key={plan.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card hover className="h-full flex flex-col border-2 border-transparent hover:border-primary-100 transition-all duration-300">
                                {/* Header */}
                                <div className="p-5 flex items-start justify-between border-b border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <div 
                                            className="w-12 h-12 rounded flex items-center justify-center text-white font-bold text-sm shadow-sm"
                                            style={{ backgroundColor: getLogoColor(plan.id) }}
                                        >
                                            {plan.logo}
                                        </div>
                                        <div>
                                            <h4 className="text-base font-bold text-gray-900">{plan.insurer}</h4>
                                            <p className="text-xs text-gray-500 font-medium">{plan.planName}</p>
                                        </div>
                                    </div>
                                    <label className="flex items-center gap-2 cursor-pointer group">
                                        <input 
                                            type="checkbox"
                                            className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500 cursor-pointer"
                                            checked={selectedPlans.includes(plan.id)}
                                            onChange={() => handleCompare(plan.id)}
                                        />
                                        <span className="text-xs font-medium text-gray-600 group-hover:text-gray-900">Compare</span>
                                    </label>
                                </div>

                                {/* Note */}
                                {plan.note && (
                                    <div className="bg-yellow-50 px-5 py-2 text-xs font-medium text-yellow-800 flex items-center gap-2">
                                        <span className="text-[10px]">◆</span>
                                        {plan.note}
                                    </div>
                                )}

                                {/* Features */}
                                <div className="p-5 flex-grow space-y-3">
                                    {plan.features.slice(0, expandedFeatures[plan.id] ? plan.features.length : 6).map((feature, idx) => (
                                        <div key={idx} className={`flex items-start gap-3 text-sm ${feature.highlight ? 'text-green-700 font-medium' : 'text-gray-600'}`}>
                                            <FiCheck className={`mt-0.5 flex-shrink-0 ${feature.highlight ? 'text-green-500' : 'text-primary-500'}`} />
                                            <div>
                                                <span>{feature.name}</span>
                                                {feature.value && <span className="font-semibold ml-1">: {feature.value}</span>}
                                            </div>
                                        </div>
                                    ))}
                                    
                                    {/* View All Features */}
                                    {plan.features.length > 6 && (
                                        <button 
                                            className="text-primary-600 hover:text-primary-700 text-sm font-medium mt-2 transition-colors"
                                            onClick={() => toggleFeatures(plan.id)}
                                        >
                                            {expandedFeatures[plan.id] ? 'View less features' : 'View all features'} ›
                                        </button>
                                    )}
                                </div>

                                {/* Footer */}
                                <div className="bg-gray-50 p-5 rounded-b-2xl border-t border-gray-100 flex items-center justify-between mt-auto">
                                    <div>
                                        <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Premium</p>
                                        <div className="text-xl font-bold text-gray-900">{formatCurrency(plan.premium)}</div>
                                    </div>
                                    <Button className="pl-5 pr-2 py-2 flex flex-col items-end group">
                                        <div className="flex items-center gap-1 font-bold text-sm">
                                            Proceed <FiChevronDown className="-rotate-90 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                        <span className="text-[10px] opacity-80 font-normal">3 Options</span>
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Compare Bar */}
            <AnimatePresence>
                {selectedPlans.length > 0 && (
                    <motion.div 
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-[0_-4px_20px_rgba(0,0,0,0.08)] z-50 p-4"
                    >
                        <div className="max-w-7xl mx-auto flex items-center justify-between">
                            <span className="text-gray-800 font-medium">
                                <span className="font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded-md mr-2">{selectedPlans.length}</span> 
                                plan{selectedPlans.length > 1 ? 's' : ''} selected for comparison
                            </span>
                            <Button>Compare Now</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default TravelQuotes;
