import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './DeviceList.css';

const DeviceList = ({ devices, onDeviceSelect, selectedDevice, onDevicesUpdate }) => {
  const { syncWithGoogle } = useAuth();
  const [isSyncing, setIsSyncing] = useState(false);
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

  const formatLastSeen = (lastSeen) => {
    const date = new Date(lastSeen);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) return 'Şimdi';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} dk önce`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} saat önce`;
    return date.toLocaleDateString('tr-TR');
  };

  const handleGoogleSync = async () => {
    setIsSyncing(true);
    try {
      const googleDevices = await syncWithGoogle();
      if (googleDevices && onDevicesUpdate) {
        onDevicesUpdate(googleDevices);
        alert('Google cihazları başarıyla senkronize edildi!');
      }
    } catch (error) {
      console.error('Sync error:', error);
      alert('Senkronizasyon başarısız oldu.');
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="device-list">
      <div className="device-list-header">
        <h2>Cihazlarım</h2>
        <button 
          className="sync-google-btn"
          onClick={handleGoogleSync}
          disabled={isSyncing}
        >
          {isSyncing ? '🔄 Senkronize...' : '🔄 Google Sync'}
        </button>
      </div>
      <div className="devices">
        {devices.map(device => (
          <div 
            key={device.id}
            className={`device-card ${selectedDevice?.id === device.id ? 'selected' : ''}`}
            onClick={() => onDeviceSelect(device)}
          >
            <div className="device-header">
              <span className="device-icon">{getDeviceIcon(device.type)}</span>
              <div className="device-info">
                <h3>{device.name}</h3>
                <p className="device-type">{device.type}</p>
              </div>
              <div 
                className="status-indicator"
                style={{ backgroundColor: getStatusColor(device.status) }}
              ></div>
            </div>
            
            <div className="device-details">
              <div className="battery-info">
                <span>🔋 {device.battery}%</span>
              </div>
              <div className="last-seen">
                <span>Son görülme: {formatLastSeen(device.lastSeen)}</span>
              </div>
            </div>
            
            <div className="device-actions">
              <button className="action-btn">Konumu Göster</button>
              <button className="action-btn">Zil Çal</button>
            </div>
          </div>
        ))}
        
        {devices.length === 0 && (
          <div className="no-devices">
            <p>Henüz cihaz eklenmemiş</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeviceList;
