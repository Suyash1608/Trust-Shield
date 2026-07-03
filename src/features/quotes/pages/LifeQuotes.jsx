import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiFilter, FiChevronDown, FiInfo, FiCheck, FiArrowRight, FiPhone, FiUser, FiHelpCircle, FiClock, FiShield } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';

const LifeQuotes = () => {
    const [payType, setPayType] = useState('monthly'); // 'monthly' or 'yearly'
    const [lifeCover, setLifeCover] = useState('25 L');
    const [coverTill, setCoverTill] = useState('65 Yrs of age');

    // Fetch data from backend
    const { data, loading: isLoading, error } = useApi(CONFIG.ENDPOINTS.QUOTES.LIFE);
    
    const quotes = data || [];

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                <Card className="p-8 text-center max-w-md w-full">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Failed to load life quotes</h2>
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
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Fetching best life plans...</h2>
                </motion.div>
            </div>
        );
    }

    const coverOptions = [
        '20 L', '25 L', '50 L', '75 L', '1 Crore', '1.5 Crore', '2 Crore', '5 Crore'
    ];
    const ageOptions = ['55 Yrs of age', '60 Yrs of age', '65 Yrs of age', '70 Yrs of age', '75 Yrs of age'];

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header / Filter Bar */}
            <header className="bg-white border-b shadow-sm sticky top-16 z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                    <div className="flex flex-wrap items-center gap-4 md:gap-6 lg:gap-8">
                        <button className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full transition-colors">
                            <FiFilter /> Sort/Filter
                        </button>
                        
                        <div className="flex items-center gap-3">
                            <label className="text-sm text-gray-500 font-medium">Life cover</label>
                            <div className="relative">
                                <select 
                                    value={lifeCover} 
                                    onChange={(e) => setLifeCover(e.target.value)}
                                    className="appearance-none bg-white border border-gray-300 text-gray-700 font-bold py-2 pl-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                                >
                                    {coverOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                </select>
                                <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={14} />
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <label className="text-sm text-gray-500 font-medium">Cover till</label>
                            <div className="relative">
                                <select 
                                    value={coverTill} 
                                    onChange={(e) => setCoverTill(e.target.value)}
                                    className="appearance-none bg-white border border-gray-300 text-gray-700 font-bold py-2 pl-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                                >
                                    {ageOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                </select>
                                <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={14} />
                            </div>
                        </div>

                        <div className="flex flex-col ml-auto mr-4">
                            <div className="flex bg-gray-100 p-1 rounded-lg">
                                <button 
                                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${payType === 'monthly' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`} 
                                    onClick={() => setPayType('monthly')}
                                >Monthly</button>
                                <button 
                                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${payType === 'yearly' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`} 
                                    onClick={() => setPayType('yearly')}
                                >Yearly</button>
                            </div>
                            <span className="text-[10px] text-green-600 font-bold text-center mt-1">Save 5%** on Yearly</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
                {/* Quotes List */}
                <div className="w-full lg:w-2/3 space-y-6">
                    {quotes.map((quote, index) => (
                        <motion.div 
                            key={quote.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card hover className="border-2 border-transparent hover:border-primary-100 transition-all overflow-hidden">
                                <div className="bg-green-50/50 border-b border-green-100 px-5 py-2 text-xs font-medium text-green-800 flex items-center justify-between">
                                    <span className="flex items-center gap-1">Income proof not required up to ₹2 Cr <FiInfo className="text-gray-400" /></span>
                                </div>
                                
                                <div className="p-6 flex flex-col md:flex-row gap-6">
                                    {/* Insurer Info */}
                                    <div className="md:w-1/4 flex flex-col items-center md:items-start border-r border-gray-100 md:pr-6">
                                        <div className="h-12 flex items-center justify-center mb-3">
                                            <img src={quote.logo} alt={quote.insurer} className="max-h-full max-w-full object-contain" />
                                        </div>
                                        <div className="text-sm font-bold text-gray-900 text-center md:text-left mb-2">{quote.insurer} {quote.planName}</div>
                                        {quote.lowestPrice && <span className="text-[10px] uppercase font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded">Lowest Price</span>}
                                    </div>

                                    {/* Plan Details */}
                                    <div className="md:w-2/4 grid grid-cols-2 gap-y-4 gap-x-2">
                                        <div>
                                            <label className="text-xs text-gray-500 block mb-1">Life cover</label>
                                            <div className="font-bold text-gray-900 text-lg mb-1">{quote.lifeCover}</div>
                                            <button className="text-xs text-primary-600 flex items-center gap-1 hover:underline">1 Free Benefit <FiChevronDown /></button>
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-500 block mb-1">Cover till age</label>
                                            <div className="font-bold text-gray-900 text-lg mb-1">{quote.coverTill}</div>
                                            <button className="text-xs text-primary-600 flex items-center gap-1 hover:underline">Full refund <FiChevronDown /></button>
                                        </div>
                                        <div className="col-span-2 mt-2">
                                            <label className="text-xs text-gray-500 block mb-1">Claim settled</label>
                                            <div className="font-bold text-green-600 text-lg flex items-center gap-1">
                                                {quote.claimSettled} <FiInfo className="text-gray-400 text-sm" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Pricing & CTA */}
                                    <div className="md:w-1/4 flex flex-col justify-center border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 text-center md:text-right">
                                        <div className="flex items-end justify-center md:justify-end gap-1 mb-2">
                                            <span className="text-2xl font-bold text-gray-900">₹{payType === 'monthly' ? quote.monthlyPremium : quote.yearlyPremium}</span>
                                            <span className="text-sm text-gray-500 mb-1">/{payType === 'monthly' ? 'mo' : 'yr'}</span>
                                        </div>
                                        <Button className="w-full justify-center group py-2 mb-2">
                                            Proceed <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                        <div className="text-xs text-gray-500 mb-1">₹{payType === 'monthly' ? Math.round(quote.monthlyPremium * 1.18) : Math.round(quote.yearlyPremium * 1.18)} Incl. GST</div>
                                        <div className="text-xs text-green-600 font-medium flex items-center justify-center md:justify-end gap-1">
                                            Online Saving <strong>₹{payType === 'monthly' ? 648 : 7800}</strong> <FiInfo className="text-gray-400" />
                                        </div>
                                    </div>
                                </div>

                                {quote.discount && (
                                    <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex items-center justify-between">
                                        <span className="text-sm text-gray-700 font-medium flex items-center gap-2">
                                            <FiShield className="text-primary-500" /> {quote.discount}
                                        </span>
                                        <button className="text-sm text-primary-600 font-medium hover:underline">See how</button>
                                    </div>
                                )}
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Sidebar */}
                <aside className="w-full lg:w-1/3 space-y-6">
                    <Card className="p-6 bg-gradient-to-br from-primary-900 to-primary-800 text-white shadow-xl shadow-primary-900/20">
                        <p className="text-lg font-medium leading-tight mb-6 text-primary-50">Speak to our expert to find the best term plan for you</p>
                        
                        <button className="w-full bg-white text-primary-900 hover:bg-gray-50 font-bold rounded-xl py-3 px-4 flex items-center justify-between mb-3 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center"><FiPhone /></div>
                                <span>Schedule a Call</span>
                            </div>
                            <FiArrowRight />
                        </button>

                        <button className="w-full bg-primary-800 hover:bg-primary-700 border border-primary-700 text-white font-bold rounded-xl py-3 px-4 flex items-center justify-between transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-primary-900/50 text-primary-300 flex items-center justify-center"><FiUser /></div>
                                <span>Know Your Advisor</span>
                            </div>
                            <FiArrowRight />
                        </button>
                    </Card>

                    <Card className="p-6 border-2 border-primary-100">
                        <div className="flex items-center gap-3 mb-4 text-primary-700">
                            <FiShield size={24} />
                            <span className="font-bold text-lg leading-tight">TrustCover Guarantees <strong className="text-primary-900">FREE</strong> claim support</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-6">Claim amount settled for our customers (since 2018)</p>
                        <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
                            <div>
                                <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">Amount Settled</label>
                                <div className="text-xl font-bold text-gray-900">₹2,069 Cr</div>
                            </div>
                            <div>
                                <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">Claims Assisted</label>
                                <div className="text-xl font-bold text-gray-900">2,660</div>
                            </div>
                        </div>
                    </Card>
                </aside>
            </main>
        </div>
    );
};

export default LifeQuotes;
