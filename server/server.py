"""
Operative Tracer - Server Configuration
Python Backend for OSINT Platform
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_socketio import SocketIO, emit
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key-change-in-production')
app.config['DEBUG'] = os.getenv('DEBUG', 'True') == 'True'

# Enable CORS
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Initialize SocketIO for real-time features
socketio = SocketIO(app, cors_allowed_origins="*")

# Import routes
from api.routes.osint import bp as osint_bp
from api.routes.tracker import bp as tracker_bp
from api.routes.reports import bp as reports_bp

# Register blueprints
app.register_blueprint(osint_bp, url_prefix='/api/osint')
app.register_blueprint(tracker_bp, url_prefix='/api/tracker')
app.register_blueprint(reports_bp, url_prefix='/api/reports')

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'Operative Tracer API',
        'version': '1.0.0'
    })

@app.route('/api/status', methods=['GET'])
def status():
    """System status endpoint"""
    return jsonify({
        'server': 'online',
        'database': 'connected',
        'services': {
            'osint': 'active',
            'tracker': 'active',
            'reports': 'active'
        }
    })

# WebSocket events
@socketio.on('connect')
def handle_connect():
    """Handle client connection"""
    print('Client connected')
    emit('connection_response', {'status': 'connected'})

@socketio.on('disconnect')
def handle_disconnect():
    """Handle client disconnection"""
    print('Client disconnected')

@socketio.on('subscribe_updates')
def handle_subscribe(data):
    """Subscribe to real-time updates"""
    print(f'Client subscribed to: {data.get("channel")}')
    emit('subscription_confirmed', {'channel': data.get('channel')})

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    socketio.run(app, host='0.0.0.0', port=port, debug=app.config['DEBUG'], allow_unsafe_werkzeug=True)
