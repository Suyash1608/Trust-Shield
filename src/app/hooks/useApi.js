// src/hooks/useApi.js
import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api/api';

/**
 * A generic hook to handle API requests.
 * @param {string} endpoint - The API endpoint to call (e.g., '/quotes/health')
 * @param {object} options - Axios request options (method, params, data, etc.)
 * @param {boolean} immediate - Whether to execute the request immediately on mount
 * @returns {object} { data, loading, error, execute }
 */
const useApi = (endpoint, options = { method: 'GET' }, immediate = true) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(immediate);
    const [error, setError] = useState(null);

    const execute = useCallback(async (overrideOptions = {}) => {
        setLoading(true);
        setError(null);
        try {
            const config = {
                url: endpoint,
                ...options,
                ...overrideOptions,
            };
            const response = await api(config);
            setData(response.data.data || response.data);
            return response.data;
        } catch (err) {
            const errMsg = err.response?.data?.message || err.message || 'An error occurred';
            setError(errMsg);
            throw err;
        } finally {
            setLoading(false);
        }
    }, [endpoint, options]);

    useEffect(() => {
        if (immediate) {
            execute().catch(() => {}); // Catch handled in execute to prevent unhandled rejection
        }
    }, [execute, immediate]);

    return { data, loading, error, execute };
};

export default useApi;
