import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiArrowRight, FiShield, FiHeart, FiUsers, FiAward, FiStar, FiZap, FiChevronDown, FiPlus, FiMinus } from 'react-icons/fi';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

const iconMap = {
    FiZap: <FiZap size={24} />,
    FiShield: <FiShield size={24} />,
    FiHeart: <FiHeart size={24} />,
    FiAward: <FiAward size={24} />
};

const HealthInsurance = () => {
    const [selectedMembers, setSelectedMembers] = useState(['self']);
    const [memberCounts, setMemberCounts] = useState({ son: 1, daughter: 1 });
    const [gender, setGender] = useState('Male');
    const [showMore, setShowMore] = useState(false);
    const navigate = useNavigate();

    const { data: pageData } = useApi(CONFIG.ENDPOINTS.PUBLIC?.HEALTH || '/public/health', { method: 'GET' }, true);

    const familyMembers = [
        { id: 'self', label: 'Self', icon: '👤' },
        { id: 'spouse', label: gender === 'Male' ? 'Wife' : 'Husband', icon: '💍' },
        { id: 'son', label: 'Son', icon: '👦', hasCount: true },
        { id: 'daughter', label: 'Daughter', icon: '👧', hasCount: true },
        { id: 'father', label: 'Father', icon: '👨' },
        { id: 'mother', label: 'Mother', icon: '👩' }
    ];

    const additionalMembers = [
        { id: 'grandfather', label: 'Grandfather', icon: '👴' },
        { id: 'grandmother', label: 'Grandmother', icon: '👵' },
        { id: 'father-in-law', label: 'Father-in-law', icon: '👴' },
        { id: 'mother-in-law', label: 'Mother-in-law', icon: '👵' },
        { id: 'brother', label: 'Brother', icon: '🧔', isNew: true },
        { id: 'sister', label: 'Sister', icon: '👩', isNew: true },
        { id: 'uncle', label: 'Uncle', icon: '👨', isNew: true },
        { id: 'aunt', label: 'Aunt', icon: '👩', isNew: true },
        { id: 'live-in-partner-male', label: 'Live-in Partner (Male)', icon: '👤', isNew: true },
        { id: 'live-in-partner-female', label: 'Live-in Partner (Female)', icon: '👤', isNew: true }
    ];

    const toggleMember = (memberId) => {
        if (memberId === 'son' && selectedMembers.includes('daughter') && memberCounts.daughter === 4) return;
        if (memberId === 'daughter' && selectedMembers.includes('son') && memberCounts.son === 4) return;
        if (selectedMembers.includes('spouse') && (memberId === 'live-in-partner-male' || memberId === 'live-in-partner-female')) return;

        if (selectedMembers.includes(memberId)) {
            setSelectedMembers(selectedMembers.filter(id => id !== memberId));
        } else {
            if (memberId === 'spouse') {
                setSelectedMembers(prev => [...prev.filter(id => id !== 'live-in-partner-male' && id !== 'live-in-partner-female'), 'spouse']);
            } else {
                setSelectedMembers([...selectedMembers, memberId]);
            }
        }
    };

    const updateCount = (memberId, delta, e) => {
        e.stopPropagation();
        setMemberCounts(prev => {
            const newCount = Math.max(1, Math.min(4, (prev[memberId] || 1) + delta));
            if (newCount === 4) {
                const otherChild = memberId === 'son' ? 'daughter' : 'son';
                if (selectedMembers.includes(otherChild)) {
                    setSelectedMembers(prevSelected => prevSelected.filter(id => id !== otherChild));
                }
            }
            return { ...prev, [memberId]: newCount };
        });
    };

    const handleContinue = (e) => {
        e.preventDefault();
        if (selectedMembers.length > 0) {
            const finalMembers = selectedMembers.map(id => {
                if (id === 'son' || id === 'daughter') return `${id} (${memberCounts[id]})`;
                return id;
            });
            navigate('/health-insurance-age', { state: { insuranceType: 'Health', members: finalMembers, gender } });
        }
    };

    const fallbackBenefits = [
        { icon: 'FiZap', title: 'Cashless Treatment', description: 'Get treatment at 10,000+ network hospitals without paying cash.' },
        { icon: 'FiShield', title: 'Tax Savings', description: 'Save up to ₹75,000 in taxes under Section 80D.' },
        { icon: 'FiHeart', title: 'Free Health Checkups', description: 'Complimentary annual health checkups for all insured members.' },
        { icon: 'FiAward', title: 'No Claim Bonus', description: 'Get up to 50% increase in sum insured for every claim-free year.' }
    ];

    const fallbackTestimonials = [
        { name: 'Sunil Verma', location: 'Mumbai', rating: 5, content: 'TrustCover helped me find the perfect health plan for my parents. The claim process was entirely digital and smooth.' },
        { name: 'Meera Reddy', location: 'Bangalore', rating: 5, content: 'I saved 25% on my family floater policy. The comparison tool is very transparent and helpful.' }
    ];

    const benefits = pageData?.benefits || fallbackBenefits;
    const testimonials = pageData?.testimonials || fallbackTestimonials;

    return (
        <div className="bg-gray-50/50 min-h-screen">
            {/* Interactive Hero Selection Section */}
            <section className="pt-24 pb-16 lg:pt-32 lg:pb-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    <Card className="shadow-2xl shadow-primary-900/10 border-0 bg-white">
                        <CardBody className="p-8 lg:p-12 text-center">
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
                                    <span className="text-primary-600">Get 0% GST</span> now with upto 25% extra discount<sup className="text-sm font-normal text-gray-400">**</sup>
                                </h1>
                                <p className="text-gray-500 mb-8">Select members you want to insure to get a personalized quote.</p>

                                {/* Gender Toggle */}
                                <div className="inline-flex bg-gray-100 rounded-xl p-1 mb-10">
                                    <button 
                                        onClick={() => setGender('Male')}
                                        className={`px-8 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${gender === 'Male' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        Male
                                    </button>
                                    <button 
                                        onClick={() => setGender('Female')}
                                        className={`px-8 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${gender === 'Female' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        Female
                                    </button>
                                </div>

                                {/* Main Members Grid */}
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6 text-left">
                                    {familyMembers.map((member) => {
                                        const isDisabled = (member.id === 'son' && selectedMembers.includes('daughter') && memberCounts.daughter === 4) || 
                                                         (member.id === 'daughter' && selectedMembers.includes('son') && memberCounts.son === 4);
                                        const isSelected = selectedMembers.includes(member.id);

                                        return (
                                            <div 
                                                key={member.id}
                                                onClick={() => !isDisabled && toggleMember(member.id)}
                                                className={`relative p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer flex flex-col items-center gap-2 ${
                                                    isDisabled ? 'opacity-50 cursor-not-allowed border-gray-100 bg-gray-50' : 
                                                    isSelected ? 'border-primary-500 bg-primary-50/50 shadow-sm' : 'border-gray-100 hover:border-primary-200 hover:bg-gray-50'
                                                }`}
                                            >
                                                <div className="absolute top-3 right-3 w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-colors duration-200">
                                                    {isSelected ? <div className="w-full h-full bg-primary-500 text-white rounded-full flex items-center justify-center border-none">✓</div> : <span className="text-gray-300">+</span>}
                                                </div>
                                                <span className="text-4xl">{member.icon}</span>
                                                <span className={`font-semibold text-sm ${isSelected ? 'text-primary-900' : 'text-gray-700'}`}>{member.label}</span>

                                                {member.hasCount && isSelected && (
                                                    <div className="flex items-center gap-3 mt-2 bg-white rounded-full border border-primary-200 px-2 py-1 shadow-sm" onClick={(e) => e.stopPropagation()}>
                                                        <button 
                                                            className={`p-1 rounded-full ${memberCounts[member.id] <= 1 ? 'text-gray-300' : 'text-primary-600 hover:bg-primary-50'}`}
                                                            onClick={(e) => updateCount(member.id, -1, e)}
                                                            disabled={memberCounts[member.id] <= 1}
                                                        ><FiMinus size={14}/></button>
                                                        <span className="text-sm font-bold text-gray-900 w-2 text-center">{memberCounts[member.id]}</span>
                                                        <button 
                                                            className={`p-1 rounded-full ${memberCounts[member.id] >= 4 ? 'text-gray-300' : 'text-primary-600 hover:bg-primary-50'}`}
                                                            onClick={(e) => updateCount(member.id, 1, e)}
                                                            disabled={memberCounts[member.id] >= 4}
                                                        ><FiPlus size={14}/></button>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Additional Members */}
                                <AnimatePresence>
                                    {showMore && (
                                        <motion.div 
                                            initial={{ opacity: 0, height: 0 }} 
                                            animate={{ opacity: 1, height: 'auto' }} 
                                            exit={{ opacity: 0, height: 0 }}
                                            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6 overflow-hidden text-left"
                                        >
                                            {additionalMembers.map((member) => {
                                                const isPartnerDisabled = selectedMembers.includes('spouse') && (member.id === 'live-in-partner-male' || member.id === 'live-in-partner-female');
                                                const isSelected = selectedMembers.includes(member.id);

                                                return (
                                                    <div 
                                                        key={member.id}
                                                        onClick={() => !isPartnerDisabled && toggleMember(member.id)}
                                                        className={`relative p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-2 text-center ${
                                                            isPartnerDisabled ? 'opacity-50 cursor-not-allowed border-gray-100 bg-gray-50' : 
                                                            isSelected ? 'border-primary-500 bg-primary-50/50 shadow-sm' : 'border-gray-100 hover:border-primary-200 hover:bg-gray-50'
                                                        }`}
                                                    >
                                                        {member.isNew && <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm shadow-amber-500/20">NEW</span>}
                                                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs font-bold">
                                                            {isSelected ? <div className="w-full h-full bg-primary-500 text-white rounded-full flex items-center justify-center border-none">✓</div> : <span className="text-gray-300">+</span>}
                                                        </div>
                                                        <span className="text-3xl">{member.icon}</span>
                                                        <span className={`font-semibold text-xs leading-tight ${isSelected ? 'text-primary-900' : 'text-gray-700'}`}>{member.label}</span>
                                                    </div>
                                                );
                                            })}
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <button 
                                    onClick={() => setShowMore(!showMore)}
                                    className="flex items-center justify-center gap-2 mx-auto text-sm font-semibold text-primary-600 hover:text-primary-700 mb-10 transition-colors"
                                >
                                    {showMore ? 'Show Less Members' : 'Show More Members'} 
                                    <FiChevronDown className={`transition-transform duration-300 ${showMore ? 'rotate-180' : ''}`} />
                                </button>

                                <Button 
                                    size="lg" 
                                    fullWidth 
                                    className="max-w-md mx-auto"
                                    disabled={selectedMembers.length === 0}
                                    onClick={handleContinue}
                                >
                                    Continue to Details <FiArrowRight className="ml-2" />
                                </Button>

                                <p className="mt-6 text-xs text-gray-400">
                                    By clicking "Continue", you agree to our <Link to="/privacy" className="underline hover:text-gray-600">Privacy Policy</Link> and <Link to="/terms" className="underline hover:text-gray-600">Terms of Use</Link>.
                                </p>
                            </motion.div>
                        </CardBody>
                    </Card>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-24 bg-white border-t border-gray-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Why TrustCover Health Insurance?</h2>
                        <p className="text-lg text-gray-600">We go beyond just medical bills to provide complete peace of mind.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, index) => (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card hover className="h-full bg-gray-50/50 border-transparent">
                                    <CardBody className="p-8 text-center flex flex-col items-center">
                                        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mb-6">
                                            {iconMap[benefit.icon] || <FiCheckCircle size={28} />}
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                                        <p className="text-gray-600">{benefit.description}</p>
                                    </CardBody>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-gray-900 text-white overflow-hidden relative">
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-[100px]" />
                </div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold mb-4">Trusted by 50,000+ Customers</h2>
                        <div className="flex items-center justify-center gap-2 text-amber-400 text-lg font-bold bg-white/10 w-fit mx-auto px-4 py-2 rounded-full border border-white/20">
                            <FiStar fill="currentColor" /> 4.8/5 Rating
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="h-full bg-white/10 backdrop-blur-md border-white/20 text-white">
                                    <CardBody className="p-8">
                                        <div className="flex text-amber-400 mb-6">
                                            {[...Array(t.rating)].map((_, idx) => (
                                                <FiStar key={idx} fill="currentColor" size={18} />
                                            ))}
                                        </div>
                                        <p className="text-gray-300 text-lg mb-8 italic leading-relaxed">"{t.content}"</p>
                                        <div className="flex items-center gap-4 mt-auto border-t border-white/10 pt-6">
                                            <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center font-bold text-white shadow-inner">
                                                {t.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-white">{t.name}</h4>
                                                <p className="text-sm text-gray-400">{t.location}</p>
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

export default HealthInsurance;
