import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiCheck, FiArrowRight } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

const HealthInsurancePED = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [selectedPEDs, setSelectedPEDs] = useState([]);

    const pedOptions = [
        { id: 'diabetes', label: 'Diabetes', icon: '💉' },
        { id: 'bp', label: 'Blood Pressure', icon: '🩺' },
        { id: 'heart', label: 'Heart Disease', icon: '❤️' },
        { id: 'asthma', label: 'Asthma', icon: '🫁' },
        { id: 'thyroid', label: 'Thyroid', icon: '🦋' },
        { id: 'surgery', label: 'Any Surgery', icon: '🏥' },
        { id: 'other', label: 'Other disease', icon: '❓' },
        { id: 'none', label: 'None of these', icon: '✅' }
    ];

    const togglePED = (id) => {
        if (id === 'none') {
            setSelectedPEDs(['none']);
            return;
        }

        setSelectedPEDs(prev => {
            const filtered = prev.filter(item => item !== 'none');
            if (filtered.includes(id)) {
                return filtered.filter(item => item !== id);
            } else {
                return [...filtered, id];
            }
        });
    };

    const handleContinue = () => {
        navigate('/health-insurance-home-visit', { state: { ...location.state, ped: selectedPEDs } });
    };

    return (
        <div className="bg-gray-50/50 min-h-[calc(100vh-80px)] py-12 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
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
                                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Medical History</h1>
                                <p className="text-gray-500">Do any of the members have any existing illnesses?</p>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10">
                                {pedOptions.map((option) => {
                                    const isSelected = selectedPEDs.includes(option.id);
                                    return (
                                        <div 
                                            key={option.id}
                                            onClick={() => togglePED(option.id)}
                                            className={`relative p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-2 text-center h-32 ${
                                                isSelected ? 'border-primary-500 bg-primary-50/50 shadow-sm' : 'border-gray-100 hover:border-primary-200 hover:bg-gray-50'
                                            }`}
                                        >
                                            <div className="absolute top-2 right-2 w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-colors">
                                                {isSelected ? <div className="w-full h-full bg-primary-500 text-white rounded-full flex items-center justify-center border-none"><FiCheck size={12}/></div> : <span className="text-gray-200"></span>}
                                            </div>
                                            <span className="text-3xl">{option.icon}</span>
                                            <span className={`font-semibold text-sm ${isSelected ? 'text-primary-900' : 'text-gray-700'}`}>{option.label}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            <Button 
                                size="lg" 
                                fullWidth 
                                disabled={selectedPEDs.length === 0}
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

export default HealthInsurancePED;
