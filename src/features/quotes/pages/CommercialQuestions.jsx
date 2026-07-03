import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiChevronDown, FiCheck, FiArrowRight } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';

const CustomDropdown = ({ label, options, value, onChange, placeholder = "Select..." }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative mb-6" ref={dropdownRef}>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">{label}</label>
            <div 
                className={`relative flex items-center justify-between w-full h-14 px-5 rounded-xl border bg-gray-50 cursor-pointer transition-all ${isOpen ? 'border-purple-500 ring-2 ring-purple-500/20' : 'border-gray-200 hover:border-gray-300'} ${value ? 'text-gray-900 font-bold' : 'text-gray-500 font-medium'}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="truncate pr-4">{value || placeholder}</div>
                <FiChevronDown className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} size={20} />
                
                <AnimatePresence>
                    {isOpen && (
                        <motion.ul 
                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.2 }}
                            className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 max-h-60 overflow-y-auto z-50 py-2"
                        >
                            {options.map(option => (
                                <li 
                                    key={option} 
                                    onClick={(e) => { e.stopPropagation(); onChange(option); setIsOpen(false); }}
                                    className={`px-5 py-3 cursor-pointer flex items-center justify-between transition-colors ${value === option ? 'bg-purple-50 text-purple-700 font-bold' : 'hover:bg-gray-50 text-gray-700 font-medium'}`}
                                >
                                    {option}
                                    {value === option && <FiCheck className="text-purple-600" size={18} />}
                                </li>
                            ))}
                        </motion.ul>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

const CommercialQuestions = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        vehicleType: 'Passenger Carrying',
        category: '',
        subCategory: 'Public',
        gvwRange: '',
        registrationYear: new Date().getFullYear().toString(),
        isBrandNew: true
    });

    const vehicleTypes = ['Passenger Carrying', 'Goods Carrying', 'Miscellaneous Vehicle'];
    const passengerCategories = ['Taxi', 'Bus', 'Three Wheeler', 'Three Wheeler (6+ passenger)'];
    const goodsGvwRanges = ['0 to 3,500 kg', '3,501 to 7,500 kg', '7,501 to 12,000 kg', 'Above 12,000 kg'];
    const goodsCategoriesByGvw = {
        '0 to 3,500 kg': ['Pickup Truck', 'Small Commercial Vehicle', 'Three Wheeler (Goods)'],
        '3,501 to 7,500 kg': ['Light Commercial Vehicle (LCV)', 'Intermediate Commercial Vehicle (ICV)'],
        '7,501 to 12,000 kg': ['Medium Commercial Vehicle (MCV)', 'Tipper'],
        'Above 12,000 kg': ['Heavy Commercial Vehicle (HCV)', 'Trailer', 'Multi-Axle Truck']
    };
    const miscCategories = ['Agriculture tractor', 'Excavator', 'Backhoe loader', 'Harvester'];
    const subCategories = ['Public'];

    const handleSelectVehicleType = (type) => setFormData(prev => ({ ...prev, vehicleType: type, category: '', gvwRange: '', subCategory: 'Public' }));
    const handleSelectGvw = (range) => setFormData(prev => ({ ...prev, gvwRange: range, category: '' }));
    const handleSelectCategory = (cat) => setFormData(prev => ({ ...prev, category: cat }));
    const handleSelectSubCategory = (subCat) => setFormData(prev => ({ ...prev, subCategory: subCat }));

    const isFormValid = () => {
        if (!formData.vehicleType) return false;
        if (formData.vehicleType === 'Goods Carrying') return formData.gvwRange && formData.category && formData.subCategory;
        if (formData.vehicleType === 'Passenger Carrying') return formData.category && formData.subCategory;
        return formData.category; // For Miscellaneous Vehicle
    };

    const handleContinue = () => {
        if (isFormValid()) navigate('/quotes', { state: { commercialDetails: formData } });
    };

    return (
        <div className="bg-gray-50/50 min-h-screen">
            <div className="max-w-2xl mx-auto pt-8 pb-20 px-4 sm:px-6">
                <div className="mb-12">
                    <div className="flex items-center gap-6 mb-6">
                        <button onClick={() => navigate('/commercial-insurance')} className="p-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
                            <FiArrowLeft size={20} />
                        </button>
                        <div className="flex-grow">
                            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-purple-600 transition-all duration-500 ease-out" style={{ width: '100%' }} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl shadow-xl shadow-purple-900/5 p-6 sm:p-10">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Vehicle Details</h2>
                        <p className="text-gray-500">Provide details to get accurate commercial vehicle quotes.</p>
                    </div>

                    <div className="space-y-2">
                        <CustomDropdown label="Vehicle Type" options={vehicleTypes} value={formData.vehicleType} onChange={handleSelectVehicleType} />

                        <AnimatePresence mode="wait">
                            {formData.vehicleType === 'Goods Carrying' && (
                                <motion.div key="gvw-group" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                                    <div className="pt-2">
                                        <CustomDropdown label="GVW Range" options={goodsGvwRanges} value={formData.gvwRange} onChange={handleSelectGvw} />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <AnimatePresence mode="wait">
                            {formData.vehicleType && (
                                <motion.div key="category-group" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                                    <div className="pt-2">
                                        <CustomDropdown 
                                            label="Category"
                                            options={formData.vehicleType === 'Passenger Carrying' ? passengerCategories : formData.vehicleType === 'Miscellaneous Vehicle' ? miscCategories : goodsCategoriesByGvw[formData.gvwRange] || []}
                                            value={formData.category} onChange={handleSelectCategory}
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <AnimatePresence mode="wait">
                            {(formData.vehicleType === 'Passenger Carrying' || formData.vehicleType === 'Goods Carrying') && (
                                <motion.div key="sub-category-group" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                                    <div className="pt-2 mb-6">
                                        <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">Sub Category</label>
                                        <div className="flex flex-wrap gap-3">
                                            {subCategories.map(sub => (
                                                <button key={sub} onClick={() => handleSelectSubCategory(sub)} className={`px-6 py-3 rounded-xl border font-bold transition-all ${formData.subCategory === sub ? 'bg-purple-600 border-purple-600 text-white shadow-md' : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                                                    {sub}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="pt-6 border-t border-gray-100 mt-6">
                            <Button size="lg" fullWidth disabled={!isFormValid()} onClick={handleContinue} className="h-14 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300">
                                View Quotes <FiArrowRight className="ml-2" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CommercialQuestions;
