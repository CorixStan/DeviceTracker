import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AddDevice.css';

const AddDevice = ({ onAddDevice }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    type: 'phone',
    location: {
      lat: 41.0082,
      lng: 28.9784
    }
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'lat' || name === 'lng') {
      setFormData(prev => ({
        ...prev,
        location: {
          ...prev.location,
          [name]: parseFloat(value)
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Form validasyonu
    if (!formData.name.trim()) {
      alert('Cihaz adı gereklidir!');
      return;
    }

    const newDevice = {
      ...formData,
      battery: Math.floor(Math.random() * 100) + 1, // Mock batarya değeri
      lastSeen: new Date().toISOString(),
      status: 'online'
    };

    onAddDevice(newDevice);
    navigate('/');
  };

  const deviceTypes = [
    { value: 'phone', label: 'Telefon', icon: '📱' },
    { value: 'laptop', label: 'Laptop', icon: '💻' },
    { value: 'tablet', label: 'Tablet', icon: '📱' },
    { value: 'watch', label: 'Saat', icon: '⌚' }
  ];

  return (
    <div className="add-device">
      <div className="add-device-container">
        <h2>Yeni Cihaz Ekle</h2>
        
        <form onSubmit={handleSubmit} className="device-form">
          <div className="form-group">
            <label htmlFor="name">Cihaz Adı</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Örn: iPhone 13"
              required
            />
          </div>

          <div className="form-group">
            <label>Cihaz Türü</label>
            <div className="device-type-selector">
              {deviceTypes.map(type => (
                <div 
                  key={type.value}
                  className={`type-option ${formData.type === type.value ? 'selected' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                >
                  <span className="type-icon">{type.icon}</span>
                  <span className="type-label">{type.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Konum Bilgisi</label>
            <div className="location-inputs">
              <div className="location-input">
                <label htmlFor="lat">Enlem (Latitude)</label>
                <input
                  type="number"
                  id="lat"
                  name="lat"
                  value={formData.location.lat}
                  onChange={handleInputChange}
                  step="0.0001"
                  placeholder="41.0082"
                />
              </div>
              <div className="location-input">
                <label htmlFor="lng">Boylam (Longitude)</label>
                <input
                  type="number"
                  id="lng"
                  name="lng"
                  value={formData.location.lng}
                  onChange={handleInputChange}
                  step="0.0001"
                  placeholder="28.9784"
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate('/')} className="btn-cancel">
              İptal
            </button>
            <button type="submit" className="btn-submit">
              Cihaz Ekle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDevice;
