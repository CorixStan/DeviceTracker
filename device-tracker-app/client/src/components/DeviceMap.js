import React, { useState, useEffect } from 'react';
import './DeviceMap.css';

const DeviceMap = ({ devices, selectedDevice }) => {
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Harita yükleme simülasyonu
    const timer = setTimeout(() => {
      setMapLoaded(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const getDeviceIcon = (type) => {
    switch (type) {
      case 'phone': return '📱';
      case 'laptop': return '💻';
      case 'tablet': return '📱';
      case 'watch': return '⌚';
      default: return '📱';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return '#4CAF50';
      case 'offline': return '#F44336';
      case 'low-battery': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  return (
    <div className="device-map">
      <h2>Harita Görünümü</h2>
      <div className="map-container">
        {!mapLoaded ? (
          <div className="map-loading">
            <div className="loading-spinner"></div>
            <p>Harita yükleniyor...</p>
          </div>
        ) : (
          <div className="map-placeholder">
            <div className="map-info">
              <p>🗺️ Harita burada görünecek</p>
              <p>Google Maps veya OpenStreetMap entegrasyonu</p>
            </div>
            
            {/* Cihaz konumları için mock görsel */}
            <div className="device-markers">
              {devices.map(device => (
                <div 
                  key={device.id}
                  className={`device-marker ${selectedDevice?.id === device.id ? 'selected' : ''}`}
                  style={{
                    left: `${30 + (device.id * 20)}%`,
                    top: `${40 + (device.id * 15)}%`,
                    backgroundColor: getStatusColor(device.status)
                  }}
                  title={`${device.name} - ${device.battery}% batarya`}
                >
                  <span className="marker-icon">{getDeviceIcon(device.type)}</span>
                  <div className="marker-pulse"></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {selectedDevice && (
        <div className="selected-device-info">
          <h3>{selectedDevice.name}</h3>
          <p>Konum: {selectedDevice.location.lat.toFixed(4)}, {selectedDevice.location.lng.toFixed(4)}</p>
          <p>Batarya: {selectedDevice.battery}%</p>
          <p>Durum: {selectedDevice.status}</p>
        </div>
      )}
    </div>
  );
};

export default DeviceMap;
