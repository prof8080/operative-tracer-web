/*"""
Shared constants across the application
"""*/

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export const SEARCH_TYPES = {
    EMAIL: 'email',
    PHONE: 'phone',
    USERNAME: 'username',
    DOMAIN: 'domain',
    IP: 'ip',
} as const;

export const CASE_STATUS = {
    ACTIVE: 'active',
    COMPLETED: 'completed',
    ARCHIVED: 'archived',
} as const;

export const PRIORITY_LEVELS = {
    HIGH: 'high',
    MEDIUM: 'medium',
    LOW: 'low',
} as const;

export const REPORT_FORMATS = {
    PDF: 'PDF',
    DOCX: 'DOCX',
    HTML: 'HTML',
} as const;

export const MAP_CONFIG = {
    DEFAULT_CENTER: [24.7136, 46.6753] as [number, number],
    DEFAULT_ZOOM: 6,
    MAX_ZOOM: 18,
    MIN_ZOOM: 3,
};

export const COLORS = {
    PRIMARY: '#3b82f6',
    ACCENT: '#8b5cf6',
    SUCCESS: '#10b981',
    WARNING: '#f59e0b',
    DANGER: '#ef4444',
    INFO: '#06b6d4',
};
