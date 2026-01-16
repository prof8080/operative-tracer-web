import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapVisualizer = ({ fullscreen = false }) => {
    const [markers, setMarkers] = useState([
        { id: 1, position: [24.7136, 46.6753], title: 'الرياض', type: 'target', info: 'الهدف #47' },
        { id: 2, position: [21.4858, 39.1925], title: 'جدة', type: 'activity', info: 'نشاط حديث' },
        { id: 3, position: [26.4207, 50.0888], title: 'الدمام', type: 'location', info: 'موقع مرصود' },
    ]);

    const getMarkerColor = (type) => {
        switch (type) {
            case 'target': return '#ef4444';
            case 'activity': return '#f59e0b';
            case 'location': return '#3b82f6';
            default: return '#6b7280';
        }
    };

    return (
        <div className={`map-visualizer ${fullscreen ? 'fullscreen' : ''}`}>
            <MapContainer
                center={[24.7136, 46.6753]}
                zoom={6}
                style={{ height: '100%', width: '100%' }}
                className="leaflet-map"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {markers.map(marker => (
                    <React.Fragment key={marker.id}>
                        <Circle
                            center={marker.position}
                            radius={50000}
                            pathOptions={{
                                color: getMarkerColor(marker.type),
                                fillColor: getMarkerColor(marker.type),
                                fillOpacity: 0.2
                            }}
                        />
                        <Marker position={marker.position}>
                            <Popup>
                                <div className="map-popup">
                                    <h4>{marker.title}</h4>
                                    <p>{marker.info}</p>
                                    <span className={`marker-type ${marker.type}`}>{marker.type}</span>
                                </div>
                            </Popup>
                        </Marker>
                    </React.Fragment>
                ))}
            </MapContainer>

            <div className="map-legend">
                <div className="legend-item">
                    <span className="legend-dot target"></span>
                    <span>أهداف</span>
                </div>
                <div className="legend-item">
                    <span className="legend-dot activity"></span>
                    <span>نشاط</span>
                </div>
                <div className="legend-item">
                    <span className="legend-dot location"></span>
                    <span>مواقع</span>
                </div>
            </div>
        </div>
    );
};

export default MapVisualizer;
