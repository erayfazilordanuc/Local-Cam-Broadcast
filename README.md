# Local Cam Broadcast

Bu proje, yerel makinede bağlı bir web kamerasından (veya benzeri bir medya kaynağından) görüntü alıp basit bir WebSocket/HTTP tabanlı yayın ile yerel ağ üzerinde yayınlama amaçlı hafif bir Node.js uygulamasıdır.

## İşlev

- Yerel kamera akışını alıp basit bir sunucu aracılığıyla istemcilere sunma.
- Geliştirme amaçlı hızlı kurulum ve çalıştırma.

## Teknoloji Yığını

- Node.js + TypeScript
- HTTP sunucusu (projedeki `src/server.ts` içinde)
- WebSocket veya benzeri gerçek zamanlı yayın mekanizmaları (uygulamaya göre genişletilebilir)

## Özellikler
# Local Cam Broadcast

Lightweight Node.js/TypeScript project for broadcasting a local webcam stream over a LAN using WebRTC and Socket.IO.

Key goals:
- Provide a minimal signaling server for WebRTC-based local camera streaming.
- Support quick local development and simple deployment.

Requirements
- Node.js 16+ (LTS recommended)
- npm or yarn

Quick start
1. Install dependencies:

```bash
npm install
```

2. Run in development:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
npm start
```

Configuration
- The server listens on `PORT` (defaults to `3000`). You can set environment variables or use a `.env`.

Files
- `src/server.ts` — TypeScript signaling server (Socket.IO + HTTP static host)
- `public/index.html` — Minimal browser client demonstrating broadcaster/watcher flows

Contributing
- Pull requests are welcome. Please keep changes focused and add brief descriptions.

License
- MIT — see LICENSE file.

Notes
- This project is intentionally minimal. Enhance STUN/TURN configuration, security, and production readiness as needed.