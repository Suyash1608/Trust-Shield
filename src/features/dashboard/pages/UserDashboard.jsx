import React from 'react';
import { motion } from 'framer-motion';
import { FiFileText, FiDollarSign, FiClock, FiCheckCircle, FiShield, FiAlertCircle } from 'react-icons/fi';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/app/providers/AuthContext';

const UserDashboard = () => {
    const { user } = useAuth();
    
    // Fetch dashboard stats from API
    const { data: statsData, loading: statsLoading } = useApi(CONFIG.ENDPOINTS.USER.DASHBOARD + '/stats', { method: 'GET' }, true);
    // Fetch recent activity
    const { data: policiesData } = useApi(CONFIG.ENDPOINTS.USER.DASHBOARD + '/policies', { method: 'GET' }, true);
    const { data: claimsData } = useApi(CONFIG.ENDPOINTS.USER.DASHBOARD + '/claims', { method: 'GET' }, true);

    // Fallbacks to empty arrays/objects if backend isn't ready
    const stats = statsData || { activePolicies: 0, totalPremium: 0, totalClaims: 0, approvedClaims: 0 };
    const policies = policiesData || [];
    const claims = claimsData || [];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">My Dashboard</h1>
                    <p className="mt-1 text-gray-500">Welcome back, {user?.name || 'User'}. Here is an overview of your protection.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2">File a Claim</Button>
                    <Button variant="primary" className="gap-2"><FiShield size={16} /> Get New Cover</Button>
                </div>
            </div>

            {/* Stats Grid */}
            <motion.div 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div variants={itemVariants}>
                    <Card hover>
                        <CardBody className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                <FiFileText size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Active Policies</p>
                                <h3 className="text-2xl font-bold text-gray-900">{statsLoading ? '...' : stats.activePolicies}</h3>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                    <Card hover>
                        <CardBody className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                                <FiDollarSign size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Total Premium</p>
                                <h3 className="text-2xl font-bold text-gray-900">₹{statsLoading ? '...' : stats.totalPremium}</h3>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <Card hover>
                        <CardBody className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                                <FiClock size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Total Claims</p>
                                <h3 className="text-2xl font-bold text-gray-900">{statsLoading ? '...' : stats.totalClaims}</h3>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <Card hover>
                        <CardBody className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                <FiCheckCircle size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Approved Claims</p>
                                <h3 className="text-2xl font-bold text-gray-900">{statsLoading ? '...' : stats.approvedClaims}</h3>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* My Policies */}
                <Card>
                    <CardHeader 
                        title="My Policies" 
                        action={<Button variant="ghost" size="sm">View All</Button>} 
                    />
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-gray-500 uppercase bg-gray-50/50">
                                <tr>
                                    <th className="px-6 py-4 font-medium">Policy</th>
                                    <th className="px-6 py-4 font-medium">Premium</th>
                                    <th className="px-6 py-4 font-medium">Expiry</th>
                                    <th className="px-6 py-4 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {policies.length > 0 ? policies.map((policy) => (
                                    <tr key={policy.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-900">{policy.id}</div>
                                            <div className="text-gray-500">{policy.type}</div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">₹{policy.premium}</td>
                                        <td className="px-6 py-4 text-gray-600">{new Date(policy.expiry).toLocaleDateString()}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                policy.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                                {policy.status}
                                            </span>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-12 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-500">
                                                <FiShield size={32} className="text-gray-300 mb-3" />
                                                <p>You don't have any active policies yet.</p>
                                                <Button variant="outline" size="sm" className="mt-4">Explore Plans</Button>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* Recent Claims */}
                <Card>
                    <CardHeader 
                        title="Recent Claims" 
                        action={<Button variant="ghost" size="sm">History</Button>}
                    />
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-gray-500 uppercase bg-gray-50/50">
                                <tr>
                                    <th className="px-6 py-4 font-medium">Claim ID</th>
                                    <th className="px-6 py-4 font-medium">Amount</th>
                                    <th className="px-6 py-4 font-medium">Date</th>
                                    <th className="px-6 py-4 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {claims.length > 0 ? claims.map((claim) => (
                                    <tr key={claim.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-900">{claim.id}</div>
                                            <div className="text-gray-500">{claim.type}</div>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900">₹{claim.amount}</td>
                                        <td className="px-6 py-4 text-gray-600">{new Date(claim.date).toLocaleDateString()}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                claim.status === 'Approved' ? 'bg-green-100 text-green-800' : 
                                                claim.status === 'Pending' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                                {claim.status}
                                            </span>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-12 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-500">
                                                <FiAlertCircle size={32} className="text-gray-300 mb-3" />
                                                <p>No claims filed yet.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default UserDashboard;
