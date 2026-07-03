import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiArrowLeft } from 'react-icons/fi';
import '@/styles/NotFound.css';

const NotFound = () => {
    return (
        <div className="not-found-page">
            <div className="container">
                <motion.div 
                    className="not-found-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="error-code">404</div>
                    <div className="error-icon">🕵️‍♂️</div>
                    <h1>Page Not Found</h1>
                    <p>Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
                    
                    <div className="not-found-actions">
                        <Link to="/" className="btn btn-primary">
                            <FiHome /> Back to Home
                        </Link>
                        <button onClick={() => window.history.back()} className="btn btn-secondary">
                            <FiArrowLeft /> Go Back
                        </button>
                    </div>
                </motion.div>
                
                <div className="floating-elements">
                    <div className="float-circle c1"></div>
                    <div className="float-circle c2"></div>
                    <div className="float-circle c3"></div>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
