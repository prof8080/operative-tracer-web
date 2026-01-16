import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Search, Target, MapPin, FileText, Activity,
    Moon, Sun, Shield, TrendingUp, Users, Database
} from 'lucide-react';
import OsintScanner from '@components/OsintScanner/OsintScanner';
import LiveTracker from '@components/LiveTracker/LiveTracker';
import MapVisualizer from '@components/MapVisualizer/MapVisualizer';
import NetworkGraph from '@components/NetworkGraph/NetworkGraph';

const Dashboard = ({ onToggleTheme, theme }) => {
    const [activeModule, setActiveModule] = useState('overview');
    const [stats, setStats] = useState({
        activeCases: 12,
        targetsTracked: 47,
        dataPoints: 1523,
        successRate: 94.2
    });

    return (
        <div className="dashboard">
            {/* Navigation Header */}
            <header className="dashboard-header">
                <div className="header-content">
                    <div className="logo-section">
                        <Shield className="logo-icon" />
                        <h1>Operative Tracer</h1>
                        <span className="version">v1.0</span>
                    </div>

                    <nav className="main-nav">
                        <button
                            className={activeModule === 'overview' ? 'active' : ''}
                            onClick={() => setActiveModule('overview')}
                        >
                            <Activity size={18} />
                            <span>نظرة عامة</span>
                        </button>
                        <button
                            className={activeModule === 'osint' ? 'active' : ''}
                            onClick={() => setActiveModule('osint')}
                        >
                            <Search size={18} />
                            <span>OSINT</span>
                        </button>
                        <button
                            className={activeModule === 'tracker' ? 'active' : ''}
                            onClick={() => setActiveModule('tracker')}
                        >
                            <MapPin size={18} />
                            <span>التتبع</span>
                        </button>
                        <button
                            className={activeModule === 'network' ? 'active' : ''}
                            onClick={() => setActiveModule('network')}
                        >
                            <Users size={18} />
                            <span>الشبكة</span>
                        </button>
                        <Link to="/cases" className="nav-link">
                            <Database size={18} />
                            <span>القضايا</span>
                        </Link>
                        <Link to="/reports" className="nav-link">
                            <FileText size={18} />
                            <span>التقارير</span>
                        </Link>
                    </nav>

                    <button className="theme-toggle" onClick={onToggleTheme}>
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>
            </header>

            {/* Stats Overview */}
            <section className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon active-cases">
                        <Target />
                    </div>
                    <div className="stat-info">
                        <h3>{stats.activeCases}</h3>
                        <p>قضايا نشطة</p>
                    </div>
                    <div className="stat-trend positive">
                        <TrendingUp size={16} />
                        <span>+12%</span>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon targets">
                        <Users />
                    </div>
                    <div className="stat-info">
                        <h3>{stats.targetsTracked}</h3>
                        <p>أهداف متتبعة</p>
                    </div>
                    <div className="stat-trend positive">
                        <TrendingUp size={16} />
                        <span>+8%</span>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon data-points">
                        <Database />
                    </div>
                    <div className="stat-info">
                        <h3>{stats.dataPoints.toLocaleString()}</h3>
                        <p>نقاط بيانات</p>
                    </div>
                    <div className="stat-trend positive">
                        <TrendingUp size={16} />
                        <span>+24%</span>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon success">
                        <Activity />
                    </div>
                    <div className="stat-info">
                        <h3>{stats.successRate}%</h3>
                        <p>معدل النجاح</p>
                    </div>
                    <div className="stat-trend positive">
                        <TrendingUp size={16} />
                        <span>+2.1%</span>
                    </div>
                </div>
            </section>

            {/* Main Content Area */}
            <main className="dashboard-content">
                {activeModule === 'overview' && (
                    <div className="overview-grid">
                        <div className="overview-section">
                            <h2>الخريطة الحية</h2>
                            <MapVisualizer />
                        </div>
                        <div className="overview-section">
                            <h2>النشاط الأخير</h2>
                            <LiveTracker />
                        </div>
                    </div>
                )}

                {activeModule === 'osint' && (
                    <div className="module-container">
                        <OsintScanner />
                    </div>
                )}

                {activeModule === 'tracker' && (
                    <div className="module-container full-map">
                        <MapVisualizer fullscreen />
                    </div>
                )}

                {activeModule === 'network' && (
                    <div className="module-container">
                        <NetworkGraph />
                    </div>
                )}
            </main>

            {/* Status Bar */}
            <footer className="status-bar">
                <div className="status-item">
                    <div className="status-indicator online"></div>
                    <span>متصل</span>
                </div>
                <div className="status-item">
                    <span>آخر تحديث: {new Date().toLocaleTimeString('ar-EG')}</span>
                </div>
                <div className="status-item">
                    <span>الخادم: نشط</span>
                </div>
            </footer>
        </div>
    );
};

export default Dashboard;
