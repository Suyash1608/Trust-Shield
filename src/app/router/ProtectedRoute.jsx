import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthContext';
import { CONFIG } from '@/app/config';

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, token, isLoading } = useAuth();

    if (isLoading) {
        return <div className="loading-screen">Loading...</div>; // You can style this better
    }

    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to their respective dashboard if they don't have access to this route
        const redirectPath = user.role === CONFIG.ROLES.ADMIN 
            ? CONFIG.ENDPOINTS.ADMIN.DASHBOARD 
            : CONFIG.ENDPOINTS.USER.DASHBOARD;
        return <Navigate to={redirectPath} replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
