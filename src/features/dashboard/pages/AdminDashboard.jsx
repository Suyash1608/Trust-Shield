import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiFileText, FiDollarSign, FiActivity, FiPlus, FiCheckSquare, FiPieChart, FiSettings } from 'react-icons/fi';
import useApi from '@/app/hooks/useApi';
import { CONFIG } from '@/app/config';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/app/providers/AuthContext';

const AdminDashboard = () => {
    const { user } = useAuth();
    
    // Fetch dashboard stats from API
    const { data: statsData, loading: statsLoading, error: statsError } = useApi(CONFIG.ENDPOINTS.ADMIN.DASHBOARD + '/stats', { method: 'GET' }, true);
    // Fetch recent activity
    const { data: policiesData } = useApi(CONFIG.ENDPOINTS.ADMIN.DASHBOARD + '/recent-policies', { method: 'GET' }, true);
    const { data: claimsData } = useApi(CONFIG.ENDPOINTS.ADMIN.DASHBOARD + '/pending-claims', { method: 'GET' }, true);

    // Fallbacks to empty arrays/objects if backend isn't ready
    const stats = statsData || { customers: 0, activePolicies: 0, premium: 0, settlementRate: 0 };
    const recentPolicies = policiesData || [];
    const pendingClaims = claimsData || [];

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
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Admin Dashboard</h1>
                    <p className="mt-1 text-gray-500">Welcome back, {user?.name || 'Administrator'}. Here is your operations overview.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" className="gap-2"><FiPieChart size={16} /> Reports</Button>
                    <Button variant="primary" className="gap-2"><FiPlus size={16} /> New Policy</Button>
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
                                <FiUsers size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Total Customers</p>
                                <h3 className="text-2xl font-bold text-gray-900">{statsLoading ? '...' : stats.customers}</h3>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                    <Card hover>
                        <CardBody className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600">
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
                            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                <FiDollarSign size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Premium Collected</p>
                                <h3 className="text-2xl font-bold text-gray-900">₹{statsLoading ? '...' : stats.premium}</h3>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <Card hover>
                        <CardBody className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                                <FiActivity size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Settlement Rate</p>
                                <h3 className="text-2xl font-bold text-gray-900">{statsLoading ? '...' : stats.settlementRate}%</h3>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Takes up 2/3 */}
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader 
                            title="Recent Policies" 
                            action={<Button variant="ghost" size="sm">View All</Button>} 
                        />
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-gray-500 uppercase bg-gray-50/50">
                                    <tr>
                                        <th className="px-6 py-4 font-medium">Policy ID</th>
                                        <th className="px-6 py-4 font-medium">Customer</th>
                                        <th className="px-6 py-4 font-medium">Type</th>
                                        <th className="px-6 py-4 font-medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {recentPolicies.length > 0 ? recentPolicies.map((policy) => (
                                        <tr key={policy.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">{policy.id}</td>
                                            <td className="px-6 py-4 text-gray-600">{policy.customerName}</td>
                                            <td className="px-6 py-4 text-gray-600">{policy.type}</td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    {policy.status}
                                                </span>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                                                No recent policies found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>

                {/* Right Column - Takes up 1/3 */}
                <div className="space-y-8">
                    <Card>
                        <CardHeader 
                            title="Pending Claims" 
                            action={<span className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{pendingClaims.length} New</span>}
                        />
                        <div className="divide-y divide-gray-100">
                            {pendingClaims.length > 0 ? pendingClaims.map((claim) => (
                                <div key={claim.id} className="p-5 hover:bg-gray-50/50 transition-colors flex items-start justify-between gap-4">
                                    <div>
                                        <h4 className="font-semibold text-gray-900">{claim.id}</h4>
                                        <p className="text-sm text-gray-500 mt-1">₹{claim.amount} • {claim.type}</p>
                                    </div>
                                    <Button variant="outline" size="sm">Review</Button>
                                </div>
                            )) : (
                                <div className="p-8 text-center text-gray-500 text-sm">
                                    All caught up! No pending claims.
                                </div>
                            )}
                        </div>
                    </Card>

                    <Card>
                        <CardHeader title="Quick Actions" />
                        <CardBody className="grid grid-cols-2 gap-3">
                            <Button variant="secondary" className="flex-col gap-2 h-auto py-4">
                                <FiCheckSquare size={20} className="text-gray-600" />
                                <span className="text-xs">Process Claims</span>
                            </Button>
                            <Button variant="secondary" className="flex-col gap-2 h-auto py-4">
                                <FiUsers size={20} className="text-gray-600" />
                                <span className="text-xs">Manage Users</span>
                            </Button>
                            <Button variant="secondary" className="flex-col gap-2 h-auto py-4">
                                <FiPieChart size={20} className="text-gray-600" />
                                <span className="text-xs">Analytics</span>
                            </Button>
                            <Button variant="secondary" className="flex-col gap-2 h-auto py-4">
                                <FiSettings size={20} className="text-gray-600" />
                                <span className="text-xs">Settings</span>
                            </Button>
                        </CardBody>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
