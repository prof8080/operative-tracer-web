"""
Reports API Routes
Handles report generation and management
"""

from flask import Blueprint, request, jsonify, send_file
from datetime import datetime
import json

bp = Blueprint('reports', __name__)

# In-memory storage for demo
reports_db = []

@bp.route('/generate', methods=['POST'])
def generate_report():
    """Generate a new report"""
    data = request.get_json()
    
    report = {
        'id': len(reports_db) + 1,
        'title': data.get('title', 'Untitled Report'),
        'type': data.get('type', 'investigation'),
        'case_id': data.get('case_id'),
        'created_at': datetime.now().isoformat(),
        'created_by': data.get('created_by', 'System'),
        'status': 'completed',
        'format': data.get('format', 'PDF'),
        'size': '2.4 MB',
        'content': data.get('content', {}),
        'metadata': {
            'targets': data.get('targets', []),
            'evidence_count': data.get('evidence_count', 0),
            'date_range': data.get('date_range', {})
        }
    }
    
    reports_db.append(report)
    
    return jsonify(report), 201

@bp.route('/list', methods=['GET'])
def list_reports():
    """List all reports"""
    # Support filtering
    report_type = request.args.get('type')
    case_id = request.args.get('case_id')
    
    filtered_reports = reports_db
    
    if report_type:
        filtered_reports = [r for r in filtered_reports if r['type'] == report_type]
    
    if case_id:
        filtered_reports = [r for r in filtered_reports if r.get('case_id') == case_id]
    
    return jsonify({
        'reports': filtered_reports,
        'count': len(filtered_reports)
    }), 200

@bp.route('/<int:report_id>', methods=['GET'])
def get_report(report_id):
    """Get specific report"""
    report = next((r for r in reports_db if r['id'] == report_id), None)
    
    if not report:
        return jsonify({'error': 'Report not found'}), 404
    
    return jsonify(report), 200

@bp.route('/<int:report_id>/download', methods=['GET'])
def download_report(report_id):
    """Download report file"""
    report = next((r for r in reports_db if r['id'] == report_id), None)
    
    if not report:
        return jsonify({'error': 'Report not found'}), 404
    
    # In production, this would return the actual file
    return jsonify({
        'message': 'Download would start here',
        'report_id': report_id,
        'filename': f'report_{report_id}.pdf'
    }), 200

@bp.route('/<int:report_id>', methods=['DELETE'])
def delete_report(report_id):
    """Delete a report"""
    global reports_db
    
    report = next((r for r in reports_db if r['id'] == report_id), None)
    
    if not report:
        return jsonify({'error': 'Report not found'}), 404
    
    reports_db = [r for r in reports_db if r['id'] != report_id]
    
    return jsonify({'message': 'Report deleted successfully'}), 200

@bp.route('/templates', methods=['GET'])
def get_templates():
    """Get available report templates"""
    templates = [
        {
            'id': 1,
            'name': 'Investigation Report',
            'description': 'Comprehensive investigation report template',
            'sections': ['Summary', 'Evidence', 'Timeline', 'Conclusions']
        },
        {
            'id': 2,
            'name': 'OSINT Analysis',
            'description': 'Open-source intelligence analysis template',
            'sections': ['Sources', 'Findings', 'Verification', 'Recommendations']
        },
        {
            'id': 3,
            'name': 'Tracking Report',
            'description': 'Location and activity tracking report',
            'sections': ['Targets', 'Locations', 'Timeline', 'Patterns']
        }
    ]
    
    return jsonify({'templates': templates}), 200
