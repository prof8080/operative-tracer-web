"""
OSINT API Routes
Handles open-source intelligence gathering operations
"""

from flask import Blueprint, request, jsonify
import re

bp = Blueprint('osint', __name__)

@bp.route('/search', methods=['POST'])
def search():
    """
    Perform OSINT search based on type and query
    """
    data = request.get_json()
    search_type = data.get('type')
    query = data.get('query')
    
    if not search_type or not query:
        return jsonify({'error': 'Missing required parameters'}), 400
    
    # Validate input based on type
    if search_type == 'email':
        if not is_valid_email(query):
            return jsonify({'error': 'Invalid email format'}), 400
        results = search_email(query)
    
    elif search_type == 'phone':
        results = search_phone(query)
    
    elif search_type == 'username':
        results = search_username(query)
    
    elif search_type == 'domain':
        results = search_domain(query)
    
    elif search_type == 'ip':
        if not is_valid_ip(query):
            return jsonify({'error': 'Invalid IP address'}), 400
        results = search_ip(query)
    
    else:
        return jsonify({'error': 'Invalid search type'}), 400
    
    return jsonify(results), 200

def is_valid_email(email):
    """Validate email format"""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def is_valid_ip(ip):
    """Validate IP address format"""
    pattern = r'^(\d{1,3}\.){3}\d{1,3}$'
    if not re.match(pattern, ip):
        return False
    parts = ip.split('.')
    return all(0 <= int(part) <= 255 for part in parts)

def search_email(email):
    """Search for email-related information"""
    # This is a placeholder - implement actual OSINT logic
    return {
        'type': 'email',
        'query': email,
        'found': True,
        'data': {
            'email': email,
            'breaches': ['Breach 2023', 'Breach 2022'],
            'social_profiles': [
                {'platform': 'LinkedIn', 'url': f'https://linkedin.com/in/{email.split("@")[0]}'},
                {'platform': 'GitHub', 'url': f'https://github.com/{email.split("@")[0]}'}
            ],
            'domain_info': {
                'domain': email.split('@')[1],
                'mx_records': True,
                'spf': True
            }
        }
    }

def search_phone(phone):
    """Search for phone number information"""
    return {
        'type': 'phone',
        'query': phone,
        'found': True,
        'data': {
            'number': phone,
            'country': 'Saudi Arabia',
            'carrier': 'STC',
            'type': 'Mobile',
            'valid': True
        }
    }

def search_username(username):
    """Search for username across platforms"""
    return {
        'type': 'username',
        'query': username,
        'found': True,
        'data': {
            'username': username,
            'platforms': [
                {'name': 'Twitter', 'exists': True, 'url': f'https://twitter.com/{username}'},
                {'name': 'Instagram', 'exists': True, 'url': f'https://instagram.com/{username}'},
                {'name': 'GitHub', 'exists': False, 'url': None},
                {'name': 'Reddit', 'exists': True, 'url': f'https://reddit.com/u/{username}'}
            ]
        }
    }

def search_domain(domain):
    """Search for domain information"""
    return {
        'type': 'domain',
        'query': domain,
        'found': True,
        'data': {
            'domain': domain,
            'registrar': 'GoDaddy',
            'created': '2020-01-15',
            'expires': '2026-01-15',
            'nameservers': ['ns1.example.com', 'ns2.example.com'],
            'ssl': True,
            'technologies': ['React', 'Node.js', 'Cloudflare']
        }
    }

def search_ip(ip):
    """Search for IP address information"""
    return {
        'type': 'ip',
        'query': ip,
        'found': True,
        'data': {
            'ip': ip,
            'location': {
                'country': 'Saudi Arabia',
                'city': 'Riyadh',
                'latitude': 24.7136,
                'longitude': 46.6753
            },
            'isp': 'Saudi Telecom Company',
            'organization': 'STC',
            'timezone': 'Asia/Riyadh',
            'threat_level': 'low'
        }
    }

@bp.route('/analyze', methods=['POST'])
def analyze():
    """Analyze collected data"""
    data = request.get_json()
    
    return jsonify({
        'status': 'analyzed',
        'confidence': 0.85,
        'insights': [
            'Multiple social media accounts found',
            'Email appears in 2 data breaches',
            'Location matches IP geolocation'
        ]
    }), 200
