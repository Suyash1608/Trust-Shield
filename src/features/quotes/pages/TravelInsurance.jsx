import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiCalendar, FiUsers, FiCheckCircle, FiShield, FiClock, FiBriefcase, FiAlertTriangle, FiX, FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';
import { Button } from '@/components/ui/Button';

const iconMap = {
    FiShield: <FiShield size={24} />,
    FiClock: <FiClock size={24} />,
    FiBriefcase: <FiBriefcase size={24} />,
    FiAlertTriangle: <FiAlertTriangle size={24} />
};

const TravelInsurance = () => {
    const navigate = useNavigate();
    
    // API Data
    const { data: pageData } = useApi(CONFIG.ENDPOINTS.PUBLIC?.TRAVEL || '/public/travel', { method: 'GET' }, true);

    // Form State
    const [destination, setDestination] = useState('');
    const [selectedDestinations, setSelectedDestinations] = useState([]);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [travellerAges, setTravellerAges] = useState(['']); // Array of ages, length is traveler count
    const [hasMedicalCondition, setHasMedicalCondition] = useState(null); // null, 'yes', 'no'

    // Dropdown State
    const [showDestinations, setShowDestinations] = useState(false);
    const [countries, setCountries] = useState([]);
    const [filteredCountries, setFilteredCountries] = useState([]);
    
    // Calendar Drawer State
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [activeDateField, setActiveDateField] = useState(null); // 'start' or 'end'
    const [viewDate, setViewDate] = useState(new Date());

    // Traveller Drawer State
    const [isTravellerDrawerOpen, setIsTravellerDrawerOpen] = useState(false);

    useEffect(() => {
        // Fetch countries for the dropdown
        fetch('https://restcountries.com/v3.1/all?fields=name')
            .then(res => res.json())
            .then(data => {
                const countryNames = data.map(c => c.name.common).sort();
                setCountries(countryNames);
                setFilteredCountries(countryNames);
            })
            .catch(err => console.error('Error fetching countries:', err));
    }, []);

    const handleDestinationChange = (e) => {
        const val = e.target.value;
        setDestination(val);
        setShowDestinations(true);
        if (val) {
            setFilteredCountries(countries.filter(c => c.toLowerCase().includes(val.toLowerCase())));
        } else {
            setFilteredCountries(countries);
        }
    };

    const selectDestination = (dest) => {
        if (!selectedDestinations.includes(dest)) setSelectedDestinations([...selectedDestinations, dest]);
        setDestination('');
        setShowDestinations(false);
    };

    const removeDestination = (countryToRemove) => {
        setSelectedDestinations(selectedDestinations.filter(country => country !== countryToRemove));
    };

    const openCalendar = (field) => {
        setActiveDateField(field);
        setIsCalendarOpen(true);
    };

    const closeCalendar = () => {
        setIsCalendarOpen(false);
        setActiveDateField(null);
    };

    const handleDateSelect = (dateStr) => {
        if (activeDateField === 'start') {
            setStartDate(dateStr);
            setActiveDateField('end');
        } else {
            setEndDate(dateStr);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const travellersCount = travellerAges.length;
        const allAgesFilled = travellerAges.every(age => age !== '');
        
        if (selectedDestinations.length > 0 && startDate && endDate && travellersCount > 0 && allAgesFilled) {
            navigate('/travel-quotes', { 
                state: { 
                    destination: selectedDestinations.join(', '), 
                    startDate, 
                    endDate, 
                    travellers: travellersCount, 
                    travellerAges 
                } 
            });
        }
    };

    const handleTravellerCountChange = (count) => {
        const currentAges = [...travellerAges];
        if (count > currentAges.length) {
            const newAges = [...currentAges, ...Array(count - currentAges.length).fill('')];
            setTravellerAges(newAges.slice(0, 10)); // Max 10
        } else if (count < currentAges.length) {
            setTravellerAges(currentAges.slice(0, count));
        }
    };

    const handleTravellerAgeChange = (index, age) => {
        const updatedAges = [...travellerAges];
        updatedAges[index] = age;
        setTravellerAges(updatedAges);
    };

    // Calendar Helpers
    const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

    const renderCalendarMonth = (year, month) => {
        const daysInMonth = getDaysInMonth(year, month);
        const firstDay = getFirstDayOfMonth(year, month);
        const monthName = new Date(year, month).toLocaleString('default', { month: 'long' });
        
        const days = [];
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="h-10 w-10"></div>);
        }
        
        for (let day = 1; day <= daysInMonth; day++) {
            const dateObj = new Date(year, month, day);
            const dateStr = dateObj.toISOString().split('T')[0];
            const isSelected = dateStr === startDate || dateStr === endDate;
            const isToday = dateStr === new Date().toISOString().split('T')[0];
            const isPast = dateObj < new Date(new Date().setHours(0,0,0,0));
            const isRange = startDate && endDate && dateStr > startDate && dateStr < endDate;

            days.push(
                <div 
                    key={day} 
                    className={`h-10 w-10 flex items-center justify-center rounded-full text-sm cursor-pointer transition-colors ${
                        isPast ? 'text-gray-300 cursor-not-allowed' : 
                        isSelected ? 'bg-primary-600 text-white font-bold' : 
                        isRange ? 'bg-primary-100 text-primary-900' :
                        isToday ? 'border border-primary-600 text-primary-600 font-semibold' : 'text-gray-700 hover:bg-gray-100'
                    }`}
                    onClick={() => !isPast && handleDateSelect(dateStr)}
                >
                    {day}
                </div>
            );
        }
        
        return (
            <div className="w-full">
                <div className="font-bold text-gray-900 mb-4 text-center">{monthName} {year}</div>
                <div className="grid grid-cols-7 gap-1 mb-2 text-center text-xs font-semibold text-gray-500">
                    <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                </div>
                <div className="grid grid-cols-7 gap-1 place-items-center">
                    {days}
                </div>
            </div>
        );
    };

    const fallbackFeatures = [
        { icon: 'FiShield', title: 'Medical emergencies', color: 'bg-green-50 text-green-600' },
        { icon: 'FiClock', title: 'Flight delays or cancellations', color: 'bg-orange-50 text-orange-600' },
        { icon: 'FiBriefcase', title: 'Lost baggage & passport', color: 'bg-amber-50 text-amber-600' },
        { icon: 'FiAlertTriangle', title: 'Theft or personal loss', color: 'bg-blue-50 text-blue-600' }
    ];

    const fallbackDestinations = [
        { name: 'Schengen', icon: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=100&h=100&fit=crop' },
        { name: 'UAE', icon: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=100&h=100&fit=crop' },
        { name: 'Thailand', icon: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&h=100&fit=crop' },
        { name: 'USA', icon: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=100&h=100&fit=crop' },
    ];

    const features = pageData?.features || fallbackFeatures;
    const popularDestinations = pageData?.popularDestinations || fallbackDestinations;

    return (
        <div className="bg-gray-50/50 min-h-screen">
            {/* Hero Section */}
            <section className="pt-24 pb-20 lg:pt-32 lg:pb-32 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
                                Travel worry free starting at <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">₹19/day*</span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-10 leading-relaxed font-light">
                                Instant quotes. Global coverage. Easy claims. Protect your journey against unexpected medical emergencies and trip cancellations.
                            </p>

                            <div>
                                <h3 className="font-semibold text-gray-900 mb-6 text-lg">Why smart travellers choose insurance?</h3>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {features.map((f, idx) => (
                                        <li key={idx} className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${f.color}`}>
                                                {iconMap[f.icon] || <FiCheckCircle size={20} />}
                                            </div>
                                            <span className="text-sm font-medium text-gray-700">{f.title}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, x: 50 }} 
                            animate={{ opacity: 1, x: 0 }} 
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-white rounded-3xl shadow-2xl shadow-primary-900/10 p-6 md:p-8 border border-gray-100"
                        >
                            <form onSubmit={handleSearch} className="space-y-6">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">Where are you travelling to?</h2>
                                    
                                    {/* Destination Input */}
                                    <div className="relative">
                                        <div className="flex flex-wrap gap-2 mb-2">
                                            {selectedDestinations.map((country, index) => (
                                                <div key={index} className="flex items-center gap-1 bg-primary-50 text-primary-700 px-3 py-1.5 rounded-full text-sm font-medium border border-primary-100">
                                                    {country}
                                                    <button type="button" onClick={() => removeDestination(country)} className="text-primary-500 hover:text-primary-900 ml-1"><FiX size={14}/></button>
                                                </div>
                                            ))}
                                        </div>
                                        <input 
                                            type="text" 
                                            placeholder={selectedDestinations.length === 0 ? "Search destination country..." : "Add another country..."}
                                            value={destination}
                                            onChange={handleDestinationChange}
                                            onFocus={() => setShowDestinations(true)}
                                            onBlur={() => setTimeout(() => setShowDestinations(false), 200)}
                                            className="w-full h-14 px-5 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                                        />
                                        
                                        {/* Dropdown */}
                                        <AnimatePresence>
                                            {showDestinations && countries.length > 0 && (
                                                <motion.div 
                                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                                                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 max-h-60 overflow-y-auto z-50"
                                                >
                                                    <ul className="py-2">
                                                        {(destination ? filteredCountries.slice(0, 10) : countries.slice(0, 20)).map(country => (
                                                            <li 
                                                                key={country} 
                                                                onClick={() => selectDestination(country)}
                                                                className="px-5 py-3 hover:bg-gray-50 cursor-pointer text-gray-700 transition-colors"
                                                            >
                                                                {country}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {/* Popular choices */}
                                    <div className="mt-6">
                                        <p className="text-sm font-semibold text-gray-700 mb-3">Popular choices</p>
                                        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                                            {popularDestinations.map(dest => {
                                                const isSelected = selectedDestinations.includes(dest.name);
                                                return (
                                                    <div 
                                                        key={dest.name} 
                                                        onClick={() => selectDestination(dest.name)}
                                                        className={`flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer transition-transform hover:scale-105 ${isSelected ? 'opacity-50 pointer-events-none' : ''}`}
                                                    >
                                                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-transparent hover:border-primary-500 transition-colors relative">
                                                            <img src={dest.icon} alt={dest.name} className="w-full h-full object-cover" />
                                                            {isSelected && (
                                                                <div className="absolute inset-0 bg-primary-600/60 flex items-center justify-center">
                                                                    <FiCheckCircle className="text-white" size={24} />
                                                                </div>
                                                            )}
                                                        </div>
                                                        <span className="text-xs font-medium text-gray-700">{dest.name}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>

                                {/* Dates & Travellers */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div 
                                        className="h-14 flex items-center px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-700 cursor-pointer hover:border-primary-300 transition-colors"
                                        onClick={() => openCalendar('start')}
                                    >
                                        <FiCalendar className="text-primary-500 mr-3 flex-shrink-0" size={20} />
                                        <span className="truncate font-medium text-sm">{startDate ? startDate + (endDate ? ` to ${endDate}` : '') : 'Select Dates'}</span>
                                    </div>
                                    
                                    <div 
                                        className="h-14 flex items-center px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-700 cursor-pointer hover:border-primary-300 transition-colors"
                                        onClick={() => setIsTravellerDrawerOpen(true)}
                                    >
                                        <FiUsers className="text-primary-500 mr-3 flex-shrink-0" size={20} />
                                        <span className="truncate font-medium text-sm">{travellerAges.length} Traveller(s)</span>
                                    </div>
                                </div>

                                <Button type="submit" size="lg" fullWidth className="h-14 text-lg">
                                    Explore Plans <FiArrowRight className="ml-2" />
                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Info Section */}
            <section className="py-24 bg-gray-50/50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Secure Your Journey</h2>
                    <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                        <p>Travel insurance allows you to secure your journey and remain stress-free against all possible odds. Buy travel insurance online and safeguard your travel emergencies effortlessly.</p>
                        <p>With international trips, comprehensive overseas coverage is vital. From medical emergencies to lost baggage, travel insurance is your reliable 24x7 friend in a foreign land.</p>
                    </div>
                </div>
            </section>

            {/* Calendar Drawer */}
            <AnimatePresence>
                {isCalendarOpen && (
                    <>
                        <motion.div 
                            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={closeCalendar}
                        />
                        <motion.div 
                            className="fixed right-0 top-0 bottom-0 w-full md:w-[500px] bg-white shadow-2xl z-50 flex flex-col"
                            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        >
                            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-gray-900">Select Travel Dates</h2>
                                <button onClick={closeCalendar} className="p-2 bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200 transition-colors"><FiX size={20} /></button>
                            </div>
                            
                            <div className="flex-1 overflow-y-auto p-6">
                                <div className="flex gap-4 mb-8">
                                    <div className={`flex-1 p-4 rounded-xl border-2 cursor-pointer transition-all ${activeDateField === 'start' ? 'border-primary-500 bg-primary-50/50' : 'border-gray-200'}`} onClick={() => setActiveDateField('start')}>
                                        <p className="text-sm font-semibold text-gray-500 mb-1">Start Date</p>
                                        <p className="font-bold text-gray-900">{startDate || 'Select'}</p>
                                    </div>
                                    <div className={`flex-1 p-4 rounded-xl border-2 cursor-pointer transition-all ${activeDateField === 'end' ? 'border-primary-500 bg-primary-50/50' : 'border-gray-200'}`} onClick={() => setActiveDateField('end')}>
                                        <p className="text-sm font-semibold text-gray-500 mb-1">End Date</p>
                                        <p className="font-bold text-gray-900">{endDate || 'Select'}</p>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center mb-6">
                                    <button onClick={() => setViewDate(new Date(viewDate.setMonth(viewDate.getMonth() - 1)))} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full"><FiChevronLeft size={24} /></button>
                                    <button onClick={() => setViewDate(new Date(viewDate.setMonth(viewDate.getMonth() + 1)))} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full"><FiChevronRight size={24} /></button>
                                </div>

                                <div className="flex flex-col gap-8">
                                    {renderCalendarMonth(viewDate.getFullYear(), viewDate.getMonth())}
                                    {renderCalendarMonth(viewDate.getMonth() === 11 ? viewDate.getFullYear() + 1 : viewDate.getFullYear(), (viewDate.getMonth() + 1) % 12)}
                                </div>
                            </div>
                            
                            <div className="p-6 border-t border-gray-100">
                                <Button size="lg" fullWidth onClick={closeCalendar}>Done</Button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Traveller Drawer */}
            <AnimatePresence>
                {isTravellerDrawerOpen && (
                    <>
                        <motion.div 
                            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsTravellerDrawerOpen(false)}
                        />
                        <motion.div 
                            className="fixed right-0 top-0 bottom-0 w-full md:w-[450px] bg-white shadow-2xl z-50 flex flex-col"
                            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        >
                            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-gray-900">Traveller Details</h2>
                                <button onClick={() => setIsTravellerDrawerOpen(false)} className="p-2 bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200 transition-colors"><FiX size={20} /></button>
                            </div>
                            
                            <div className="flex-1 overflow-y-auto p-6 space-y-8">
                                <div>
                                    <p className="font-semibold text-gray-900 mb-4">How many travellers?</p>
                                    <div className="flex flex-wrap gap-3">
                                        {[1, 2, 3, 4, 5].map((num) => (
                                            <button 
                                                key={num} 
                                                onClick={() => handleTravellerCountChange(num)}
                                                className={`w-12 h-12 rounded-full font-bold text-lg transition-all ${travellerAges.length === num ? 'bg-primary-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                            >
                                                {num}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <p className="font-semibold text-gray-900 mb-2">Age of travellers</p>
                                    {travellerAges.map((age, index) => (
                                        <div key={index} className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center font-bold">T{index + 1}</div>
                                            <select 
                                                className="flex-1 h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
                                                value={age}
                                                onChange={(e) => handleTravellerAgeChange(index, e.target.value)}
                                            >
                                                <option value="">Select age</option>
                                                {Array.from({ length: 99 }, (_, i) => i + 1).map(ageVal => (
                                                    <option key={ageVal} value={ageVal}>{ageVal} years</option>
                                                ))}
                                            </select>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100">
                                    <div className="flex items-start gap-3">
                                        <FiAlertTriangle className="text-orange-500 mt-1 flex-shrink-0" size={20} />
                                        <div>
                                            <p className="font-semibold text-gray-900 text-sm mb-1">Pre-existing Medical Conditions?</p>
                                            <p className="text-xs text-gray-600 mb-4">Does any traveller have conditions like high BP, diabetes, etc?</p>
                                            <div className="flex gap-3">
                                                <button onClick={() => setHasMedicalCondition('yes')} className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${hasMedicalCondition === 'yes' ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 border border-gray-200'}`}>Yes</button>
                                                <button onClick={() => setHasMedicalCondition('no')} className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${hasMedicalCondition === 'no' ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 border border-gray-200'}`}>No</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-6 border-t border-gray-100 bg-white">
                                <Button size="lg" fullWidth onClick={() => setIsTravellerDrawerOpen(false)}>Done</Button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default TravelInsurance;
