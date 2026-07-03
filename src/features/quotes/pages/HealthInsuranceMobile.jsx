import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiChevronDown, FiSearch, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

const HealthInsuranceMobile = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [mobile, setMobile] = useState('');
    const [fullName, setFullName] = useState('');
    const [countries, setCountries] = useState([]);
    const [selectedCountry, setSelectedCountry] = useState({ code: '+91', flag: '🇮🇳', name: 'India', cca2: 'IN' });
    const [showCountryDropdown, setShowCountryDropdown] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [errors, setErrors] = useState({});
    const dropdownRef = useRef(null);

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const response = await fetch('https://restcountries.com/v3.1/all?fields=name,idd,flag,cca2');
                const data = await response.json();
                const formattedCountries = data
                    .filter(c => c.idd.root)
                    .map(c => ({
                        name: c.name.common,
                        flag: c.flag,
                        code: c.idd.root + (c.idd.suffixes ? c.idd.suffixes[0] : ''),
                        cca2: c.cca2
                    }))
                    .sort((a, b) => a.name.localeCompare(b.name));
                setCountries(formattedCountries);
            } catch (err) {
                console.error('Error fetching countries:', err);
            }
        };
        fetchCountries();

        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowCountryDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredCountries = countries.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        c.code.includes(searchTerm)
    );

    const handleMobileChange = (e) => {
        const value = e.target.value.replace(/\D/g, '');
        if (value.length <= 15) {
            setMobile(value);
            if (value.length >= 8) {
                setErrors(prev => ({ ...prev, mobile: '' }));
            }
        }
    };

    const handleNameChange = (e) => {
        setFullName(e.target.value);
        if (e.target.value.trim().length > 2) {
            setErrors(prev => ({ ...prev, name: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (mobile.length < 8) newErrors.mobile = 'Please enter a valid mobile number';
        if (fullName.trim().length < 3) newErrors.name = 'Please enter your full name';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleContinue = (e) => {
        e.preventDefault();
        if (validate()) {
            navigate('/health-insurance-ped', { 
                state: { 
                    ...location.state, 
                    mobile: `${selectedCountry.code}${mobile}`, 
                    fullName 
                } 
            });
        }
    };

    const handleCountrySelect = (country) => {
        setSelectedCountry(country);
        setShowCountryDropdown(false);
        setSearchTerm('');
    };

    return (
        <div className="bg-gray-50/50 min-h-[calc(100vh-80px)] py-12 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-xl">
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
                                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Save your progress</h1>
                                <p className="text-gray-500">Get back to your quotes directly next time you visit us.</p>
                            </div>

                            <form onSubmit={handleContinue} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Your Full Name</label>
                                    <input 
                                        type="text" 
                                        placeholder="e.g. John Doe" 
                                        value={fullName}
                                        onChange={handleNameChange}
                                        className={`w-full h-14 px-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-semibold bg-gray-50 ${errors.name ? 'border-red-300 focus:ring-red-500' : 'border-gray-200'}`}
                                    />
                                    {errors.name && <p className="mt-2 text-sm text-red-500 font-medium">{errors.name}</p>}
                                </div>

                                <div className="relative" ref={dropdownRef}>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number</label>
                                    <div className={`flex items-center rounded-xl border bg-gray-50 focus-within:ring-2 focus-within:ring-primary-500 transition-all ${errors.mobile ? 'border-red-300 focus-within:ring-red-500' : 'border-gray-200'}`}>
                                        <button 
                                            type="button"
                                            className="flex items-center gap-2 h-14 pl-4 pr-3 border-r border-gray-200 hover:bg-gray-100 transition-colors rounded-l-xl text-sm font-semibold text-gray-700"
                                            onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                                        >
                                            <span className="text-lg">{selectedCountry.flag}</span>
                                            <span>{selectedCountry.code}</span>
                                            <FiChevronDown className="text-gray-400" />
                                        </button>
                                        <input 
                                            type="tel" 
                                            placeholder="Mobile Number" 
                                            value={mobile}
                                            onChange={handleMobileChange}
                                            maxLength={15}
                                            className="w-full h-14 px-4 bg-transparent outline-none font-semibold text-gray-900"
                                        />
                                    </div>
                                    {errors.mobile && <p className="mt-2 text-sm text-red-500 font-medium">{errors.mobile}</p>}

                                    <AnimatePresence>
                                        {showCountryDropdown && (
                                            <motion.div 
                                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                                                className="absolute left-0 right-0 top-[85px] mt-2 bg-white rounded-xl shadow-xl border border-gray-100 max-h-80 flex flex-col z-50 overflow-hidden"
                                            >
                                                <div className="p-3 border-b border-gray-100 flex items-center gap-2 bg-gray-50">
                                                    <FiSearch className="text-gray-400" />
                                                    <input 
                                                        type="text" 
                                                        placeholder="Search country..." 
                                                        value={searchTerm}
                                                        onChange={(e) => setSearchTerm(e.target.value)}
                                                        className="bg-transparent outline-none w-full text-sm font-medium"
                                                    />
                                                </div>
                                                <ul className="overflow-y-auto py-2">
                                                    {filteredCountries.map((c, index) => (
                                                        <li 
                                                            key={`${c.cca2}-${index}`}
                                                            onClick={() => handleCountrySelect(c)}
                                                            className={`px-4 py-2 hover:bg-gray-50 cursor-pointer flex items-center justify-between transition-colors ${selectedCountry.cca2 === c.cca2 ? 'bg-primary-50' : ''}`}
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-xl">{c.flag}</span>
                                                                <span className="text-sm font-medium text-gray-700">{c.name}</span>
                                                            </div>
                                                            <span className="text-sm font-semibold text-gray-400">{c.code}</span>
                                                        </li>
                                                    ))}
                                                    {filteredCountries.length === 0 && (
                                                        <li className="px-4 py-3 text-sm text-gray-500 text-center">No countries found</li>
                                                    )}
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                <Button type="submit" size="lg" fullWidth className="h-14 mt-4">
                                    Continue <FiArrowRight className="ml-2" />
                                </Button>
                            </form>
                        </CardBody>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default HealthInsuranceMobile;
