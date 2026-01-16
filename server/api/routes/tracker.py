"""
Tracker API Routes
Handles location tracking and monitoring
"""

from flask import Blueprint, request, jsonify
from datetime import datetime

bp = Blueprint('tracker', __name__)

# In-memory storage for demo (use database in production)
tracked_targets = {}
location_history = []

@bp.route('/targets', methods=['GET'])
def get_targets():
    """Get all tracked targets"""
    return jsonify({
        'targets': list(tracked_targets.values()),
        'count': len(tracked_targets)
    }), 200

@bp.route('/target/<target_id>', methods=['GET'])
def get_target(target_id):
    """Get specific target information"""
    target = tracked_targets.get(target_id)
    
    if not target:
        return jsonify({'error': 'Target not found'}), 404
    
    return jsonify(target), 200

@bp.route('/target', methods=['POST'])
def add_target():
    """Add new target for tracking"""
    data = request.get_json()
    
    target_id = data.get('id')
    if not target_id:
        return jsonify({'error': 'Target ID required'}), 400
    
    target = {
        'id': target_id,
        'name': data.get('name', f'Target #{target_id}'),
        'status': 'active',
        'created_at': datetime.now().isoformat(),
        'last_seen': None,
        'location': None,
        'metadata': data.get('metadata', {})
    }
    
    tracked_targets[target_id] = target
    
    return jsonify(target), 201

@bp.route('/location', methods=['POST'])
def update_location():
    """Update target location"""
    data = request.get_json()
    
    target_id = data.get('target_id')
    if not target_id or target_id not in tracked_targets:
        return jsonify({'error': 'Invalid target ID'}), 400
    
    location = {
        'target_id': target_id,
        'latitude': data.get('latitude'),
        'longitude': data.get('longitude'),
        'accuracy': data.get('accuracy', 0),
        'timestamp': datetime.now().isoformat(),
        'source': data.get('source', 'manual')
    }
    
    # Update target
    tracked_targets[target_id]['location'] = location
    tracked_targets[target_id]['last_seen'] = location['timestamp']
    
    # Add to history
    location_history.append(location)
    
    return jsonify({
        'status': 'updated',
        'location': location
    }), 200

@bp.route('/history/<target_id>', methods=['GET'])
def get_location_history(target_id):
    """Get location history for target"""
    target_locations = [
        loc for loc in location_history 
        if loc['target_id'] == target_id
    ]
    
    return jsonify({
        'target_id': target_id,
        'locations': target_locations,
        'count': len(target_locations)
    }), 200

@bp.route('/activity', methods=['GET'])
def get_recent_activity():
    """Get recent tracking activity"""
    recent = location_history[-10:] if len(location_history) > 10 else location_history
    
    return jsonify({
        'activities': recent,
        'count': len(recent)
    }), 200
