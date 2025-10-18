import React from 'react';
import './DownloadPage.css';

const DownloadPage = () => {
  const handleDownload = (platform) => {
    // Gerçek indirme dosyaları
    const downloadFiles = {
      'Windows': '/DeviceTracker-Windows.exe',
      'Android': '/DeviceTracker-Android.md',
      'macOS': '/DeviceTracker-macOS.sh',
      'iOS': 'https://apps.apple.com/app/devicetracker/id123456789'
    };
    
    const downloadFile = downloadFiles[platform];
    
    if (downloadFile) {
      if (platform === 'iOS') {
        // iOS için App Store linkini aç
        window.open(downloadFile, '_blank');
        alert(`${platform} için App Store açılıyor...`);
      } else {
        // Diğer platformlar için dosyayı indir
        const link = document.createElement('a');
        link.href = downloadFile;
        link.download = downloadFile.split('/').pop();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        alert(`${platform} için indirme başlatılıyor...\n\nDosya bilgisayarınıza indirilecek.`);
      }
    } else {
      alert(`${platform} için indirme linki henüz hazır değil.`);
    }
  };

  const handleSupportRequest = (type) => {
    const subject = encodeURIComponent(`${type} - DeviceTracker Destek Talebi`);
    const body = encodeURIComponent(`
Merhaba DeviceTracker Destek Ekibi,

Destek türü: ${type}

Sorun/Açıklama:
[Buraya sorununuzu detaylı olarak yazın]

Kullanıcı Bilgileri:
- İşletim Sistemi: [Windows/Mac/Android/iOS]
- Uygulama Versiyonu: [Versiyon numarası]
- Cihaz Modeli: [Cihaz bilgisi]

Ek bilgiler:
[Varsa ek bilgi ekleyin]

Teşekkürler.
    `);
    
    const mailtoLink = `mailto:CorixStan@gmail.com?subject=${subject}&body=${body}`;
    window.open(mailtoLink, '_blank');
  };

  const downloadLinks = [
    {
      platform: 'Windows PC',
      icon: '🖥️',
      version: 'v2.1.0',
      size: '45.2 MB',
      description: 'Gaming laptop ve desktop PC\'ler için',
      downloadUrl: '#',
      requirements: 'Windows 10/11, 4GB RAM, 100MB boş alan'
    },
    {
      platform: 'Android',
      icon: '📱',
      version: 'v2.0.8',
      size: '28.7 MB',
      description: 'Android telefon ve tabletler için',
      downloadUrl: '#',
      requirements: 'Android 8.0+, 2GB RAM, 50MB boş alan'
    },
    {
      platform: 'macOS',
      icon: '💻',
      version: 'v2.1.0',
      size: '52.1 MB',
      description: 'MacBook ve iMac\'ler için',
      downloadUrl: '#',
      requirements: 'macOS 10.15+, 4GB RAM, 100MB boş alan'
    },
    {
      platform: 'iOS',
      icon: '📱',
      version: 'v2.0.8',
      size: '31.2 MB',
      description: 'iPhone ve iPad\'ler için',
      downloadUrl: '#',
      requirements: 'iOS 14.0+, 2GB RAM, 50MB boş alan'
    }
  ];

  const features = [
    {
      icon: '🔍',
      title: 'Cihaz Bulma',
      description: 'Kayıp cihazlarınızı kolayca bulun'
    },
    {
      icon: '📍',
      title: 'Konum Takibi',
      description: 'Gerçek zamanlı konum izleme'
    },
    {
      icon: '🔋',
      title: 'Batarya Takibi',
      description: 'Tüm cihazlarınızın batarya durumu'
    },
    {
      icon: '🔔',
      title: 'Bildirimler',
      description: 'Anlık uyarılar ve bildirimler'
    },
    {
      icon: '🛡️',
      title: 'Güvenlik',
      description: 'Uzaktan kilitleme ve veri koruma'
    },
    {
      icon: '🎮',
      title: 'Gaming Mode',
      description: 'Oyun performansı optimizasyonu'
    }
  ];

  return (
    <div className="download-page">
      <div className="container">
        <div className="download-header">
          <h1>📱 DeviceTracker İndir</h1>
          <p>Cihazlarınızı takip etmek için en uygun platformu seçin</p>
        </div>

        <div className="download-section">
          <h2>🖥️ Platform Seçin</h2>
          <div className="download-grid">
            {downloadLinks.map((platform, index) => (
              <div key={index} className="download-card">
                <div className="platform-icon">
                  <span className="icon">{platform.icon}</span>
                </div>
                <div className="platform-info">
                  <h3>{platform.platform}</h3>
                  <p className="version">Versiyon: {platform.version}</p>
                  <p className="size">Boyut: {platform.size}</p>
                  <p className="description">{platform.description}</p>
                  <div className="requirements">
                    <strong>Gereksinimler:</strong><br/>
                    {platform.requirements}
                  </div>
                </div>
                <div className="download-actions">
                  <button 
                    className="download-btn"
                    onClick={() => handleDownload(platform.platform)}
                  >
                    ⬇️ İndir
                  </button>
                  <button 
                    className="info-btn"
                    onClick={() => alert(`${platform.platform} detayları:\n\nVersiyon: ${platform.version}\nBoyut: ${platform.size}\nGereksinimler: ${platform.requirements}`)}
                  >
                    ℹ️ Detaylar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="features-section">
          <h2>✨ Özellikler</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-item">
                <div className="feature-icon">{feature.icon}</div>
                <div className="feature-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="install-guide">
          <h2>📋 Kurulum Rehberi</h2>
          <div className="guide-steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>İndirin</h3>
                <p>Yukarıdan platformunuza uygun dosyayı indirin</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Kurun</h3>
                <p>İndirilen dosyayı çalıştırın ve kurulumu tamamlayın</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Başlayın</h3>
                <p>Uygulamayı açın ve cihazlarınızı ekleyin</p>
              </div>
            </div>
          </div>
        </div>

        <div className="support-section">
          <h2>🆘 Yardım & Destek</h2>
          <div className="support-options">
            <div className="support-card">
              <div className="support-icon">📚</div>
              <h3>Kullanım Kılavuzu</h3>
              <p>Detaylı kullanım rehberi ve SSS</p>
              <button 
                className="support-btn"
                onClick={() => handleSupportRequest('Kullanım Kılavuzu')}
              >
                Kılavuzu Görüntüle
              </button>
            </div>
            <div className="support-card">
              <div className="support-icon">💬</div>
              <h3>Topluluk</h3>
              <p>Diğer kullanıcılarla iletişime geçin</p>
              <button 
                className="support-btn"
                onClick={() => alert('Topluluk özelliği yakında eklenecek!\n\nŞimdilik destek ekibimize e-posta gönderebilirsiniz.')}
              >
                Topluluğa Katıl
              </button>
            </div>
            <div className="support-card">
              <div className="support-icon">🛠️</div>
              <h3>Teknik Destek</h3>
              <p>Sorunlarınız için teknik destek alın</p>
              <button 
                className="support-btn"
                onClick={() => handleSupportRequest('Teknik Destek')}
              >
                Destek Talebi
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadPage;
