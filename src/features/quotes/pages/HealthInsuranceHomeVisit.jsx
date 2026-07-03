import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiHome, FiCalendar, FiClock, FiX } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

const HealthInsuranceHomeVisit = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [wantsHomeVisit, setWantsHomeVisit] = useState(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const handleOptionSelect = (option) => {
        setWantsHomeVisit(option);
        setTimeout(() => {
            navigate('/health-quotes', { state: { ...location.state, homeVisit: option } });
        }, 300);
    };

    const toggleDrawer = (e) => {
        if (e) e.preventDefault();
        setIsDrawerOpen(!isDrawerOpen);
    };

    const drawerContent = [
        { title: 'Expert Consultation', desc: 'Our certified experts will visit your home at your preferred time.' },
        { title: 'Plan Comparison', desc: 'Get a detailed comparison of top health insurance plans side-by-side.' },
        { title: 'Document Assistance', desc: 'Hassle-free documentation and application process handled by our team.' },
        { title: 'Zero Cost', desc: 'This service is completely free of charge for our customers.' }
    ];

    const advisors = [
        { id: 1, initials: 'ARV', name: 'Avadhut Ramakant Velhal', since: '2022', languages: 'Marathi, Hindi & English', helped: '786' },
        { id: 2, initials: 'GVJ', name: 'Gaurav Vijay Jain', since: '2021', languages: 'Hindi & English', helped: '942' }
    ];

    return (
        <div className="bg-gray-50/50 min-h-[calc(100vh-80px)] py-12 lg:py-24 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <button 
                        onClick={() => navigate(-1)}
                        className="mb-6 flex items-center text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors"
                    >
                        <FiArrowLeft className="mr-2" size={20} /> Back
                    </button>
                    
                    <Card className="shadow-2xl shadow-primary-900/10 border-0 bg-white">
                        <CardBody className="p-8 md:p-12">
                            <div className="text-center mb-10">
                                <div className="w-20 h-20 mx-auto bg-primary-50 rounded-full flex items-center justify-center mb-6">
                                    <FiHome size={40} className="text-primary-600" />
                                </div>
                                <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Would you like a free home visit?</h1>
                                <p className="text-gray-600">
                                    Our expert will visit your home to help you choose the best plan and assist with documentation.
                                    <button className="text-primary-600 font-semibold ml-1 hover:underline focus:outline-none" onClick={toggleDrawer}>
                                        See how it works ›
                                    </button>
                                </p>
                            </div>

                            <div className="space-y-4 mb-10">
                                <button 
                                    className={`w-full text-left p-6 rounded-2xl border-2 transition-all flex items-center gap-6 ${wantsHomeVisit === true ? 'border-primary-500 bg-primary-50/50 shadow-sm' : 'border-gray-100 hover:border-primary-200 hover:bg-gray-50'}`}
                                    onClick={() => handleOptionSelect(true)}
                                >
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${wantsHomeVisit === true ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                                        <FiCalendar size={24} />
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className={`font-bold text-lg mb-1 ${wantsHomeVisit === true ? 'text-primary-900' : 'text-gray-900'}`}>Yes, I want expert help</h3>
                                        <p className="text-sm text-gray-500">Schedule a free consultation at your home</p>
                                    </div>
                                    <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${wantsHomeVisit === true ? 'border-primary-600' : 'border-gray-300'}`}>
                                        {wantsHomeVisit === true && <div className="w-3 h-3 bg-primary-600 rounded-full"></div>}
                                    </div>
                                </button>

                                <button 
                                    className={`w-full text-left p-6 rounded-2xl border-2 transition-all flex items-center gap-6 ${wantsHomeVisit === false ? 'border-primary-500 bg-primary-50/50 shadow-sm' : 'border-gray-100 hover:border-primary-200 hover:bg-gray-50'}`}
                                    onClick={() => handleOptionSelect(false)}
                                >
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${wantsHomeVisit === false ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                                        <FiClock size={24} />
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className={`font-bold text-lg mb-1 ${wantsHomeVisit === false ? 'text-primary-900' : 'text-gray-900'}`}>No, I will choose myself</h3>
                                        <p className="text-sm text-gray-500">I prefer to browse and buy online</p>
                                    </div>
                                    <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${wantsHomeVisit === false ? 'border-primary-600' : 'border-gray-300'}`}>
                                        {wantsHomeVisit === false && <div className="w-3 h-3 bg-primary-600 rounded-full"></div>}
                                    </div>
                                </button>
                            </div>

                            <div className="flex items-center justify-center gap-6 text-sm font-semibold text-gray-600 bg-gray-50 py-4 rounded-xl border border-gray-100">
                                <div className="flex items-center gap-2"><span>🛡️</span> Safe</div>
                                <div className="flex items-center gap-2"><span>💎</span> Zero Cost</div>
                                <div className="flex items-center gap-2"><span>👨‍🏫</span> Expert</div>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>
            </div>

            {/* Side Drawer Overlay */}
            <AnimatePresence>
                {isDrawerOpen && (
                    <>
                        <motion.div 
                            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={toggleDrawer}
                        />
                        <motion.div 
                            className="fixed right-0 top-0 bottom-0 w-full md:w-[450px] bg-white shadow-2xl z-50 flex flex-col"
                            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        >
                            <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
                                <h2 className="text-xl font-bold text-gray-900">How Home Visit Works</h2>
                                <button onClick={toggleDrawer} className="p-2 bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200 transition-colors"><FiX size={20} /></button>
                            </div>
                            
                            <div className="flex-1 overflow-y-auto">
                                <div className="p-8 bg-primary-50">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6 leading-tight">Get personalized Health Insurance advise at your home!</h2>
                                    <ul className="space-y-3 font-semibold text-gray-700 mb-6">
                                        <li className="flex items-center gap-2"><span className="text-amber-500 text-xl">⭐</span> Insurance at your home</li>
                                        <li className="flex items-center gap-2"><span className="text-amber-500 text-xl">⭐</span> We will do paperwork</li>
                                        <li className="flex items-center gap-2"><span className="text-amber-500 text-xl">⭐</span> Trusted, safe & expert advisors</li>
                                    </ul>
                                </div>

                                <div className="p-8">
                                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">How it works</h3>
                                    <div className="space-y-6">
                                        {drawerContent.map((item, index) => (
                                            <div key={index} className="flex gap-4">
                                                <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold flex-shrink-0">{index + 1}</div>
                                                <div>
                                                    <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                                                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="p-8 bg-gray-50">
                                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">700+ certified advisors</h3>
                                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                                        {advisors.map(advisor => (
                                            <div key={advisor.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex-shrink-0 w-64">
                                                <div className="flex items-center gap-4 mb-4">
                                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-600 to-primary-400 text-white flex items-center justify-center font-bold">{advisor.initials}</div>
                                                    <div>
                                                        <h4 className="font-bold text-gray-900 text-sm">{advisor.name}</h4>
                                                        <p className="text-xs text-gray-500">Since {advisor.since}</p>
                                                    </div>
                                                </div>
                                                <div className="text-xs text-gray-600 space-y-2">
                                                    <p>🗣️ Fluent in <span className="font-semibold text-gray-900">{advisor.languages}</span></p>
                                                    <p>🤝 Helped over <span className="font-semibold text-gray-900">{advisor.helped}</span> customers</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-6 border-t border-gray-100 bg-white shadow-lg sticky bottom-0">
                                <Button size="lg" fullWidth onClick={toggleDrawer}>Got it, thanks!</Button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default HealthInsuranceHomeVisit;
