import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import '@/styles/ClaimProcess.css';

const ClaimProcess = () => {
    const steps = [
        { number: '01', title: 'Notify Us', description: 'Inform us about the claim within 24 hours via phone, email, or mobile app' },
        { number: '02', title: 'Submit Documents', description: 'Upload required documents through your dashboard or email them to claims@trustcover.com' },
        { number: '03', title: 'Claim Assessment', description: 'Our team reviews your claim and may request additional information if needed' },
        { number: '04', title: 'Approval & Settlement', description: 'Once approved, claim amount is settled within 48-72 hours to your bank account' },
    ];

    return (
        <div className="claim-process-page">
            <section className="claim-hero">
                <div className="container">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
                        <h1>Claim <span className="text-gradient-white">Process</span></h1>
                        <p className="hero-subtitle">Simple and hassle-free claim settlement in 4 easy steps</p>
                    </motion.div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="steps-container">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                className="step-card card"
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                            >
                                <div className="step-number">{step.number}</div>
                                <div className="step-content">
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </div>
                                <FiCheckCircle size={32} color="var(--primary-color)" />
                            </motion.div>
                        ))}
                    </div>

                    <motion.div className="claim-info card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2>Need Help with Your Claim?</h2>
                        <p>Our dedicated claims team at TrustCover Insurance is available 24/7 to assist you.</p>
                        <ul className="documents-list">
                            <li><FiCheckCircle size={18} /> Duly filled claim form</li>
                            <li><FiCheckCircle size={18} /> Policy document copy</li>
                            <li><FiCheckCircle size={18} /> Hospital bills and receipts (if applicable)</li>
                            <li><FiCheckCircle size={18} /> Medical reports and prescriptions</li>
                            <li><FiCheckCircle size={18} /> FIR copy (for motor/theft claims)</li>
                            <li><FiCheckCircle size={18} /> Bank account details</li>
                        </ul>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default ClaimProcess;
