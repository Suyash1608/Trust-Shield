import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import '@/styles/Contact.css';

const Contact = () => {
    const form = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // PLACEHOLDERS - User needs to replace these with their own EmailJS details
        const serviceId = 'YOUR_SERVICE_ID';
        const templateId = 'YOUR_TEMPLATE_ID';
        const publicKey = 'YOUR_PUBLIC_KEY';

        emailjs.sendForm(serviceId, templateId, form.current, publicKey)
            .then((result) => {
                console.log(result.text);
                alert('Thank you! Your message has been sent successfully.');
                setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
            }, (error) => {
                console.log(error.text);
                alert('Something went wrong. Please try again later or contact us directly.');
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="contact-page">
            <section className="contact-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1>Contact <span className="text-gradient-white">Us</span></h1>
                        <p className="hero-subtitle">We're here to help. Reach out to us anytime!</p>
                    </motion.div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="contact-container">
                        <motion.div
                            className="contact-info"
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <h2>Get In Touch</h2>
                            <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>

                            <div className="info-cards">
                                <div className="info-card">
                                    <FiPhone size={28} />
                                    <h3>Phone</h3>
                                    <p><a href="tel:1800-123-4567">1800-123-4567</a></p>
                                    <p className="info-time">Mon-Sat: 9AM - 6PM</p>
                                </div>
                                <div className="info-card">
                                    <FiMail size={28} />
                                    <h3>Email</h3>
                                    <span><a href="mailto:support@trustcover.com">support@trustcover.com</a></span>
                                    <p className="info-time">24/7 Support</p>
                                </div>
                                <div className="info-card">
                                    <FiMapPin size={28} />
                                    <h3>Office</h3>
                                    <p>123 Insurance Street</p>
                                    <p className="info-time">Mumbai, India 400001</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="contact-form card"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <form ref={form} onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Your Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter name"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter email"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Contact Number"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Subject</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder="How can we help?"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us more about your inquiry..."
                                        rows="5"
                                        required
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-full"
                                    disabled={isSubmitting}
                                >
                                    <FiSend size={20} />
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
