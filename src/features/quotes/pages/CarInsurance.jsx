import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiShield, FiArrowRight, FiInfo, FiZap } from 'react-icons/fi';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

const iconMap = {
    FiShield: <FiShield size={24} />,
    FiCheckCircle: <FiCheckCircle size={24} />,
    FiInfo: <FiInfo size={24} />,
    FiZap: <FiZap size={24} />
};

const CarInsurance = () => {
    const [carNumber, setCarNumber] = useState('');
    const navigate = useNavigate();

    const { data: pageData } = useApi(CONFIG.ENDPOINTS.PUBLIC?.CAR || '/public/car', { method: 'GET' }, true);

    const handleViewPrices = (e) => {
        e.preventDefault();
        // Forward the car number state to calculator/quote page
        navigate('/contact', { state: { carNumber } });
    };

    const fallbackBenefits = [
        { icon: 'FiShield', title: 'Highest Settlement Ratio', description: 'Over 98% of claims settled successfully within 24 hours. Your peace of mind is guaranteed.' },
        { icon: 'FiCheckCircle', title: 'Massive Garage Network', description: 'Access to 5,000+ cashless network garages across India for seamless repairs.' },
        { icon: 'FiInfo', title: '24/7 Priority Support', description: 'Round-the-clock roadside assistance and dedicated claim support representatives.' }
    ];

    const benefits = pageData?.benefits || fallbackBenefits;

    return (
        <div className="bg-gray-50/50 min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-gray-50 -z-10" />
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[600px] h-[600px] bg-blue-100 rounded-full blur-3xl opacity-50 -z-10" />
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }} 
                            animate={{ opacity: 1, y: 0 }} 
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-bold mb-8 shadow-sm">
                                <FiZap className="text-blue-600" /> Get policy in 10 minutes<sup className="text-blue-500">^</sup>
                            </div>
                            
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4">
                                Compare & save <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">upto 91%<sup className="text-3xl">*</sup></span><br/>
                                <span className="text-gray-600 text-3xl md:text-4xl font-semibold">on Car Insurance</span>
                            </h1>
                            <p className="text-gray-500 mb-10 text-lg">Instant issuance • Zero documentation • Cashless claims</p>
                            
                            <Card className="max-w-xl mx-auto shadow-2xl shadow-blue-900/10 border-0 bg-white p-2">
                                <CardBody className="p-4 sm:p-6">
                                    <form onSubmit={handleViewPrices} className="flex flex-col sm:flex-row gap-4">
                                        <div className="flex-grow">
                                            <input 
                                                type="text" 
                                                placeholder="Enter car number (e.g. MH-01-AB-1234)" 
                                                value={carNumber}
                                                onChange={(e) => setCarNumber(e.target.value.toUpperCase())}
                                                maxLength={11}
                                                required
                                                className="w-full h-14 px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all uppercase placeholder:normal-case placeholder:font-normal placeholder:text-gray-400"
                                            />
                                        </div>
                                        <Button type="submit" size="lg" className="h-14 px-8 bg-blue-600 hover:bg-blue-700 shadow-blue-500/25 sm:w-auto w-full">
                                            View Prices <FiArrowRight className="ml-2" />
                                        </Button>
                                    </form>
                                    
                                    <div className="mt-6 pt-6 border-t border-gray-100 text-sm text-gray-600">
                                        Brand new car? <Link to="/car-questions" className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Click here to get started <FiArrowRight className="inline" /></Link>
                                    </div>
                                </CardBody>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose TrustCover?</h2>
                        <p className="text-lg text-gray-600">Trusted by millions of car owners across India for our transparent and lightning-fast service.</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {benefits.map((benefit, index) => (
                            <motion.div 
                                key={index} 
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card hover className="h-full border-transparent bg-gray-50/50">
                                    <CardBody className="p-8 text-center flex flex-col items-center">
                                        <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
                                            {iconMap[benefit.icon] || <FiShield size={28} />}
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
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

export default CarInsurance;
