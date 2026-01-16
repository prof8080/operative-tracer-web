import React, { useEffect, useState } from 'react';
import { Activity, MapPin, User, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LiveTracker = () => {
    const [activities, setActivities] = useState([
        {
            id: 1,
            type: 'location',
            user: 'الهدف #47',
            action: 'تم رصد موقع جديد',
            location: 'الرياض',
            timestamp: new Date(Date.now() - 2 * 60000).toISOString()
        },
        {
            id: 2,
            type: 'social',
            user: 'الهدف #23',
            action: 'نشاط على تويتر',
            location: 'جدة',
            timestamp: new Date(Date.now() - 5 * 60000).toISOString()
        },
        {
            id: 3,
            type: 'network',
            user: 'الهدف #15',
            action: 'اتصال شبكة جديد',
            location: 'الدمام',
            timestamp: new Date(Date.now() - 8 * 60000).toISOString()
        }
    ]);

    const getActivityIcon = (type) => {
        switch (type) {
            case 'location': return <MapPin size={18} className="activity-icon location" />;
            case 'social': return <User size={18} className="activity-icon social" />;
            case 'network': return <Activity size={18} className="activity-icon network" />;
            default: return <Activity size={18} className="activity-icon" />;
        }
    };

    const formatTimestamp = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = Math.floor((now - date) / 60000); // minutes

        if (diff < 1) return 'الآن';
        if (diff < 60) return `منذ ${diff} دقيقة`;
        const hours = Math.floor(diff / 60);
        if (hours < 24) return `منذ ${hours} ساعة`;
        return date.toLocaleDateString('ar-EG');
    };

    return (
        <div className="live-tracker">
            <div className="tracker-header">
                <div className="pulse-indicator">
                    <span className="pulse"></span>
                    <span>مباشر</span>
                </div>
                <h3>النشاط الحي</h3>
            </div>

            <div className="activities-list">
                <AnimatePresence>
                    {activities.map((activity) => (
                        <motion.div
                            key={activity.id}
                            className="activity-item"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="activity-icon-wrapper">
                                {getActivityIcon(activity.type)}
                            </div>
                            <div className="activity-content">
                                <div className="activity-header">
                                    <span className="activity-user">{activity.user}</span>
                                    <span className="activity-time">
                                        <Clock size={12} />
                                        {formatTimestamp(activity.timestamp)}
                                    </span>
                                </div>
                                <p className="activity-action">{activity.action}</p>
                                <span className="activity-location">
                                    <MapPin size={12} />
                                    {activity.location}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default LiveTracker;
