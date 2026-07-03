import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiHeart, FiBriefcase, FiUmbrella, FiTruck } from 'react-icons/fi';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';
import { Card, CardBody } from '@/components/ui/Card';

const iconMap = {
    car: <FiTruck size={28} />,
    bike: <FiTruck size={28} />,
    commercial: <FiBriefcase size={28} />,
    health: <FiHeart size={28} />,
    travel: <FiUmbrella size={28} />,
    life: <FiShield size={28} />,
    investment: <FiTrendingUp size={28} />
};

import { FiTrendingUp } from 'react-icons/fi';

const InsurancePlans = () => {
    // Fetch dynamic content from API
    const { data: plansData } = useApi(CONFIG.ENDPOINTS.PUBLIC?.PLANS || '/public/plans', { method: 'GET' }, true);

    const fallbackCategories = [
        {
            title: 'Vehicle Insurance',
            description: 'Comprehensive protection for all your vehicles on the road.',
            plans: [
                { id: 'car', title: 'Car Insurance', description: 'Zero depreciation cover with cashless repairs at 5000+ network garages.', link: '/car-insurance', color: 'bg-blue-50 text-blue-600' },
                { id: 'bike', title: 'Bike Insurance', description: 'Instant two-wheeler policy issuance with multi-year discount options.', link: '/bike-insurance', color: 'bg-green-50 text-green-600' },
                { id: 'commercial', title: 'Commercial Vehicle', description: 'Fleet protection and business vehicle insurance.', link: '/commercial-insurance', color: 'bg-purple-50 text-purple-600' },
            ]
        },
        {
            title: 'Life & Health',
            description: 'Secure your family\'s future and cover medical emergencies.',
            plans: [
                { id: 'health', title: 'Health Insurance', description: 'Extensive medical coverage for individuals and families.', link: '/health-insurance', color: 'bg-red-50 text-red-600' },
                { id: 'life', title: 'Life Insurance', description: 'Financial security and term plans to protect your loved ones.', link: '/life-insurance', color: 'bg-indigo-50 text-indigo-600' },
            ]
        },
        {
            title: 'Other Products',
            description: 'Specialized coverage and wealth growth plans.',
            plans: [
                { id: 'travel', title: 'Travel Insurance', description: 'Stress-free domestic and international trips with emergency assistance.', link: '/travel-insurance', color: 'bg-cyan-50 text-cyan-600' },
                { id: 'investment', title: 'Investment Plans', description: 'Grow your wealth with guaranteed returns and tax benefits.', link: '/investment-plans', color: 'bg-amber-50 text-amber-600' },
            ]
        }
    ];

    const categories = plansData?.categories || fallbackCategories;

    return (
        <div className="bg-gray-50/50 min-h-screen pb-24">
            {/* Hero Section */}
            <section className="bg-white pt-24 pb-16 lg:pt-32 lg:pb-24 border-b border-gray-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
                            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">Insurance Plans</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed font-light">
                            Choose from our comprehensive range of premium insurance products designed to protect what matters most to you.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Plans Catalog */}
            <section className="pt-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-20">
                        {categories.map((category, catIndex) => (
                            <div key={catIndex}>
                                <motion.div 
                                    className="mb-8"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                >
                                    <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
                                    <p className="text-gray-500 mt-1">{category.description}</p>
                                </motion.div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {category.plans.map((plan, index) => (
                                        <motion.div
                                            key={plan.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, margin: "-50px" }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            <Link to={plan.link} className="block group">
                                                <Card hover className="h-full bg-white border-transparent hover:border-primary-100 transition-all duration-300">
                                                    <CardBody className="p-8">
                                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${plan.color}`}>
                                                            {iconMap[plan.id] || <FiShield size={28} />}
                                                        </div>
                                                        <h3 className="text-xl font-bold text-gray-900 mb-3">{plan.title}</h3>
                                                        <p className="text-gray-600 mb-8 line-clamp-2">{plan.description}</p>
                                                        <div className="flex items-center text-primary-600 font-semibold mt-auto group-hover:gap-2 transition-all duration-300">
                                                            <span>View Details</span>
                                                            <FiArrowRight className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                                        </div>
                                                    </CardBody>
                                                </Card>
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default InsurancePlans;
