const express = require("express");
const cors = require("cors");
const http = require("http");
const socketIo = require("socket.io");
require("dotenv").config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Ana sayfa
app.get("/", (req, res) => {
  res.json({ message: "Device Tracker API çalışıyor!" });
});

// Google OAuth endpoint'i (mock)
app.post("/api/auth/google", (req, res) => {
  // Gerçek uygulamada Google OAuth işlemi yapılacak
  setTimeout(() => {
    const mockUser = {
      id: "google_12345",
      name: "Test User",
      email: "test@gmail.com",
      picture: "https://via.placeholder.com/150",
      provider: "google",
      accessToken: "mock_access_token"
    };
    res.json(mockUser);
  }, 1000);
});

// Google cihaz senkronizasyonu (mock)
app.post("/api/google/sync-devices", (req, res) => {
  // Gerçek uygulamada Google Find My Device API'si kullanılacak
  setTimeout(() => {
    const mockDevices = [
      {
        id: "google_device_1",
        name: "Pixel 7 Pro",
        type: "phone",
        location: { lat: 41.0082, lng: 28.9784 },
        battery: 78,
        lastSeen: new Date().toISOString(),
        status: "online",
        source: "google"
      },
      {
        id: "google_device_2",
        name: "Pixel Buds Pro",
        type: "earbuds",
        location: { lat: 41.0151, lng: 28.9795 },
        battery: 45,
        lastSeen: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        status: "online",
        source: "google"
      }
    ];
    res.json(mockDevices);
  }, 1500);
});

// Socket.io bağlantıları
io.on("connection", (socket) => {
  console.log("Yeni kullanıcı bağlandı:", socket.id);

  socket.on("disconnect", () => {
    console.log("Kullanıcı ayrıldı:", socket.id);
  });

  // Cihaz konumu güncellemesi
  socket.on("update-device-location", (data) => {
    // Diğer istemcilere konum güncellemesini gönder
    socket.broadcast.emit("device-location-updated", data);
  });
});

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`Server ${PORT} portunda çalışıyor`);
});
