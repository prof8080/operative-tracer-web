import React, { useState } from 'react';
import { Search, Globe, Mail, Phone, User, MapPin, Loader } from 'lucide-react';
import axios from 'axios';

const OsintScanner = () => {
    const [searchType, setSearchType] = useState('email');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState(null);

    const handleSearch = async () => {
        if (!searchQuery.trim()) return;

        setLoading(true);
        try {
            const response = await axios.post('/api/osint/search', {
                type: searchType,
                query: searchQuery
            });
            setResults(response.data);
        } catch (error) {
            console.error('Search error:', error);
            setResults({ error: 'فشل البحث. حاول مرة أخرى.' });
        } finally {
            setLoading(false);
        }
    };

    const getSearchIcon = () => {
        switch (searchType) {
            case 'email': return <Mail size={20} />;
            case 'phone': return <Phone size={20} />;
            case 'username': return <User size={20} />;
            case 'domain': return <Globe size={20} />;
            case 'ip': return <MapPin size={20} />;
            default: return <Search size={20} />;
        }
    };

    return (
        <div className="osint-scanner">
            <div className="scanner-header">
                <h2>محرك البحث الاستخباراتي</h2>
                <p>ابحث عن معلومات مفتوحة المصدر</p>
            </div>

            <div className="search-controls">
                <div className="search-type-selector">
                    <button
                        className={searchType === 'email' ? 'active' : ''}
                        onClick={() => setSearchType('email')}
                    >
                        <Mail size={18} />
                        <span>بريد إلكتروني</span>
                    </button>
                    <button
                        className={searchType === 'phone' ? 'active' : ''}
                        onClick={() => setSearchType('phone')}
                    >
                        <Phone size={18} />
                        <span>هاتف</span>
                    </button>
                    <button
                        className={searchType === 'username' ? 'active' : ''}
                        onClick={() => setSearchType('username')}
                    >
                        <User size={18} />
                        <span>اسم مستخدم</span>
                    </button>
                    <button
                        className={searchType === 'domain' ? 'active' : ''}
                        onClick={() => setSearchType('domain')}
                    >
                        <Globe size={18} />
                        <span>نطاق</span>
                    </button>
                    <button
                        className={searchType === 'ip' ? 'active' : ''}
                        onClick={() => setSearchType('ip')}
                    >
                        <MapPin size={18} />
                        <span>عنوان IP</span>
                    </button>
                </div>

                <div className="search-input-group">
                    <div className="search-input-wrapper">
                        {getSearchIcon()}
                        <input
                            type="text"
                            placeholder={`أدخل ${searchType === 'email' ? 'البريد الإلكتروني' :
                                searchType === 'phone' ? 'رقم الهاتف' :
                                    searchType === 'username' ? 'اسم المستخدم' :
                                        searchType === 'domain' ? 'النطاق' : 'عنوان IP'}...`}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        />
                    </div>
                    <button
                        className="btn-search"
                        onClick={handleSearch}
                        disabled={loading}
                    >
                        {loading ? <Loader className="spinner" size={20} /> : <Search size={20} />}
                        <span>{loading ? 'جاري البحث...' : 'بحث'}</span>
                    </button>
                </div>
            </div>

            {results && (
                <div className="search-results">
                    {results.error ? (
                        <div className="error-message">{results.error}</div>
                    ) : (
                        <div className="results-grid">
                            <div className="result-card">
                                <h3>النتائج</h3>
                                <pre>{JSON.stringify(results, null, 2)}</pre>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {!results && !loading && (
                <div className="empty-state">
                    <Search size={64} className="empty-icon" />
                    <h3>ابدأ البحث</h3>
                    <p>اختر نوع البحث وأدخل البيانات للحصول على معلومات استخباراتية</p>
                </div>
            )}
        </div>
    );
};

export default OsintScanner;
