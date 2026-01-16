import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import Dashboard from '@pages/Dashboard';
import CaseManager from '@pages/CaseManager';
import TargetProfile from '@pages/TargetProfile';
import Reports from '@pages/Reports';

// Create a client for React Query
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            staleTime: 5 * 60 * 1000, // 5 minutes
        },
    },
});

function App() {
    const [theme, setTheme] = useState('dark');

    useEffect(() => {
        // Apply theme to document
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    return (
        <QueryClientProvider client={queryClient}>
            <Router>
                <div className="app" data-theme={theme}>
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/dashboard" element={<Dashboard onToggleTheme={toggleTheme} theme={theme} />} />
                        <Route path="/cases" element={<CaseManager theme={theme} />} />
                        <Route path="/target/:id" element={<TargetProfile theme={theme} />} />
                        <Route path="/reports" element={<Reports theme={theme} />} />
                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                </div>
            </Router>
        </QueryClientProvider>
    );
}

export default App;
