import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronDown, FiInfo, FiArrowRight, FiPhone, FiShield } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';

const InvestmentQuotes = () => {
    const [payType, setPayType] = useState('monthly');
    const [investAmount, setInvestAmount] = useState('₹10,000');
    const [investPeriod, setInvestPeriod] = useState('10 Yrs');

    // Fetch data from backend
    const { data, loading: isLoading, error } = useApi(CONFIG.ENDPOINTS.QUOTES.INVESTMENT);
    
    const quotes = data || [];

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                <Card className="p-8 text-center max-w-md w-full">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Failed to load investment quotes</h2>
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
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Analyzing best investment plans...</h2>
                </motion.div>
            </div>
        );
    }

    const periodOptions = ['5 Yrs', '10 Yrs', '15 Yrs', '20 Yrs', '25 Yrs'];

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header Filter Bar */}
            <header className="bg-white border-b shadow-sm sticky top-16 z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-6 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
                            <div className="flex flex-col min-w-[140px]">
                                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Investment amount</label>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-gray-900 text-lg">{investAmount}</span>
                                    <select 
                                        value={payType} 
                                        onChange={(e) => setPayType(e.target.value)}
                                        className="text-sm font-medium text-primary-600 bg-primary-50 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    >
                                        <option value="monthly">/mo</option>
                                        <option value="yearly">/yr</option>
                                    </select>
                                </div>
                            </div>

                            <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>

                            <div className="flex flex-col min-w-[120px]">
                                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Invest for</label>
                                <div className="flex items-center gap-2">
                                    <div className="relative">
                                        <select 
                                            value={investPeriod} 
                                            onChange={(e) => setInvestPeriod(e.target.value)}
                                            className="appearance-none bg-white text-gray-900 font-bold text-lg pr-6 focus:outline-none"
                                        >
                                            {periodOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                        </select>
                                        <FiChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                    </div>
                                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-bold uppercase">Till 2036</span>
                                </div>
                            </div>

                            <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>
                            
                            <div className="flex flex-col min-w-[120px]">
                                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Plan type</label>
                                <div className="relative">
                                    <select className="appearance-none bg-white text-gray-900 font-bold text-base pr-6 focus:outline-none">
                                        <option>Market linked</option>
                                        <option>Guaranteed</option>
                                    </select>
                                    <FiChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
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
                                <div className="bg-blue-50/50 border-b border-blue-100 px-5 py-2 text-xs font-medium text-blue-800 flex items-center justify-between">
                                    <span className="flex items-center gap-1">{quote.highlight || 'Top Performing Fund'} <FiInfo className="text-blue-400" /></span>
                                </div>
                                
                                <div className="p-6 flex flex-col md:flex-row gap-6">
                                    {/* Insurer Info */}
                                    <div className="md:w-1/4 flex flex-col items-center md:items-start border-r border-gray-100 md:pr-6">
                                        <div className="h-12 flex items-center justify-center mb-3">
                                            <img src={quote.logo} alt={quote.insurer} className="max-h-full max-w-full object-contain" />
                                        </div>
                                        <div className="text-sm font-bold text-gray-900 text-center md:text-left mb-2">{quote.insurer} {quote.planName}</div>
                                        <span className="text-[10px] uppercase font-bold text-green-700 bg-green-50 px-2 py-1 rounded">100% Tax Free</span>
                                    </div>

                                    {/* Plan Details */}
                                    <div className="md:w-2/4 grid grid-cols-2 gap-y-4 gap-x-2">
                                        <div>
                                            <label className="text-xs text-gray-500 block mb-1">Expected Fund Value</label>
                                            <div className="font-bold text-gray-900 text-xl mb-1">{quote.fundValue}</div>
                                            <button className="text-xs text-primary-600 flex items-center gap-1 hover:underline">View Details <FiChevronDown /></button>
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-500 block mb-1">Expected Returns</label>
                                            <div className="font-bold text-green-600 text-xl mb-1">{quote.returns || '12-15% p.a.'}</div>
                                            <button className="text-xs text-primary-600 flex items-center gap-1 hover:underline">Fund performance <FiChevronDown /></button>
                                        </div>
                                        <div className="col-span-2 mt-2">
                                            <label className="text-xs text-gray-500 block mb-1">Tax Savings</label>
                                            <div className="font-bold text-gray-900 text-sm flex items-center gap-1">
                                                {quote.taxBenefit} <FiInfo className="text-gray-400 text-sm" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Pricing & CTA */}
                                    <div className="md:w-1/4 flex flex-col justify-center border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 text-center md:text-right">
                                        <div className="flex items-end justify-center md:justify-end gap-1 mb-2">
                                            <span className="text-2xl font-bold text-gray-900">{quote.investAmount}</span>
                                            <span className="text-sm text-gray-500 mb-1">/mo</span>
                                        </div>
                                        <Button className="w-full justify-center group py-2 mb-2">
                                            Invest Now <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                        <div className="text-xs text-gray-500 mb-1 font-bold">Wealth Creation Plan</div>
                                        <div className="text-xs text-green-600 font-medium flex items-center justify-center md:justify-end gap-1">
                                            Save <strong>Brokerage</strong> <FiInfo className="text-gray-400" />
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Sidebar */}
                <aside className="w-full lg:w-1/3 space-y-6">
                    <Card className="p-6 bg-gradient-to-br from-primary-900 to-primary-800 text-white shadow-xl shadow-primary-900/20">
                        <p className="text-lg font-medium leading-tight mb-6 text-primary-50">Speak to our investment expert to find the best plan for your goals</p>
                        
                        <button className="w-full bg-white text-primary-900 hover:bg-gray-50 font-bold rounded-xl py-3 px-4 flex items-center justify-between transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center"><FiPhone /></div>
                                <span>Schedule a Call</span>
                            </div>
                            <FiArrowRight />
                        </button>
                    </Card>

                    <Card className="p-6 border-2 border-primary-100">
                        <div className="flex items-center gap-3 mb-4 text-primary-700">
                            <FiShield size={24} />
                            <span className="font-bold text-lg leading-tight">TrustCover Guarantees <strong className="text-primary-900">SECURE</strong> investment management</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-6">Trusted by thousands of investors for long-term wealth creation</p>
                        <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
                            <div>
                                <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">Assets Managed</label>
                                <div className="text-xl font-bold text-gray-900">₹500 Cr+</div>
                            </div>
                            <div>
                                <label className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mb-1">Active Investors</label>
                                <div className="text-xl font-bold text-gray-900">50,000+</div>
                            </div>
                        </div>
                    </Card>
                </aside>
            </main>
        </div>
    );
};

export default InvestmentQuotes;
