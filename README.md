# Operative Tracer Web

<div align="center">

![Operative Tracer](https://img.shields.io/badge/OSINT-Intelligence%20Platform-blue)
![Version](https://img.shields.io/badge/version-1.0.0-green)
![License](https://img.shields.io/badge/license-MIT-orange)

**Advanced Open-Source Intelligence Platform**

منصة استخبارات متقدمة للمصادر المفتوحة

</div>

## 🎯 Overview | نظرة عامة

Operative Tracer is a cutting-edge OSINT (Open-Source Intelligence) platform designed for professional investigators, security researchers, and intelligence analysts. Built with modern web technologies, it provides powerful tools for data gathering, analysis, and visualization.

منصة Operative Tracer هي منصة استخبارات حديثة مصممة للمحققين المحترفين وباحثي الأمن ومحللي الاستخبارات. مبنية بتقنيات ويب حديثة، توفر أدوات قوية لجمع البيانات وتحليلها وتصورها.

## ✨ Features | المميزات

### 🔍 OSINT Scanner
- Email intelligence gathering
- Phone number lookup
- Username search across platforms
- Domain information retrieval
- IP geolocation and analysis

### 📍 Live Tracking
- Real-time location monitoring
- Target activity tracking
- Geographic visualization
- Movement pattern analysis

### 🗺️ Interactive Maps
- Leaflet-powered mapping
- Multiple marker types
- Heat map visualization
- Custom overlays

### 🕸️ Network Graph
- Relationship visualization
- D3.js force-directed graphs
- Interactive node exploration
- Connection strength analysis

### 📊 Case Management
- Multi-case organization
- Evidence collection
- Progress tracking
- Priority management

### 📄 Report Generation
- Professional PDF reports
- Customizable templates
- Evidence compilation
- Timeline visualization

## 🚀 Quick Start | البدء السريع

### Prerequisites | المتطلبات

- Node.js 18+ and npm
- Python 3.9+
- Git

### Installation | التثبيت

```bash
# Clone the repository
git clone https://github.com/yourusername/operative-tracer-web.git
cd operative-tracer-web

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Start the development servers

# Terminal 1 - Client
cd client
npm run dev

# Terminal 2 - Server
cd server
python server.py
```

The application will be available at:
- Client: http://localhost:3000
- Server API: http://localhost:5000

## 🏗️ Project Structure | هيكل المشروع

```
operative-tracer-web/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── styles/        # SCSS styles
│   │   └── utils/         # Utilities
│   └── package.json
│
├── server/                # Python backend
│   ├── api/
│   │   └── routes/       # API endpoints
│   ├── core/             # Core logic
│   └── server.py
│
├── shared/               # Shared code
│   └── schemas/         # TypeScript definitions
│
└── docker/              # Docker configuration
    ├── docker-compose.yml
    └── nginx.conf
```

## 🛠️ Technology Stack | التقنيات المستخدمة

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Navigation
- **Leaflet** - Maps
- **D3.js** - Data visualization
- **Framer Motion** - Animations
- **SCSS** - Styling

### Backend
- **Flask** - Web framework
- **Flask-SocketIO** - Real-time communication
- **Flask-CORS** - Cross-origin support
- **Python-WHOIS** - Domain lookup
- **GeoIP2** - IP geolocation

## 📖 API Documentation | توثيق الواجهة البرمجية

### OSINT Endpoints

```http
POST /api/osint/search
Content-Type: application/json

{
  "type": "email",
  "query": "example@domain.com"
}
```

### Tracker Endpoints

```http
GET /api/tracker/targets
POST /api/tracker/location
GET /api/tracker/history/:targetId
```

### Reports Endpoints

```http
POST /api/reports/generate
GET /api/reports/list
GET /api/reports/:id/download
```

## 🔒 Security | الأمان

- Environment-based configuration
- Input validation and sanitization
- Rate limiting
- CORS protection
- Secure WebSocket connections

## 🎨 Themes | السمات

The platform supports both dark and light themes with smooth transitions:
- Dark theme (default) - Optimized for extended use
- Light theme - For daytime operations

## 📱 Responsive Design | التصميم المتجاوب

Fully responsive interface that works on:
- Desktop computers
- Tablets
- Mobile devices

## ⚠️ Legal Disclaimer | إخلاء المسؤولية القانونية

This tool is designed for **legal and ethical use only**. Users must:
- Comply with all applicable laws and regulations
- Obtain proper authorization before conducting investigations
- Respect privacy and data protection laws
- Use the tool responsibly and ethically

**Misuse of this tool may result in legal consequences.**

هذه الأداة مصممة **للاستخدام القانوني والأخلاقي فقط**. يجب على المستخدمين:
- الامتثال لجميع القوانين واللوائح المعمول بها
- الحصول على التفويض المناسب قبل إجراء التحقيقات
- احترام قوانين الخصوصية وحماية البيانات
- استخدام الأداة بمسؤولية وأخلاقية

## 🤝 Contributing | المساهمة

Contributions are welcome! Please read our contributing guidelines before submitting pull requests.

## 📄 License | الترخيص

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Contact | التواصل

For questions, support, or collaboration:
- Email: support@operativetracer.com
- Issues: GitHub Issues

---

<div align="center">

**Built with ❤️ for the security community**

صُنع بـ ❤️ لمجتمع الأمن السيبراني

</div>
