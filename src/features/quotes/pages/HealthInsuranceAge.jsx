import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FiChevronDown, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

const HealthInsuranceAge = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { members = [], gender = 'Male' } = location.state || {};
    
    const [memberAges, setMemberAges] = useState({});

    useEffect(() => {
        if (members.length === 0) {
            navigate('/health-insurance');
            return;
        }
        
        const initialAges = {};
        members.forEach(member => {
            const baseId = member.split(' ')[0].toLowerCase();
            const countMatch = member.match(/\((\d+)\)/);
            const count = countMatch ? parseInt(countMatch[1]) : 1;
            
            if (count > 1) {
                for (let i = 1; i <= count; i++) {
                    initialAges[`${baseId}-${i}`] = '';
                }
            } else {
                initialAges[baseId] = '';
            }
        });
        setMemberAges(initialAges);
    }, [members, navigate]);

    const handleAgeChange = (id, age) => {
        setMemberAges(prev => ({ ...prev, [id]: age }));
    };

    const isFormValid = Object.keys(memberAges).length > 0 && Object.values(memberAges).every(age => age !== '');

    const handleContinue = () => {
        if (isFormValid) {
            navigate('/health-insurance-city', { state: { ...location.state, memberAges } });
        }
    };

    const getMemberLabel = (id) => {
        const parts = id.split('-');
        let label = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
        if (parts[0] === 'spouse') {
            label = gender === 'Male' ? 'Wife' : 'Husband';
        }
        return parts.length > 1 ? `${label} ${parts[1]}` : label;
    };

    const ageOptions = Array.from({ length: 83 }, (_, i) => i + 18);

    return (
        <div className="bg-gray-50/50 min-h-[calc(100vh-80px)] py-12 lg:py-24">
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
                                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Select age of members</h1>
                                <p className="text-gray-500">This helps us calculate the most accurate premium for your family.</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                                {Object.keys(memberAges).map((id) => (
                                    <div key={id} className="relative">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">{getMemberLabel(id)}'s age</label>
                                        <div className="relative">
                                            <select 
                                                value={memberAges[id]} 
                                                onChange={(e) => handleAgeChange(id, e.target.value)}
                                                className={`w-full h-14 pl-4 pr-10 rounded-xl border appearance-none focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-semibold bg-gray-50 cursor-pointer ${memberAges[id] ? 'border-primary-200 text-gray-900' : 'border-gray-200 text-gray-500'}`}
                                            >
                                                <option value="" disabled>Select Age</option>
                                                {ageOptions.map(age => (
                                                    <option key={age} value={age}>{age} yr</option>
                                                ))}
                                            </select>
                                            <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Button 
                                size="lg" 
                                fullWidth 
                                disabled={!isFormValid}
                                onClick={handleContinue}
                                className="h-14 text-lg"
                            >
                                Continue <FiArrowRight className="ml-2" />
                            </Button>

                            <p className="mt-6 text-center text-xs text-gray-400">
                                By clicking on "Continue", you agree to our <Link to="/privacy" className="underline hover:text-gray-600">Privacy Policy</Link> and <Link to="/terms" className="underline hover:text-gray-600">Terms of Use</Link>
                            </p>
                        </CardBody>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default HealthInsuranceAge;
