import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
    User, MapPin, Globe, Mail, Phone, Calendar,
    Image, FileText, Link as LinkIcon, Activity
} from 'lucide-react';

const TargetProfile = ({ theme }) => {
    const { id } = useParams();
    const [target, setTarget] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        // Simulate API call
        setTarget({
            id: id,
            name: 'الهدف التجريبي',
            email: 'target@example.com',
            phone: '+966 XX XXX XXXX',
            location: 'الرياض، المملكة العربية السعودية',
            lastSeen: '2026-01-16 23:45',
            socialProfiles: [
                { platform: 'Twitter', url: 'https://twitter.com/example', followers: 1234 },
                { platform: 'LinkedIn', url: 'https://linkedin.com/in/example', connections: 567 },
            ],
            metadata: {
                ipAddress: '192.168.1.1',
                userAgent: 'Mozilla/5.0...',
                timezone: 'Asia/Riyadh'
            },
            timeline: [
                { date: '2026-01-16', event: 'نشاط على تويتر', type: 'social' },
                { date: '2026-01-15', event: 'تسجيل دخول من موقع جديد', type: 'location' },
                { date: '2026-01-14', event: 'تحديث الملف الشخصي', type: 'profile' },
            ]
        });
    }, [id]);

    if (!target) {
        return <div className="loading">جاري التحميل...</div>;
    }

    return (
        <div className="target-profile">
            <div className="profile-header">
                <div className="profile-avatar">
                    <User size={64} />
                </div>
                <div className="profile-info">
                    <h1>{target.name}</h1>
                    <div className="profile-meta">
                        <span className="meta-item">
                            <MapPin size={16} />
                            {target.location}
                        </span>
                        <span className="meta-item">
                            <Activity size={16} />
                            آخر ظهور: {target.lastSeen}
                        </span>
                    </div>
                </div>
            </div>

            <div className="profile-tabs">
                <button
                    className={activeTab === 'overview' ? 'active' : ''}
                    onClick={() => setActiveTab('overview')}
                >
                    نظرة عامة
                </button>
                <button
                    className={activeTab === 'social' ? 'active' : ''}
                    onClick={() => setActiveTab('social')}
                >
                    الحسابات الاجتماعية
                </button>
                <button
                    className={activeTab === 'timeline' ? 'active' : ''}
                    onClick={() => setActiveTab('timeline')}
                >
                    الجدول الزمني
                </button>
                <button
                    className={activeTab === 'metadata' ? 'active' : ''}
                    onClick={() => setActiveTab('metadata')}
                >
                    البيانات الوصفية
                </button>
            </div>

            <div className="profile-content">
                {activeTab === 'overview' && (
                    <div className="overview-section">
                        <div className="info-grid">
                            <div className="info-card">
                                <Mail className="info-icon" />
                                <div>
                                    <label>البريد الإلكتروني</label>
                                    <p>{target.email}</p>
                                </div>
                            </div>
                            <div className="info-card">
                                <Phone className="info-icon" />
                                <div>
                                    <label>رقم الهاتف</label>
                                    <p>{target.phone}</p>
                                </div>
                            </div>
                            <div className="info-card">
                                <MapPin className="info-icon" />
                                <div>
                                    <label>الموقع</label>
                                    <p>{target.location}</p>
                                </div>
                            </div>
                            <div className="info-card">
                                <Globe className="info-icon" />
                                <div>
                                    <label>المنطقة الزمنية</label>
                                    <p>{target.metadata.timezone}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'social' && (
                    <div className="social-section">
                        {target.socialProfiles.map((profile, index) => (
                            <div key={index} className="social-card">
                                <div className="social-header">
                                    <Globe size={24} />
                                    <h3>{profile.platform}</h3>
                                </div>
                                <a href={profile.url} target="_blank" rel="noopener noreferrer">
                                    {profile.url}
                                </a>
                                <div className="social-stats">
                                    <span>
                                        {profile.followers ? `${profile.followers} متابع` :
                                            `${profile.connections} اتصال`}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'timeline' && (
                    <div className="timeline-section">
                        {target.timeline.map((event, index) => (
                            <div key={index} className="timeline-item">
                                <div className="timeline-marker"></div>
                                <div className="timeline-content">
                                    <div className="timeline-date">{event.date}</div>
                                    <div className="timeline-event">{event.event}</div>
                                    <span className={`event-type ${event.type}`}>{event.type}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'metadata' && (
                    <div className="metadata-section">
                        <div className="metadata-grid">
                            <div className="metadata-item">
                                <label>عنوان IP</label>
                                <code>{target.metadata.ipAddress}</code>
                            </div>
                            <div className="metadata-item">
                                <label>User Agent</label>
                                <code>{target.metadata.userAgent}</code>
                            </div>
                            <div className="metadata-item">
                                <label>المنطقة الزمنية</label>
                                <code>{target.metadata.timezone}</code>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TargetProfile;
