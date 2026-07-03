import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiArrowRight, FiShield, FiTrendingUp, FiDollarSign, FiClock, FiZap } from 'react-icons/fi';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

const InvestmentPlans = () => {
    const navigate = useNavigate();
    const { data: pageData } = useApi(CONFIG.ENDPOINTS.PUBLIC?.INVESTMENT || '/public/investment', { method: 'GET' }, true);

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        mobile: '',
        countryCode: '+91'
    });

    const [countries, setCountries] = useState([]);
    const [loadingCountries, setLoadingCountries] = useState(true);

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const response = await fetch('https://restcountries.com/v3.1/all?fields=name,idd,flag,cca2');
                const data = await response.json();
                
                const countryList = data
                    .filter(c => c.idd.root)
                    .map(c => ({
                        name: c.name.common,
                        flag: c.flag,
                        dialCode: `${c.idd.root}${c.idd.suffixes?.[0] || ''}`
                    }))
                    .sort((a, b) => a.name.localeCompare(b.name));

                setCountries(countryList);
                setLoadingCountries(false);
            } catch (error) {
                console.error('Error fetching countries:', error);
                setLoadingCountries(false);
                setCountries([{ name: 'India', flag: '🇮🇳', dialCode: '+91' }]);
            }
        };

        fetchCountries();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name === 'mobile') {
            if (value !== '' && !/^\d+$/.test(value)) return;
            if (value.length > 10) return;
        }
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/investment-quotes');
    };

    const fallbackStats = [
        { icon: <FiTrendingUp className="text-teal-500" size={24} />, label: 'Tax-Free Returns', value: 'Upto 8%*' },
        { icon: <FiShield className="text-blue-500" size={24} />, label: 'In-built Life Cover', value: '₹1 Crore' },
        { icon: <FiDollarSign className="text-green-500" size={24} />, label: 'Starts from', value: '₹1,000/mo' },
        { icon: <FiClock className="text-amber-500" size={24} />, label: 'Wealth Creation', value: 'Long Term' }
    ];

    const fallbackPlans = [
        { name: 'Guaranteed Returns', coverage: 'Fixed Growth', premium: '₹10,000/month', features: ['Tax Free Returns', 'Life Cover Included', 'Flexible Payouts', 'Low Risk'] },
        { name: 'Unit Linked (ULIP)', coverage: 'Market Linked', premium: '₹5,000/month', features: ['High Growth Potential', 'Multiple Fund Options', 'Tax Benefits under 80C', 'Wealth Creation'] },
        { name: 'Retirement Plan', coverage: 'Pension', premium: '₹15,000/month', features: ['Lifelong Pension', 'Spouse Coverage Options', 'Bonus Additions', 'Financial Independence'] },
    ];

    const stats = pageData?.stats || fallbackStats;
    const plans = pageData?.plans || fallbackPlans;

    return (
        <div className="bg-gray-50/50 min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white -z-20" />
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-600 rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/3 -z-10" />
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }} 
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-white"
                        >
                            <span className="inline-block py-1 px-3 rounded-full bg-teal-500/20 text-teal-300 text-sm font-semibold mb-6 border border-teal-500/30">
                                Best Investment Plans 2024
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
                                Invest <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-200">₹10K/month</span> & Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-200">₹1 Crore*</span> Tax-Free
                            </h1>
                            <p className="text-xl text-gray-300 mb-12 max-w-lg leading-relaxed font-light">
                                Secure your future with top-rated investment plans offering high returns and life cover. Start wealth creation today.
                            </p>
                            
                            <div className="grid grid-cols-2 gap-6">
                                {stats.map((stat, index) => (
                                    <div key={index} className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/10">
                                            {stat.icon}
                                        </div>
                                        <div>
                                            <div className="text-xl font-bold text-white">{stat.value}</div>
                                            <div className="text-sm text-gray-400">{stat.label}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, x: 50 }} 
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="lg:ml-auto w-full max-w-md"
                        >
                            <Card className="border-0 shadow-2xl shadow-teal-900/50 bg-white">
                                <CardBody className="p-8">
                                    <div className="text-center mb-6">
                                        <h3 className="text-2xl font-bold text-gray-900">Get Free Investment Quotes</h3>
                                        <p className="text-sm text-gray-500 mt-1">Takes less than a minute</p>
                                    </div>
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                                            <input type="text" name="fullName" placeholder="Enter your full name" value={formData.fullName} onChange={handleInputChange} required className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all" />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                            <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleInputChange} required className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all" />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number</label>
                                            <div className="flex gap-2">
                                                <select 
                                                    name="countryCode" 
                                                    value={formData.countryCode} 
                                                    onChange={handleInputChange}
                                                    required
                                                    className="w-1/3 h-12 px-2 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all text-sm"
                                                >
                                                    {loadingCountries ? <option>...</option> : countries.map((country, idx) => <option key={`${country.name}-${idx}`} value={country.dialCode}>{country.flag} {country.dialCode}</option>)}
                                                </select>
                                                <input 
                                                    type="tel" name="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleInputChange} maxLength="10" pattern="[0-9]{10}" required
                                                    className="w-2/3 h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                                                />
                                            </div>
                                        </div>

                                        <Button type="submit" size="lg" fullWidth className="mt-2 h-14 bg-gradient-to-r from-teal-600 to-teal-500 border-0">
                                            View Plans <FiArrowRight className="ml-2" />
                                        </Button>
                                        <p className="text-center text-xs text-gray-400 mt-4">
                                            By clicking, you agree to our <Link to="/terms" className="underline hover:text-gray-600">Terms & Conditions</Link>
                                        </p>
                                    </form>
                                </CardBody>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Plans Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Top Investment Strategies</h2>
                        <p className="text-lg text-gray-600">Choose a plan that fits your financial roadmap.</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {plans.map((plan, index) => (
                            <motion.div 
                                key={index} 
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card hover className="h-full border-gray-100 flex flex-col">
                                    <div className="p-8 border-b border-gray-100 bg-gray-50/50">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                                        <div className="text-3xl font-extrabold text-teal-600 mb-1">{plan.coverage}</div>
                                        <div className="text-gray-500 font-medium">{plan.premium}</div>
                                    </div>
                                    <CardBody className="p-8 flex flex-col flex-grow">
                                        <ul className="space-y-4 mb-8 flex-grow">
                                            {plan.features.map((feature, idx) => (
                                                <li key={idx} className="flex items-start gap-3">
                                                    <FiCheckCircle className="text-teal-500 mt-1 flex-shrink-0" size={18} />
                                                    <span className="text-gray-600">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <Link to="/contact" className="mt-auto block w-full">
                                            <Button variant="outline" fullWidth>Learn More <FiArrowRight className="ml-2" /></Button>
                                        </Link>
                                    </CardBody>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default InvestmentPlans;
