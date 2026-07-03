import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiHeart, FiShield, FiBriefcase, FiTrendingUp, FiActivity } from 'react-icons/fi';
import '@/styles/FAQ.css';

const FAQ = () => {
    const [activeTab, setActiveTab] = useState('General');
    const [activeIndex, setActiveIndex] = useState(null);

    const faqCategories = [
        { id: 'General', icon: <FiActivity /> },
        { id: 'Health', icon: <FiHeart /> },
        { id: 'Life', icon: <FiShield /> },
        { id: 'Travel', icon: <FiBriefcase /> },
        { id: 'Investment', icon: <FiTrendingUp /> }
    ];

    const faqs = {
        General: [
            { question: 'What types of insurance do you offer?', answer: 'We offer a comprehensive range of insurance products including Health, Life (Term and Savings), Motor (Car, Bike, Commercial), Travel insurance, and various Investment plans like ULIPs and Guaranteed Return Plans.' },
            { question: 'How do I file a claim?', answer: 'You can file a claim online through your dashboard, via our mobile app, or by calling our 24/7 helpline at 1800-123-4567. Our team will guide you through the digital documentation process for faster settlement.' },
            { question: 'What is the claim settlement ratio?', answer: 'We maintain an industry-leading claim settlement ratio of 98%. This reflects our commitment to honoring valid claims quickly and transparently.' },
            { question: 'How can I renew my policy?', answer: 'Policy renewal is instant on our website. Just enter your policy number, verify details, and pay the premium online. We also send reminders 30 days before expiry.' },
            { question: 'Is my personal data safe with TrustCover?', answer: 'Yes, we use bank-grade encryption (256-bit SSL) to protect your personal and financial information. We never share your data with unauthorized third parties.' },
            { question: 'What is a No Claim Bonus (NCB)?', answer: 'NCB is a reward for not making any claims during the policy year. It can lead to a discount of up to 50% on your next renewal premium.' },
            { question: 'How do I download my policy document?', answer: 'Log in to your dashboard, go to "My Policies", and click on the "Download PDF" icon next to your active policy.' },
            { question: 'Can I change my nominee after buying a policy?', answer: 'Yes, you can update your nominee details anytime through the "Edit Profile" section in your user dashboard.' },
            { question: 'What should I do if my policy expires?', answer: 'If your policy has expired, you may need a fresh inspection (for motor insurance) or provide a health declaration. You can still renew it online, but there might be a break-in period.' },
            { question: 'Are there any hidden charges?', answer: 'No, we believe in 100% transparency. All charges, including taxes and fees, are clearly mentioned in the premium breakup before you make a payment.' }
        ],
        Health: [
            { question: 'What is cashless hospitalization?', answer: 'Cashless hospitalization allows you to get treated at 10,000+ network hospitals without paying upfront. We settle the bills directly with the hospital, minus any non-medical expenses.' },
            { question: 'Does health insurance cover pre-existing diseases?', answer: 'Yes, pre-existing diseases are covered after a waiting period, typically 2-4 years. Some premium plans offer a shorter waiting period of 1-2 years.' },
            { question: 'What is a Family Floater plan?', answer: 'A Family Floater plan covers your entire family (self, spouse, children, and sometimes parents) under a single sum insured, which is often more economical than individual policies.' },
            { question: 'What are the tax benefits of health insurance?', answer: 'Under Section 80D, you can claim deductions up to ₹25,000 for yourself/family and an additional ₹25,000 to ₹50,000 for your parents.' },
            { question: 'Is maternity covered in health insurance?', answer: 'Many of our comprehensive plans cover maternity expenses after a waiting period of 2-4 years. This includes both normal and cesarean deliveries.' },
            { question: 'What is a Day Care Procedure?', answer: 'Day Care Procedures are medical treatments or surgeries that require less than 24 hours of hospitalization due to advanced medical technology, like cataract or dialysis.' },
            { question: 'What is the "Free Look Period"?', answer: 'It is a 15-day period (30 days for some plans) from the date of receipt of the policy during which you can review and cancel the policy if you are not satisfied.' },
            { question: 'What is Co-payment?', answer: 'Co-payment is a fixed percentage of the claim amount that the policyholder agrees to pay out of their own pocket, while the insurer pays the rest.' },
            { question: 'What are OPD expenses?', answer: 'OPD (Out-Patient Department) expenses cover medical costs that do not require hospitalization, such as doctor consultations, pharmacy bills, and diagnostic tests.' },
            { question: 'Does health insurance cover COVID-19?', answer: 'Yes, all our active health insurance plans cover hospitalization and treatment costs related to COVID-19 as per IRDAI guidelines.' },
            { question: 'What is a "Restoration Benefit"?', answer: 'If you exhaust your sum insured during a policy year, the Restoration Benefit automatically refills the amount for subsequent hospitalizations for different illnesses.' }
        ],
        Life: [
            { question: 'What is Term Life Insurance?', answer: 'Term Life Insurance is a pure protection plan that provides a high life cover at low premiums. If the insured passes away during the term, the nominee receives the full sum assured.' },
            { question: 'How much life cover do I need?', answer: 'A general rule of thumb is to have a life cover that is 10 to 15 times your annual income to ensure your family can maintain their lifestyle.' },
            { question: 'Are life insurance premiums fixed?', answer: 'Yes, for most Term Insurance plans, the premium remains constant throughout the policy term once you purchase it.' },
            { question: 'Can I add riders to my life insurance?', answer: 'Yes, you can enhance your protection by adding riders like Accidental Death Benefit, Critical Illness Cover, or Waiver of Premium.' },
            { question: 'What is the "Grace Period" for premium payment?', answer: 'A Grace Period is the extra time (usually 15-30 days) provided after the due date to pay your premium without the policy lapsing.' },
            { question: 'What is a "Paid-up Policy"?', answer: 'If you stop paying premiums after a certain period (usually 2-3 years), the policy continues with a reduced sum assured, known as a paid-up policy.' },
            { question: 'What is a "Maturity Benefit"?', answer: 'Maturity Benefit is the amount paid to the policyholder if they survive the policy term. Note: Pure Term Insurance usually does not have a maturity benefit.' },
            { question: 'Is suicide covered in life insurance?', answer: 'Most life insurance policies cover suicide only after the completion of one year from the policy start date or revival date.' },
            { question: 'What is a "Survival Benefit"?', answer: 'Survival Benefit is paid periodically to the policyholder during the term of the policy in certain types of plans like Money Back policies.' },
            { question: 'Can NRIs buy life insurance from TrustCover?', answer: 'Yes, Non-Resident Indians (NRIs) can purchase life insurance policies online, subject to certain terms and conditions based on their country of residence.' }
        ],
        Travel: [
            { question: 'What does travel insurance cover?', answer: 'It covers medical emergencies, trip cancellation/interruption, loss of baggage, loss of passport, and personal liability during your trip.' },
            { question: 'Is travel insurance mandatory for international trips?', answer: 'While not always mandatory, it is highly recommended. For Schengen countries and several others, valid travel insurance is a visa requirement.' },
            { question: 'Does travel insurance cover pre-existing conditions?', answer: 'Most standard plans only cover life-threatening emergencies related to pre-existing conditions. Comprehensive plans might offer better coverage.' },
            { question: 'Can I extend my travel insurance while abroad?', answer: 'Yes, you can request an extension through our app or website before your current policy expires, subject to approval.' },
            { question: 'What is "Trip Cancellation" cover?', answer: 'If you have to cancel your trip due to unforeseen events like illness or natural disasters, this cover reimburses your non-refundable booking costs.' },
            { question: 'Are adventurous sports covered?', answer: 'Standard plans usually exclude high-risk activities. However, you can opt for an "Adventure Sports Rider" to cover activities like scuba diving or skiing.' },
            { question: 'How do I claim for lost baggage?', answer: 'Report the loss to the airline first and get a Property Irregularity Report (PIR). Then, file a claim with us providing the PIR and your policy details.' },
            { question: 'Does travel insurance cover flight delays?', answer: 'Yes, if your flight is delayed beyond a certain period (usually 6-12 hours), we reimburse expenses for meals and refreshments.' },
            { question: 'Is "Loss of Passport" covered?', answer: 'Yes, we reimburse the costs incurred in obtaining a duplicate or new passport, including travel and communication expenses.' },
            { question: 'Can I buy travel insurance for a multi-country trip?', answer: 'Yes, you can select "Worldwide" or specific regions to ensure you are covered across all countries you plan to visit.' }
        ],
        Investment: [
            { question: 'What are ULIPs?', answer: 'Unit Linked Insurance Plans (ULIPs) provide the dual benefit of life insurance and market-linked investment. A part of your premium goes toward life cover, and the rest is invested in funds of your choice.' },
            { question: 'What is a "Guaranteed Return Plan"?', answer: 'These plans offer a fixed, pre-defined maturity amount regardless of market fluctuations, providing safety and certainty for your long-term goals.' },
            { question: 'What is the lock-in period for ULIPs?', answer: 'As per IRDAI regulations, all ULIPs have a mandatory lock-in period of 5 years, during which you cannot withdraw your funds.' },
            { question: 'Can I switch between funds in a ULIP?', answer: 'Yes, we offer free fund switches that allow you to move your money between equity, debt, and balanced funds based on market performance.' },
            { question: 'What are the tax benefits of investment plans?', answer: 'Investments in ULIPs and many endowment plans qualify for deductions under Section 80C. Maturity proceeds are also tax-exempt under Section 10(10D) subject to certain conditions.' },
            { question: 'What is "Partial Withdrawal"?', answer: 'After the 5-year lock-in period, ULIPs allow you to withdraw a portion of your fund value for immediate financial needs without closing the policy.' },
            { question: 'What is an "Endowment Plan"?', answer: 'It is a life insurance policy that also works as a savings plan. It pays the sum assured on death or on maturity, whichever is earlier.' },
            { question: 'What is the "Top-up" facility in ULIPs?', answer: 'A Top-up allows you to invest additional amounts over and above your regular premium into your existing ULIP policy.' },
            { question: 'How is "Fund Value" calculated?', answer: 'Fund Value = (Number of units held in the fund) x (Net Asset Value or NAV of the fund on that day).' },
            { question: 'What is "Premium Redirection"?', answer: 'It allows you to direct your future premiums into a different fund choice while keeping your existing accumulated fund in the current funds.' }
        ]
    };

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const handleTabChange = (tabId) => {
        setActiveTab(tabId);
        setActiveIndex(null);
    };

    return (
        <div className="faq-page">
            <section className="faq-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1>Frequently Asked <span className="text-gradient-white">Questions</span></h1>
                        <p className="hero-subtitle">Find answers to common questions about our insurance and investment services</p>
                    </motion.div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    {/* Category Tabs */}
                    <div className="faq-tabs">
                        {faqCategories.map((category) => (
                            <button
                                key={category.id}
                                className={`faq-tab ${activeTab === category.id ? 'active' : ''}`}
                                onClick={() => handleTabChange(category.id)}
                            >
                                <span className="tab-icon">{category.icon}</span>
                                <span>{category.id}</span>
                            </button>
                        ))}
                    </div>

                    <div className="faq-container">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                {faqs[activeTab].map((faq, index) => (
                                    <div key={index} className="faq-item">
                                        <button
                                            className={`faq-question ${activeIndex === index ? 'active' : ''}`}
                                            onClick={() => toggleFAQ(index)}
                                        >
                                            <span>{faq.question}</span>
                                            <FiChevronDown
                                                size={24}
                                                className={`chevron ${activeIndex === index ? 'rotate' : ''}`}
                                            />
                                        </button>
                                        <AnimatePresence>
                                            {activeIndex === index && (
                                                <motion.div
                                                    className="faq-answer"
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <p>{faq.answer}</p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <motion.div
                        className="faq-cta"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Still have questions?</h2>
                        <p>Can't find the answer you're looking for? Please contact our insurance experts.</p>
                        <a href="/contact" className="btn btn-primary">Talk to Expert</a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default FAQ;
