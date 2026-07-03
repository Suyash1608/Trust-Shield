import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiSearch, FiArrowRight, FiCheck } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';

const CarQuestions = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        make: '',
        city: '',
        variant: '',
        year: new Date().getFullYear().toString(),
        countryCode: '+91',
        fullName: '',
        mobile: '',
        whatsappUpdates: true
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);
    const [showCountryDropdown, setShowCountryDropdown] = useState(false);
    const [countrySearchTerm, setCountrySearchTerm] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [allCities, setAllCities] = useState([]);
    const [isLoadingCities, setIsLoadingCities] = useState(false);
    const [allMakes, setAllMakes] = useState([]);
    const [isLoadingMakes, setIsLoadingMakes] = useState(false);
    const [showAllMakes, setShowAllMakes] = useState(false);

    const dropdownRef = useRef(null);
    const countryDropdownRef = useRef(null);
    const makeDropdownRef = useRef(null);

    const popularCities = ['Mumbai', 'Pune', 'New Delhi', 'Bengaluru', 'Chennai', 'Hyderabad', 'Ahmedabad', 'Kolkata', 'Noida', 'Gurugram', 'Jaipur', 'Lucknow'];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setShowDropdown(false);
            if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target)) setShowCountryDropdown(false);
            if (makeDropdownRef.current && !makeDropdownRef.current.contains(event.target)) setShowAllMakes(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const fetchAllMakes = async () => {
        if (allMakes.length > 0) {
            setShowAllMakes(true);
            return;
        }
        setIsLoadingMakes(true);
        setShowAllMakes(true);
        try {
            const response = await fetch('https://parallelum.com.br/fipe/api/v1/carros/marcas');
            const data = await response.json();
            if (data && Array.isArray(data)) {
                setAllMakes(data.map(brand => brand.nome).sort((a, b) => a.localeCompare(b)));
            } else {
                setAllMakes(['Audi', 'BMW', 'Chevrolet', 'Ford', 'Honda', 'Hyundai', 'Kia', 'Mahindra', 'Maruti', 'Mercedes-Benz', 'Nissan', 'Renault', 'Tata', 'Toyota', 'Volkswagen']);
            }
        } catch (error) {
            setAllMakes(['Audi', 'BMW', 'Chevrolet', 'Ford', 'Honda', 'Hyundai', 'Kia', 'Mahindra', 'Maruti', 'Mercedes-Benz', 'Nissan', 'Renault', 'Tata', 'Toyota', 'Volkswagen']);
        } finally {
            setIsLoadingMakes(false);
        }
    };

    useEffect(() => {
        const fetchCities = async () => {
            setIsLoadingCities(true);
            try {
                const response = await fetch('https://countriesnow.space/api/v0.1/countries/cities', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ country: 'India' }),
                });
                const data = await response.json();
                if (data && !data.error) setAllCities(data.data);
                else setAllCities(popularCities);
            } catch (error) {
                setAllCities(popularCities);
            } finally {
                setIsLoadingCities(false);
            }
        };
        fetchCities();
    }, []);

    const makes = ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Honda', 'Toyota', 'Kia', 'Ford', 'Renault', 'Volkswagen'];

    const models = {
        'Maruti': ['Swift', 'Baleno', 'WagonR', 'Alto', 'Brezza', 'Dzire'],
        'Hyundai': ['i20', 'Creta', 'Venue', 'Grand i10', 'Verna'],
        'Tata': ['Nexon', 'Tiago', 'Harrier', 'Safari', 'Altroz'],
        'Mahindra': ['Thar', 'XUV700', 'Scorpio', 'Bolero', 'XUV300'],
        'default': ['Model A', 'Model B', 'Model C']
    };

    const fuels = ['Petrol', 'Diesel', 'CNG', 'Electric'];

    const variantsMap = {
        'Swift': ['LXI', 'VXI', 'ZXI', 'ZXI+'],
        'Baleno': ['Sigma', 'Delta', 'Zeta', 'Alpha'],
        'WagonR': ['LXI', 'VXI', 'ZXI'],
        'i20': ['Magna', 'Sportz', 'Asta', 'Asta (O)'],
        'Creta': ['E', 'EX', 'S', 'S+', 'SX', 'SX (O)'],
        'Nexon': ['Smart', 'Pure', 'Creative', 'Fearless'],
        'Thar': ['AX Optional', 'LX Earth Edition', 'LX'],
        'default': ['Standard', 'Luxury', 'Premium', 'Base']
    };

    const countriesList = [
        { name: 'India', code: '+91' }, { name: 'United States', code: '+1' },
        { name: 'United Kingdom', code: '+44' }, { name: 'Australia', code: '+61' },
        { name: 'Canada', code: '+1' }, { name: 'United Arab Emirates', code: '+971' }
    ];

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
            setSearchTerm('');
            setShowDropdown(false);
        } else {
            navigate('/car-insurance');
        }
    };

    const handleSelect = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setSearchTerm('');
        setShowDropdown(false);
        setStep(step < 6 ? step + 1 : 7);
    };

    const submitFinalForm = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => navigate('/quotes', { state: { carDetails: formData } }), 1500);
    };

    const currentModels = models[formData.make] || models['default'];

    const renderStepContent = () => {
        switch (step) {
            case 1:
                const filteredAllCities = allCities.filter(c => c.toLowerCase().includes(searchTerm.toLowerCase())).slice(0, 50);
                return (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Select City & RTO</h2>
                            <p className="text-gray-500">Where is your car registered?</p>
                        </div>
                        <div className="relative mb-8 max-w-lg mx-auto" ref={dropdownRef}>
                            <div className="relative">
                                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text" placeholder="Search city or RTO..." value={searchTerm}
                                    onChange={(e) => { setSearchTerm(e.target.value); setShowDropdown(true); }}
                                    onFocus={() => setShowDropdown(true)}
                                    className="w-full h-14 pl-12 pr-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                />
                            </div>
                            <AnimatePresence>
                                {showDropdown && (
                                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute z-10 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 max-h-60 overflow-y-auto">
                                        {isLoadingCities ? <div className="p-4 text-center text-gray-500">Loading cities...</div> : filteredAllCities.length > 0 ? (
                                            <ul>{filteredAllCities.map(city => <li key={city} onClick={() => handleSelect('city', city)} className="p-4 hover:bg-blue-50 cursor-pointer text-gray-700 border-b border-gray-50 last:border-0">{city}</li>)}</ul>
                                        ) : <div className="p-4 text-center text-gray-500">No cities found</div>}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        {!showDropdown && (
                            <div className="max-w-2xl mx-auto">
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 text-center">Popular Cities</h3>
                                <div className="flex flex-wrap justify-center gap-3">
                                    {popularCities.map(city => (
                                        <button key={city} onClick={() => handleSelect('city', city)} className="px-5 py-3 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 text-gray-700 font-medium transition-all">
                                            {city}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.div>
                );
            case 2:
                const filteredMakes = makes.filter(m => m.toLowerCase().includes(searchTerm.toLowerCase()));
                const filteredAllMakes = allMakes.filter(m => m.toLowerCase().includes(searchTerm.toLowerCase())).slice(0, 50);
                return (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Select your car brand</h2>
                        </div>
                        <div className="relative mb-8 max-w-lg mx-auto" ref={makeDropdownRef}>
                            <div className="relative">
                                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text" placeholder="Search car brand..." value={searchTerm}
                                    onChange={(e) => { setSearchTerm(e.target.value); if (allMakes.length > 0) setShowAllMakes(true); }}
                                    onFocus={() => { if (allMakes.length > 0) setShowAllMakes(true); }}
                                    className="w-full h-14 pl-12 pr-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                />
                            </div>
                            <AnimatePresence>
                                {showAllMakes && (
                                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute z-10 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 max-h-60 overflow-y-auto">
                                        {isLoadingMakes ? <div className="p-4 text-center text-gray-500">Loading brands...</div> : filteredAllMakes.length > 0 ? (
                                            <ul>{filteredAllMakes.map(make => <li key={make} onClick={() => handleSelect('make', make)} className="p-4 hover:bg-blue-50 cursor-pointer text-gray-700 border-b border-gray-50 last:border-0">{make}</li>)}</ul>
                                        ) : <div className="p-4 text-center text-gray-500">No brands found</div>}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        {!showAllMakes && (
                            <div className="max-w-2xl mx-auto">
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                    {filteredMakes.map(make => (
                                        <button key={make} onClick={() => handleSelect('make', make)} className="p-4 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 text-gray-700 font-semibold transition-all">
                                            {make}
                                        </button>
                                    ))}
                                    <button onClick={fetchAllMakes} className="p-4 rounded-xl border border-dashed border-gray-300 hover:border-blue-500 text-blue-600 font-semibold transition-all col-span-2 sm:col-span-3 md:col-span-4 mt-2">
                                        View All Brands
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                );
            case 3:
                const filteredModels = currentModels.filter(m => m.toLowerCase().includes(searchTerm.toLowerCase()));
                return (
                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Select {formData.make} model</h2>
                        </div>
                        <div className="relative mb-8 max-w-lg mx-auto">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text" placeholder={`Search ${formData.make} model...`} value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full h-14 pl-12 pr-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            />
                        </div>
                        <div className="max-w-2xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {filteredModels.map(model => (
                                <button key={model} onClick={() => handleSelect('model', model)} className="p-4 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 text-gray-700 font-semibold transition-all">
                                    {model}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                );
            case 4:
                return (
                    <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Select fuel type</h2>
                        </div>
                        <div className="max-w-2xl mx-auto flex flex-wrap justify-center gap-4">
                            {fuels.map(fuel => (
                                <button key={fuel} onClick={() => handleSelect('fuel', fuel)} className="px-8 py-4 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 text-gray-700 font-semibold transition-all w-full sm:w-auto min-w-[150px]">
                                    {fuel}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                );
            case 5:
                const currentVariants = variantsMap[formData.model] || variantsMap['default'];
                const filteredVariants = currentVariants.filter(v => v.toLowerCase().includes(searchTerm.toLowerCase()));
                return (
                    <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Select {formData.model} variant</h2>
                        </div>
                        <div className="relative mb-8 max-w-lg mx-auto">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text" placeholder={`Search ${formData.model} variant...`} value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full h-14 pl-12 pr-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            />
                        </div>
                        <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {filteredVariants.map(variant => (
                                <button key={variant} onClick={() => handleSelect('variant', variant)} className="p-4 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 text-gray-700 font-semibold transition-all">
                                    {variant}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                );
            case 6:
                const selectedCountryName = countriesList.find(c => c.code === formData.countryCode)?.name || 'INDIA';
                const filteredCountries = countriesList.filter(c => c.name.toLowerCase().includes(countrySearchTerm.toLowerCase()) || c.code.includes(countrySearchTerm));
                return (
                    <motion.div key="step6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-md mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Almost done!</h2>
                            <p className="text-gray-500">Just one last step to view your prices.</p>
                        </div>
                        <form onSubmit={submitFinalForm} className="space-y-6">
                            <div>
                                <input
                                    type="text" placeholder="Full name" value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required
                                    className="w-full h-14 px-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                />
                            </div>
                            <div className="relative" ref={countryDropdownRef}>
                                <div className="flex rounded-xl border border-gray-200 bg-gray-50 focus-within:ring-2 focus-within:ring-blue-500 transition-all overflow-hidden">
                                    <button type="button" onClick={() => setShowCountryDropdown(!showCountryDropdown)} className="flex items-center gap-1 h-14 pl-4 pr-3 border-r border-gray-200 hover:bg-gray-100 transition-colors font-medium text-gray-700 shrink-0">
                                        <span className="w-16 truncate text-xs font-bold text-gray-400 text-left">{selectedCountryName.toUpperCase()}</span>
                                        <span>{formData.countryCode}</span>
                                        <span className="text-xs ml-1">▼</span>
                                    </button>
                                    <input
                                        type="tel" placeholder="Mobile number" value={formData.mobile}
                                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                                        pattern="[0-9]*" minLength="7" maxLength="15" required
                                        className="w-full h-14 px-4 bg-transparent outline-none font-medium text-gray-900"
                                    />
                                </div>
                                <AnimatePresence>
                                    {showCountryDropdown && (
                                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute z-20 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 max-h-60 overflow-y-auto">
                                            <div className="sticky top-0 p-3 bg-white border-b border-gray-100">
                                                <input type="text" placeholder="Search..." value={countrySearchTerm} onChange={(e) => setCountrySearchTerm(e.target.value)} className="w-full p-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-500" autoFocus />
                                            </div>
                                            <ul>
                                                {filteredCountries.length > 0 ? filteredCountries.map(country => (
                                                    <li key={country.name} onClick={() => { setFormData({ ...formData, countryCode: country.code }); setShowCountryDropdown(false); setCountrySearchTerm(''); }} className="p-3 hover:bg-blue-50 cursor-pointer flex justify-between items-center text-sm">
                                                        <span className="font-medium text-gray-700">{country.name}</span>
                                                        <span className="text-gray-400 font-semibold">{country.code}</span>
                                                    </li>
                                                )) : <li className="p-4 text-center text-gray-500 text-sm">No countries found</li>}
                                            </ul>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                            <Button type="submit" size="lg" fullWidth disabled={isSubmitting} className="h-14 mt-4 bg-blue-600 hover:bg-blue-700">
                                {isSubmitting ? 'Processing...' : <>View Prices <FiArrowRight className="ml-2" /></>}
                            </Button>
                            <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-100 mt-4">
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">💬</span>
                                    <span className="text-sm font-semibold text-green-800">Get Updates on WhatsApp</span>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" checked={formData.whatsappUpdates} onChange={(e) => setFormData({ ...formData, whatsappUpdates: e.target.checked })} />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                </label>
                            </div>
                            <p className="text-center text-xs text-gray-400 mt-4">
                                By clicking on "View Prices", you agree to our <a href="/privacy" className="underline hover:text-gray-600">Privacy Policy</a> & <a href="/terms" className="underline hover:text-gray-600">Terms of Use</a>
                            </p>
                        </form>
                    </motion.div>
                );
            default: return null;
        }
    };

    return (
        <div className="bg-gray-50/50 min-h-screen">
            <div className="max-w-4xl mx-auto pt-8 pb-20 px-4 sm:px-6">
                <div className="mb-12">
                    <div className="flex items-center gap-6 mb-6">
                        <button onClick={handleBack} className="p-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
                            <FiArrowLeft size={20} />
                        </button>
                        <div className="flex-grow">
                            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-600 transition-all duration-500 ease-out" style={{ width: `${(step / 6) * 100}%` }} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-3xl shadow-xl shadow-blue-900/5 p-6 sm:p-10 min-h-[500px]">
                    <AnimatePresence mode="wait">
                        {renderStepContent()}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default CarQuestions;
