import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiMapPin, FiLoader, FiArrowRight } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

const HealthInsuranceCity = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [cityName, setCityName] = useState('');
    const [allCities, setAllCities] = useState([]);
    const [filteredCities, setFilteredCities] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [error, setError] = useState('');
    const dropdownRef = useRef(null);

    const popularCities = [
        { name: 'Mumbai', icon: '🏙️' },
        { name: 'Delhi', icon: '🏛️' },
        { name: 'Bangalore', icon: '🌳' },
        { name: 'Hyderabad', icon: '🕌' },
        { name: 'Chennai', icon: '🏖️' },
        { name: 'Kolkata', icon: '🌉' },
        { name: 'Pune', icon: '🎓' },
        { name: 'Ahmedabad', icon: '🧵' },
        { name: 'Jaipur', icon: '🏰' },
        { name: 'Lucknow', icon: '🏛️' }
    ];

    useEffect(() => {
        const fetchCities = async () => {
            setIsLoading(true);
            try {
                const response = await fetch('https://countriesnow.space/api/v0.1/countries/cities', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ country: 'India' })
                });
                const data = await response.json();
                if (!data.error) {
                    setAllCities(data.data);
                }
            } catch (err) {
                console.error('Error fetching cities:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCities();

        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleCityNameChange = (e) => {
        const value = e.target.value;
        setCityName(value);
        setError('');

        if (value.trim().length > 0) {
            const filtered = allCities.filter(city => 
                city.toLowerCase().startsWith(value.toLowerCase())
            ).slice(0, 10);
            setFilteredCities(filtered);
            setShowDropdown(true);
        } else {
            setFilteredCities([]);
            setShowDropdown(false);
        }
    };

    const handleCitySelect = (name) => {
        setCityName(name);
        setShowDropdown(false);
        // Navigate to the next step
        navigate('/health-insurance-mobile', { state: { ...location.state, city: name } });
    };

    const handleContinue = () => {
        if (cityName.trim().length >= 3) {
            handleCitySelect(cityName.trim());
        } else {
            setError('Please enter a valid city name (at least 3 characters)');
        }
    };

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
                                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Where do you live?</h1>
                                <p className="text-gray-500">Prices change depending on your city's medical costs.</p>
                            </div>

                            <div className="relative mb-8" ref={dropdownRef}>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <div className="relative flex-grow">
                                        <input 
                                            type="text" 
                                            placeholder="Enter your City Name" 
                                            value={cityName}
                                            onChange={handleCityNameChange}
                                            onFocus={() => cityName.trim() && setShowDropdown(true)}
                                            className={`w-full h-14 pl-4 pr-10 rounded-xl border appearance-none focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-semibold bg-gray-50 ${error ? 'border-red-300 focus:ring-red-500' : 'border-gray-200'}`}
                                        />
                                        {isLoading && <FiLoader className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-500 animate-spin" size={20} />}
                                    </div>
                                    <Button 
                                        size="lg" 
                                        onClick={handleContinue}
                                        className="h-14 sm:w-auto w-full px-8"
                                    >
                                        Continue <FiArrowRight className="ml-2" />
                                    </Button>
                                </div>
                                {error && <p className="mt-2 text-sm text-red-500 font-medium">{error}</p>}

                                <AnimatePresence>
                                    {showDropdown && filteredCities.length > 0 && (
                                        <motion.ul 
                                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                                            className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 max-h-60 overflow-y-auto z-50 py-2"
                                        >
                                            {filteredCities.map((city, index) => (
                                                <li 
                                                    key={index} 
                                                    onClick={() => handleCitySelect(city)}
                                                    className="px-5 py-3 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium flex items-center transition-colors"
                                                >
                                                    <FiMapPin className="mr-3 text-primary-500" size={16} />
                                                    {city}
                                                </li>
                                            ))}
                                        </motion.ul>
                                    )}
                                </AnimatePresence>
                            </div>

                            <div className="mt-10">
                                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Popular Cities</h3>
                                <div className="flex flex-wrap gap-3">
                                    {popularCities.map((city) => (
                                        <button 
                                            key={city.name} 
                                            onClick={() => handleCitySelect(city.name)}
                                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-100 bg-gray-50 hover:bg-primary-50 hover:border-primary-200 transition-all group"
                                        >
                                            <span className="text-xl group-hover:scale-110 transition-transform">{city.icon}</span>
                                            <span className="text-sm font-semibold text-gray-700 group-hover:text-primary-700">{city.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <p className="mt-10 text-center text-xs text-gray-400">
                                By clicking on "Continue", you agree to our <Link to="/privacy" className="underline hover:text-gray-600">Privacy Policy</Link> and <Link to="/terms" className="underline hover:text-gray-600">Terms of Use</Link>
                            </p>
                        </CardBody>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default HealthInsuranceCity;
