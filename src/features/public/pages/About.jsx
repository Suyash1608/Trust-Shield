import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiUsers, FiTarget, FiHeart, FiShield, FiBriefcase, FiTrendingUp } from 'react-icons/fi';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';
import { Card, CardBody } from '@/components/ui/Card';

const iconMap = {
    FiAward: <FiAward size={24} />,
    FiUsers: <FiUsers size={24} />,
    FiTarget: <FiTarget size={24} />,
    FiHeart: <FiHeart size={24} />,
    FiShield: <FiShield size={24} />,
    FiBriefcase: <FiBriefcase size={24} />,
    FiTrendingUp: <FiTrendingUp size={24} />
};

const About = () => {
    // Fetch dynamic content from API
    const { data: aboutData } = useApi(CONFIG.ENDPOINTS.PUBLIC.ABOUT, { method: 'GET' }, true);

    const fallbackValues = [
        { icon: 'FiAward', title: 'Excellence', description: 'Committed to delivering the highest quality insurance services with absolute transparency.' },
        { icon: 'FiUsers', title: 'Customer First', description: 'Your satisfaction and security are the ultimate metrics of our success.' },
        { icon: 'FiTarget', title: 'Innovation', description: 'Constantly evolving our technology to provide you with seamless, instant experiences.' },
        { icon: 'FiHeart', title: 'Trust', description: 'Building lasting relationships through unbreakable integrity and reliability.' }
    ];

    const values = aboutData?.values || fallbackValues;
    const vision = aboutData?.vision || "To empower individuals and families with accessible, comprehensive insurance solutions that protect their dreams and secure their future. We strive to be the most trusted insurance partner globally through innovation, integrity, and unwavering commitment to customer satisfaction.";
    
    return (
        <div className="bg-white overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 bg-gray-900 text-white overflow-hidden">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-1/2 -right-1/4 w-full h-full bg-primary-600/20 blur-[120px] rounded-full" />
                    <div className="absolute -bottom-1/2 -left-1/4 w-full h-full bg-primary-400/10 blur-[120px] rounded-full" />
                </div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200">TrustCover</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
                            Protecting families and businesses for over a decade with comprehensive, technology-driven insurance solutions.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-24 relative">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <Card className="border-0 shadow-2xl shadow-primary-900/5 bg-gradient-to-br from-white to-primary-50/50 overflow-hidden relative">
                                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                                    <FiShield size={200} />
                                </div>
                                <CardBody className="p-8 md:p-12 relative z-10 text-center">
                                    <span className="inline-block p-3 rounded-2xl bg-primary-100 text-primary-600 mb-6">
                                        <FiTarget size={32} />
                                    </span>
                                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Vision</h2>
                                    <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                                        {vision}
                                    </p>
                                </CardBody>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="py-24 bg-gray-50/50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
                        <p className="text-lg text-gray-600">The unbreakable principles that guide every decision we make and every policy we underwrite.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card hover className="h-full border-transparent bg-white">
                                    <CardBody className="p-8 text-center flex flex-col items-center">
                                        <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 mb-6">
                                            {iconMap[value.icon] || <FiCheckCircle size={28} />}
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{value.description}</p>
                                    </CardBody>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-24 bg-primary-600 text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center border-white/20 divide-x divide-white/20">
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                            <div className="text-4xl font-bold mb-2">25+</div>
                            <div className="text-primary-100">Years Experience</div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                            <div className="text-4xl font-bold mb-2">10M+</div>
                            <div className="text-primary-100">Happy Customers</div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                            <div className="text-4xl font-bold mb-2">5000+</div>
                            <div className="text-primary-100">Network Garages</div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                            <div className="text-4xl font-bold mb-2">24/7</div>
                            <div className="text-primary-100">Support Available</div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
