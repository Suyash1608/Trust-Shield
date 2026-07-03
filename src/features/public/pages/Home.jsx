import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiShield, FiHeart, FiTrendingUp, FiUsers, FiAward, FiCheckCircle, FiArrowRight, FiStar, FiZap, FiTruck, FiBriefcase, FiUmbrella } from 'react-icons/fi';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

const iconMap = {
    FiShield: <FiShield size={24} />,
    FiCheckCircle: <FiCheckCircle size={24} />,
    FiTrendingUp: <FiTrendingUp size={24} />,
    FiUsers: <FiUsers size={24} />,
    FiZap: <FiZap size={24} />,
    FiAward: <FiAward size={24} />,
    FiTruck: <FiTruck size={24} />,
    FiHeart: <FiHeart size={24} />,
    FiBriefcase: <FiBriefcase size={24} />,
    FiUmbrella: <FiUmbrella size={24} />
};

const Home = () => {
    // Fetch dynamic content from API
    const { data: homeData, loading } = useApi(CONFIG.ENDPOINTS.PUBLIC.HOME, { method: 'GET' }, true);

    // Fallback Marketing Data if API isn't ready
    const fallbackFeatures = [
        { icon: 'FiShield', title: 'Comprehensive Coverage', description: 'Complete protection for your vehicles with customizable insurance plans.' },
        { icon: 'FiCheckCircle', title: 'Cashless Repairs', description: 'Get your vehicle repaired at 5,000+ network garages without paying upfront.' },
        { icon: 'FiTrendingUp', title: 'No Claim Bonus', description: 'Earn up to 50% discount on premium renewal for claim-free years.' },
        { icon: 'FiUsers', title: '24/7 Assistance', description: 'Emergency towing, fuel delivery, and breakdown support anytime, anywhere.' },
        { icon: 'FiZap', title: 'Fast Claim Settlement', description: 'Lightning-fast claim approvals with digital processing — most claims settled within 24 hours.' },
        { icon: 'FiAward', title: 'Trusted by Millions', description: 'Over 10 million customers trust TrustCover for reliable, transparent, and award-winning insurance.' }
    ];

    const fallbackInsuranceTypes = [
        { title: 'Car Insurance', description: 'Comprehensive protection for your car with zero depreciation', icon: '🚗', link: '/car-insurance', color: 'bg-blue-50 text-blue-600' },
        { title: 'Bike Insurance', description: 'Affordable two-wheeler insurance with instant policy', icon: '🏍️', link: '/bike-insurance', color: 'bg-green-50 text-green-600' },
        { title: 'Commercial Vehicle', description: 'Protect your business vehicles and fleet', icon: '🚛', link: '/commercial-insurance', color: 'bg-purple-50 text-purple-600' },
        { title: 'Health Insurance', description: 'Comprehensive medical coverage for you and your family', icon: '❤️', link: '/health-insurance', color: 'bg-red-50 text-red-600' },
        { title: 'Travel Insurance', description: 'Stress-free domestic and international trips', icon: '✈️', link: '/travel-insurance', color: 'bg-cyan-50 text-cyan-600' },
        { title: 'Life Insurance', description: 'Secure your family\'s financial future', icon: '🛡️', link: '/life-insurance', color: 'bg-indigo-50 text-indigo-600' },
        { title: 'Investment Plans', description: 'Grow your wealth with guaranteed returns', icon: '📈', link: '/investment-plans', color: 'bg-amber-50 text-amber-600' }
    ];

    const fallbackTestimonials = [
        { name: 'Rajesh Kumar', role: 'Business Owner', content: 'TrustCover Insurance made the car insurance claim process so smooth. Got my claim settled within 48 hours!', rating: 5 },
        { name: 'Priya Sharma', role: 'Software Engineer', content: 'Best bike insurance I\'ve ever had. The cashless garage facility is amazing.', rating: 5 },
        { name: 'Amit Patel', role: 'Fleet Owner', content: 'Their commercial vehicle insurance helped protect my entire fleet. Highly recommended!', rating: 5 }
    ];

    const features = homeData?.features || fallbackFeatures;
    const insuranceTypes = homeData?.insuranceTypes || fallbackInsuranceTypes;
    const testimonials = homeData?.testimonials || fallbackTestimonials;

    return (
        <div className="bg-white overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-white -z-10" />
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-primary-100 rounded-full blur-3xl opacity-50 -z-10" />
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                        >
                            <span className="inline-block py-1 px-3 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-6">
                                India's Most Trusted Insurance Platform
                            </span>
                            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6">
                                Protect What Matters <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">Most.</span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed">
                                Premium insurance solutions that are transparent, lightning-fast, and tailored to you. Get instant quotes and comprehensive coverage in minutes.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to="/insurance-plans">
                                    <Button size="lg" className="px-8 shadow-primary-500/25">Explore Plans <FiArrowRight className="ml-2" /></Button>
                                </Link>
                                <Link to="/claim-process">
                                    <Button variant="secondary" size="lg" className="px-8">File a Claim</Button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Insurance Types Section */}
            <section className="py-24 bg-gray-50/50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Tailored Protection For You</h2>
                        <p className="text-lg text-gray-600">Choose from our wide range of premium insurance products designed for every aspect of your life.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {insuranceTypes.map((type, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link to={type.link} className="block group">
                                    <Card hover className="h-full border-transparent hover:border-primary-100 transition-all duration-300">
                                        <CardBody className="p-8">
                                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 transition-transform duration-300 group-hover:scale-110 ${type.color || 'bg-primary-50 text-primary-600'}`}>
                                                {type.icon}
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-900 mb-3">{type.title}</h3>
                                            <p className="text-gray-600 mb-6 line-clamp-2">{type.description}</p>
                                            <div className="flex items-center text-primary-600 font-semibold group-hover:gap-2 transition-all duration-300">
                                                <span>Get Quote</span>
                                                <FiArrowRight className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                            </div>
                                        </CardBody>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why TrustCover?</h2>
                            <p className="text-lg text-gray-600 mb-8">We don't just sell insurance; we promise peace of mind. Our digital-first approach ensures you get the fastest service in the industry without the paperwork.</p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {features.slice(0, 4).map((feature, index) => (
                                    <motion.div 
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex gap-4"
                                    >
                                        <div className="flex-shrink-0 mt-1 w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-600">
                                            {iconMap[feature.icon] || <FiCheckCircle size={20} />}
                                        </div>
                                        <div>
                                            <h4 className="text-base font-semibold text-gray-900 mb-1">{feature.title}</h4>
                                            <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                        
                        <div className="relative lg:h-[600px] rounded-3xl overflow-hidden bg-gradient-to-tr from-primary-600 to-primary-400 p-8 flex items-center justify-center shadow-2xl shadow-primary-500/20">
                            {/* Abstract visualization instead of an image placeholder to look premium */}
                            <div className="absolute inset-0 opacity-20">
                                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                                    <path d="M0,100 C30,80 70,80 100,100 L100,0 L0,0 Z" fill="white" />
                                </svg>
                            </div>
                            <div className="relative z-10 text-center text-white space-y-6">
                                <div className="mx-auto w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30">
                                    <FiShield size={40} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="text-4xl font-bold mb-2">10M+</h3>
                                    <p className="text-primary-100 font-medium">Lives Protected</p>
                                </div>
                                <div className="w-12 h-1 bg-white/30 mx-auto rounded-full" />
                                <div>
                                    <h3 className="text-4xl font-bold mb-2">99.8%</h3>
                                    <p className="text-primary-100 font-medium">Claim Settlement Ratio</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-gray-50/50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Loved by our Customers</h2>
                        <p className="text-lg text-gray-600">Don't just take our word for it. Here is what people have to say about TrustCover.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="h-full bg-white border-transparent">
                                    <CardBody className="p-8">
                                        <div className="flex text-amber-400 mb-6">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <FiStar key={i} size={18} fill="currentColor" />
                                            ))}
                                        </div>
                                        <p className="text-gray-700 text-lg mb-8 italic">"{testimonial.content}"</p>
                                        <div className="flex items-center gap-4 mt-auto">
                                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-500">
                                                {testimonial.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                                                <p className="text-sm text-gray-500">{testimonial.role}</p>
                                            </div>
                                        </div>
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

export default Home;
