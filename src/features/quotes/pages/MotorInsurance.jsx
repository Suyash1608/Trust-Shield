import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi';


const MotorInsurance = () => {
    const plans = [
        { name: 'Third Party', coverage: 'Unlimited', premium: '₹2,500/year', features: ['Legal Requirement', 'Third Party Liability', 'Personal Accident Cover'] },
        { name: 'Comprehensive', coverage: 'Own Damage + TP', premium: '₹8,000/year', features: ['Own Damage Cover', 'Third Party Liability', 'Theft Protection', 'Natural Calamities'] },
        { name: 'Zero Depreciation', coverage: 'Full Coverage', premium: '₹12,000/year', features: ['No Depreciation', 'Full Claim Amount', 'Bumper to Bumper', 'Roadside Assistance'] },
    ];

    return (
        <div className="insurance-detail-page">
            <section className="detail-hero" style={{ background: 'var(--gradient-accent)' }}>
                <div className="container">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
                        <div style={{ fontSize: '60px' }}>🚗</div>
                        <h1>Motor <span className="text-gradient-white">Insurance</span></h1>
                        <p className="hero-subtitle">Complete protection for your vehicle</p>
                    </motion.div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-title">
                        <h2>Choose Your Motor Plan</h2>
                    </div>
                    <div className="plans-grid">
                        {plans.map((plan, index) => (
                            <motion.div key={index} className="plan-box card" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }}>
                                <h3>{plan.name}</h3>
                                <div className="coverage">{plan.coverage}</div>
                                <div className="premium">{plan.premium}</div>
                                <ul className="features-list">
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx}><FiCheckCircle size={18} /><span>{feature}</span></li>
                                    ))}
                                </ul>
                                <Link to="/contact" className="btn btn-primary btn-full">Get Quote <FiArrowRight /></Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MotorInsurance;
