import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  // eslint-disable-next-line no-unused-vars
  const handleDownload = () => {
    window.location.href = '/download';
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>📱 DeviceTracker</h1>
          <p className="hero-subtitle">
            Cihazlarınızı takip edin, bulun ve yönetin
          </p>
          <p className="hero-description">
            Telefon, laptop, tablet ve diğer cihazlarınız için 
            en gelişmiş takip ve yönetim uygulaması
          </p>
          
          <div className="hero-buttons">
            <Link to="/tracker" className="btn-primary">
              🚀 DeviceTracker'ı Kullan
            </Link>
            <Link to="/download" className="btn-secondary">
              📱 Uygulamayı İndir
            </Link>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="device-showcase">
            <div className="device laptop">💻</div>
            <div className="device phone">📱</div>
            <div className="device console">🎮</div>
            <div className="device tablet">📱</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Özellikler</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Cihaz Bulma</h3>
              <p>Kayıp telefon, laptop veya tablet'inizi kolayca bulun</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📍</div>
              <h3>Gerçek Zamanlı Konum</h3>
              <p>Cihazlarınızın anlık konumunu takip edin</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔋</div>
              <h3>Batarya Takibi</h3>
              <p>Tüm cihazlarınızın batarya durumunu görün</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3>Uyarı Sistemi</h3>
              <p>Cihazlarınız kaybolduğunda anında bildirim alın</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Performans Takibi</h3>
              <p>Cihaz performansınızı izleyin ve optimize edin</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Güvenlik</h3>
              <p>Cihazlarınızı uzaktan kilitleyin ve verilerinizi koruyun</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="gaming-section">
        <div className="container">
          <div className="gaming-content">
            <div className="gaming-text">
              <h2>📱 Cihaz Yönetiminde Yeni Çağ</h2>
              <p>
                DeviceTracker, tüm cihazlarınızı tek bir yerden 
                yönetmenizi sağlayan en gelişmiş takip uygulamasıdır. 
                Telefonunuzdan laptop'unuza kadar tüm cihazlarınızı 
                kolayca takip edin ve yönetin.
              </p>
              <ul className="gaming-features">
                <li>📱 Çoklu platform desteği</li>
                <li>🌡️ Sistem sıcaklık monitörü</li>
                <li>⚡ CPU/RAM kullanım analizi</li>
                <li>🔊 Ses seviyesi kontrolü</li>
                <li>🔄 Otomatik güncellemeler</li>
              </ul>
            </div>
            
            <div className="gaming-visual">
              <div className="stats-dashboard">
                <div className="stat-item">
                  <span className="stat-value">99.9%</span>
                  <span className="stat-label">Uptime</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">85%</span>
                  <span className="stat-label">CPU</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">45°C</span>
                  <span className="stat-label">Sıcaklık</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Hemen Başlayın!</h2>
            <p>Cihaz yönetim deneyiminizi bir üst seviyeye taşıyın</p>
            <Link to="/tracker" className="btn-download">
              🚀 Hemen Başla
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
