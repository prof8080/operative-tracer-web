import React, { useState } from 'react';
import { Download, FileText, Calendar, Filter, Eye } from 'lucide-react';

const Reports = ({ theme }) => {
    const [reports] = useState([
        {
            id: 1,
            title: 'تقرير عملية الصقر الأزرق',
            type: 'investigation',
            date: '2026-01-16',
            size: '2.4 MB',
            format: 'PDF',
            status: 'completed'
        },
        {
            id: 2,
            title: 'تحليل البيانات الوصفية - يناير',
            type: 'analysis',
            date: '2026-01-15',
            size: '1.8 MB',
            format: 'PDF',
            status: 'completed'
        },
        {
            id: 3,
            title: 'تقرير التتبع الجغرافي',
            type: 'tracking',
            date: '2026-01-14',
            size: '3.1 MB',
            format: 'PDF',
            status: 'completed'
        }
    ]);

    return (
        <div className="reports-page">
            <header className="page-header">
                <h1>التقارير</h1>
                <button className="btn-primary">
                    <FileText size={18} />
                    <span>تقرير جديد</span>
                </button>
            </header>

            <div className="reports-list">
                {reports.map(report => (
                    <div key={report.id} className="report-card">
                        <div className="report-icon">
                            <FileText size={32} />
                        </div>
                        <div className="report-info">
                            <h3>{report.title}</h3>
                            <div className="report-meta">
                                <span className="meta-badge">{report.type}</span>
                                <span className="meta-item">
                                    <Calendar size={14} />
                                    {report.date}
                                </span>
                                <span className="meta-item">{report.size}</span>
                                <span className="meta-item">{report.format}</span>
                            </div>
                        </div>
                        <div className="report-actions">
                            <button className="btn-icon" title="معاينة">
                                <Eye size={18} />
                            </button>
                            <button className="btn-icon" title="تحميل">
                                <Download size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Reports;
