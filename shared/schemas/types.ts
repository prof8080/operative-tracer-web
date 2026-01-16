/**
 * Shared TypeScript type definitions
 */

export interface Target {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    location?: Location;
    lastSeen?: string;
    status: 'active' | 'inactive' | 'archived';
    metadata?: Record<string, any>;
}

export interface Location {
    latitude: number;
    longitude: number;
    accuracy?: number;
    timestamp: string;
    source?: string;
}

export interface Case {
    id: number;
    title: string;
    status: 'active' | 'completed' | 'archived';
    priority: 'high' | 'medium' | 'low';
    targets: number;
    evidence: number;
    createdAt: string;
    lastUpdate: string;
    progress: number;
}

export interface Report {
    id: number;
    title: string;
    type: 'investigation' | 'analysis' | 'tracking';
    date: string;
    size: string;
    format: 'PDF' | 'DOCX' | 'HTML';
    status: 'completed' | 'pending' | 'failed';
}

export interface OsintSearchRequest {
    type: 'email' | 'phone' | 'username' | 'domain' | 'ip';
    query: string;
}

export interface OsintSearchResult {
    type: string;
    query: string;
    found: boolean;
    data: any;
}

export interface Activity {
    id: number;
    type: 'location' | 'social' | 'network';
    user: string;
    action: string;
    location: string;
    timestamp: string;
}
