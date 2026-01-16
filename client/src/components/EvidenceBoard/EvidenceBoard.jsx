import React from 'react';
import { Image, File, Link, Video } from 'lucide-react';

const EvidenceBoard = () => {
    const evidence = [
        { id: 1, type: 'image', title: 'صورة 1.jpg', date: '2026-01-16' },
        { id: 2, type: 'document', title: 'مستند.pdf', date: '2026-01-15' },
        { id: 3, type: 'link', title: 'رابط خارجي', date: '2026-01-14' },
        { id: 4, type: 'video', title: 'فيديو.mp4', date: '2026-01-13' },
    ];

    const getEvidenceIcon = (type) => {
        switch (type) {
            case 'image': return <Image size={24} />;
            case 'document': return <File size={24} />;
            case 'link': return <Link size={24} />;
            case 'video': return <Video size={24} />;
            default: return <File size={24} />;
        }
    };

    return (
        <div className="evidence-board">
            <h3>لوحة الأدلة</h3>
            <div className="evidence-grid">
                {evidence.map(item => (
                    <div key={item.id} className={`evidence-card ${item.type}`}>
                        <div className="evidence-icon">
                            {getEvidenceIcon(item.type)}
                        </div>
                        <div className="evidence-info">
                            <h4>{item.title}</h4>
                            <span>{item.date}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EvidenceBoard;
