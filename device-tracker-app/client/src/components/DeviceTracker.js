import React, { useState, useEffect } from 'react';
import './DeviceTracker.css';

const DeviceTracker = () => {
  const [devices, setDevices] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [location, setLocation] = useState(null);
  const [isTracking, setIsTracking] = useState(false);

  // Mock cihazlar - gerçek uygulamada API'den gelecek
  const mockDevices = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      type: "phone",
      battery: 85,
      lastSeen: new Date().toISOString(),
      status: "online",
      location: { lat: 41.0082, lng: 28.9784, address: "İstanbul, Türkiye" },
      model: "iPhone 15 Pro",
      os: "iOS 17.0"
    },
    {
      id: 2,
      name: "MacBook Pro",
      type: "laptop",
      battery: 67,
      lastSeen: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      status: "online",
      location: { lat: 41.0151, lng: 28.9795, address: "Beşiktaş, İstanbul" },
      model: "MacBook Pro 14-inch",
      os: "macOS Sonoma"
    },
    {
      id: 3,
      name: "iPad Air",
      type: "tablet",
      battery: 92,
      lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      status: "offline",
      location: { lat: 41.0251, lng: 28.9895, address: "Kadıköy, İstanbul" },
      model: "iPad Air 5th Gen",
      os: "iPadOS 17.0"
    }
  ];

  useEffect(() => {
    setDevices(mockDevices);
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            address: "Mevcut Konum"
          };
          setLocation(newLocation);
        },
        (error) => {
          console.error("Konum alınamadı:", error);
          alert("Konum izni verilmedi veya konum alınamadı.");
        }
      );
    } else {
      alert("Bu tarayıcı konum servislerini desteklemiyor.");
    }
  };

  const startTracking = () => {
    setIsTracking(true);
    getCurrentLocation();
    
    // Gerçek zamanlı konum takibi simülasyonu
    const interval = setInterval(() => {
      if (isTracking) {
        getCurrentLocation();
      }
    }, 30000); // 30 saniyede bir güncelle

    return () => clearInterval(interval);
  };

  const stopTracking = () => {
    setIsTracking(false);
  };

  const findDevice = (deviceId) => {
    const device = devices.find(d => d.id === deviceId);
    if (device) {
      setSelectedDevice(device);
      // Gerçek uygulamada burada cihaz bulma komutu gönderilecek
      alert(`${device.name} bulunuyor...`);
    }
  };

  const lockDevice = (deviceId) => {
    const device = devices.find(d => d.id === deviceId);
    if (device) {
      // Gerçek uygulamada burada cihaz kilitleme komutu gönderilecek
      alert(`${device.name} kilitleniyor...`);
    }
  };

  const wipeDevice = (deviceId) => {
    const device = devices.find(d => d.id === deviceId);
    if (device) {
      const confirm = window.confirm(`${device.name} cihazındaki tüm veriler silinecek. Emin misiniz?`);
      if (confirm) {
        alert(`${device.name} verileri siliniyor...`);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return '#4CAF50';
      case 'offline': return '#F44336';
      default: return '#FF9800';
    }
  };

  const getBatteryColor = (battery) => {
    if (battery > 50) return '#4CAF50';
    if (battery > 20) return '#FF9800';
    return '#F44336';
  };

  return (
    <div className="device-tracker">
      <div className="tracker-header">
        <h1>📱 DeviceTracker</h1>
        <div className="tracker-controls">
          <button 
            className={`track-btn ${isTracking ? 'active' : ''}`}
            onClick={isTracking ? stopTracking : startTracking}
          >
            {isTracking ? '⏹️ Takibi Durdur' : '▶️ Takibi Başlat'}
          </button>
          {location && (
            <div className="current-location">
              📍 Konum: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
            </div>
          )}
        </div>
      </div>

      <div className="tracker-content">
        <div className="devices-list">
          <h2>🔍 Cihazlarım</h2>
          <div className="devices-grid">
            {devices.map(device => (
              <div key={device.id} className="device-card">
                <div className="device-header">
                  <div className="device-icon">
                    {device.type === 'phone' ? '📱' : 
                     device.type === 'laptop' ? '💻' : 
                     device.type === 'tablet' ? '📱' : '📱'}
                  </div>
                  <div className="device-info">
                    <h3>{device.name}</h3>
                    <p>{device.model}</p>
                  </div>
                  <div 
                    className="status-indicator"
                    style={{ backgroundColor: getStatusColor(device.status) }}
                  ></div>
                </div>

                <div className="device-details">
                  <div className="detail-item">
                    <span className="label">Durum:</span>
                    <span className="value">{device.status === 'online' ? 'Çevrimiçi' : 'Çevrimdışı'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Batarya:</span>
                    <span 
                      className="value"
                      style={{ color: getBatteryColor(device.battery) }}
                    >
                      {device.battery}%
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Son Görülme:</span>
                    <span className="value">
                      {new Date(device.lastSeen).toLocaleString('tr-TR')}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Konum:</span>
                    <span className="value">{device.location.address}</span>
                  </div>
                </div>

                <div className="device-actions">
                  <button 
                    className="action-btn find"
                    onClick={() => findDevice(device.id)}
                  >
                    🔍 Bul
                  </button>
                  <button 
                    className="action-btn lock"
                    onClick={() => lockDevice(device.id)}
                  >
                    🔒 Kilitle
                  </button>
                  <button 
                    className="action-btn wipe"
                    onClick={() => wipeDevice(device.id)}
                  >
                    🗑️ Temizle
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="map-section">
          <h2>🗺️ Konum Haritası</h2>
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-info">
                <h3>Google Maps Entegrasyonu</h3>
                <p>Gerçek uygulamada burada Google Maps görünecek</p>
                <p>Cihazlarınızın konumları işaretlenecek</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceTracker;
