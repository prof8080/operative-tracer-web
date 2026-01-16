import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Plus, Search, Filter, FolderOpen, Clock,
    CheckCircle, AlertCircle, Archive, Eye
} from 'lucide-react';

const CaseManager = ({ theme }) => {
    const [cases, setCases] = useState([
        {
            id: 1,
            title: 'عملية الصقر الأزرق',
            status: 'active',
            priority: 'high',
            targets: 5,
            evidence: 23,
            createdAt: '2026-01-10',
            lastUpdate: '2026-01-16',
            progress: 67
        },
        {
            id: 2,
            title: 'تحقيق الشبكة الرقمية',
            status: 'active',
            priority: 'medium',
            targets: 3,
            evidence: 15,
            createdAt: '2026-01-12',
            lastUpdate: '2026-01-16',
            progress: 45
        },
        {
            id: 3,
            title: 'قضية التتبع الجغرافي',
            status: 'completed',
            priority: 'low',
            targets: 2,
            evidence: 31,
            createdAt: '2025-12-20',
            lastUpdate: '2026-01-05',
            progress: 100
        }
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const getStatusIcon = (status) => {
        switch (status) {
            case 'active': return <AlertCircle className="status-icon active" />;
            case 'completed': return <CheckCircle className="status-icon completed" />;
            case 'archived': return <Archive className="status-icon archived" />;
            default: return <FolderOpen className="status-icon" />;
        }
    };

    const getPriorityClass = (priority) => {
        return `priority-badge ${priority}`;
    };

    const filteredCases = cases.filter(c => {
        const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'all' || c.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="case-manager">
            <header className="page-header">
                <div className="header-top">
                    <h1>إدارة القضايا</h1>
                    <button className="btn-primary">
                        <Plus size={18} />
                        <span>قضية جديدة</span>
                    </button>
                </div>

                <div className="header-controls">
                    <div className="search-box">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="البحث في القضايا..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="filter-group">
                        <Filter size={18} />
                        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                            <option value="all">جميع الحالات</option>
                            <option value="active">نشطة</option>
                            <option value="completed">مكتملة</option>
                            <option value="archived">مؤرشفة</option>
                        </select>
                    </div>
                </div>
            </header>

            <div className="cases-grid">
                {filteredCases.map(caseItem => (
                    <div key={caseItem.id} className="case-card">
                        <div className="case-header">
                            <div className="case-title-section">
                                {getStatusIcon(caseItem.status)}
                                <h3>{caseItem.title}</h3>
                            </div>
                            <span className={getPriorityClass(caseItem.priority)}>
                                {caseItem.priority === 'high' ? 'عالية' :
                                    caseItem.priority === 'medium' ? 'متوسطة' : 'منخفضة'}
                            </span>
                        </div>

                        <div className="case-stats">
                            <div className="stat">
                                <span className="stat-label">الأهداف</span>
                                <span className="stat-value">{caseItem.targets}</span>
                            </div>
                            <div className="stat">
                                <span className="stat-label">الأدلة</span>
                                <span className="stat-value">{caseItem.evidence}</span>
                            </div>
                            <div className="stat">
                                <span className="stat-label">التقدم</span>
                                <span className="stat-value">{caseItem.progress}%</span>
                            </div>
                        </div>

                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{ width: `${caseItem.progress}%` }}
                            ></div>
                        </div>

                        <div className="case-meta">
                            <div className="meta-item">
                                <Clock size={14} />
                                <span>آخر تحديث: {caseItem.lastUpdate}</span>
                            </div>
                        </div>

                        <div className="case-actions">
                            <Link to={`/case/${caseItem.id}`} className="btn-secondary">
                                <Eye size={16} />
                                <span>عرض التفاصيل</span>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {filteredCases.length === 0 && (
                <div className="empty-state">
                    <FolderOpen size={64} />
                    <h3>لا توجد قضايا</h3>
                    <p>لم يتم العثور على قضايا تطابق معايير البحث</p>
                </div>
            )}
        </div>
    );
};

export default CaseManager;
