#!/bin/bash

echo "🚀 DeviceTracker Kurulum Başlatılıyor..."
echo ""
echo "Bu script DeviceTracker uygulamasını Mac'inize kuracaktır."
echo ""
echo "Kurulum için gerekli adımlar:"
echo "1. Node.js kurulumu kontrolü"
echo "2. DeviceTracker kaynak kodlarının indirilmesi"
echo "3. Bağımlılıkların kurulması"
echo "4. Uygulamanın çalıştırılması"
echo ""
read -p "Devam etmek için Enter tuşuna basın..."
echo ""

echo "Node.js kontrol ediliyor..."
if ! command -v node &> /dev/null; then
    echo "❌ HATA: Node.js bulunamadı!"
    echo "Lütfen https://nodejs.org adresinden Node.js'i indirin ve kurun."
    echo "Veya Homebrew kullanarak: brew install node"
    read -p "Devam etmek için Enter tuşuna basın..."
    exit 1
fi
echo "✅ Node.js bulundu: $(node --version)"

echo ""
echo "DeviceTracker kaynak kodları indiriliyor..."
if ! command -v git &> /dev/null; then
    echo "❌ Git bulunamadı!"
    echo "Lütfen önce Git'i kurun: brew install git"
    read -p "Devam etmek için Enter tuşuna basın..."
    exit 1
fi

if [ -d "DeviceTracker" ]; then
    echo "DeviceTracker klasörü zaten mevcut, güncelleniyor..."
    cd DeviceTracker
    git pull
else
    git clone https://github.com/Maymu/DeviceTracker.git DeviceTracker
    cd DeviceTracker
fi

echo ""
echo "📦 Bağımlılıklar kuruluyor..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ HATA: Bağımlılıklar kurulamadı!"
    read -p "Devam etmek için Enter tuşuna basın..."
    exit 1
fi

echo ""
echo "✅ Kurulum tamamlandı!"
echo ""
echo "DeviceTracker'ı başlatmak için:"
echo "1. Web versiyonu: npm start"
echo "2. Desktop versiyonu: npm run electron"
echo ""
read -p "Uygulamayı başlatmak istiyor musunuz? (y/n): " choice
if [[ $choice == "y" || $choice == "Y" ]]; then
    echo "🚀 DeviceTracker başlatılıyor..."
    npm start
else
    echo "Kurulum tamamlandı. DeviceTracker'ı manuel olarak başlatabilirsiniz."
fi

echo ""
echo "🎉 Teşekkürler! DeviceTracker'ı kullandığınız için."
read -p "Çıkmak için Enter tuşuna basın..."
