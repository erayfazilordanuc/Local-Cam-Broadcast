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

- Hızlı başlatma ve lokalde yayın
- Geliştirmeye elverişli, TypeScript ile yazılmış sunucu
- Kolay yapılandırma için çevresel değişken desteği

## Gereksinimler

- Node.js 16+ (veya proje için uygun LTS sürümü)
- npm veya yarn

## Kurulum

1. Depoyu klonlayın veya indirin.
2. Proje dizinine gidin:

```bash
cd "Local Cam Broadcast"
```

3. Bağımlılıkları yükleyin:

```bash
npm install
# veya
yarn install
```

## Konfigürasyon

- Gerekirse `.env` dosyası oluşturarak veya işletim sistemi ortam değişkenleri ile yapılandırma yapın.
- Örnek değişkenler (server port vb.):

```
PORT=3000
CAM_DEVICE_INDEX=0
```

`CAM_DEVICE_INDEX` uygulamaya bağlıdır; yerel kamerayı seçmek için kullanılır (uygulamada destekleniyorsa).

## Geliştirme (Development)

- TypeScript ile geliştirme yaparken proje kökünde şu komutları kullanın:

```bash
# Projeyi derlemeden çalıştırmak (ts-node/ts-node-dev yüklü ise)
npm run dev

# Veya önce derleme sonra çalıştırma
npm run build
npm start
```

- `package.json` içindeki script'ler proje yapılandırmasına göre özelleştirilebilir.

## Üretim (Production)

1. Derleme:

```bash
npm run build
```

2. Üretimde çalıştırma:

```bash
npm start
```

Üretim ortamında, ters proxy (ör. Nginx) ve TLS kullanmayı düşünün.

## Kullanım

- Tarayıcıdan veya WebSocket/RTSP destekli istemciden sunucuya bağlanarak canlı akışı görüntüleyin. Projedeki `src/server.ts` giriş noktasıdır.

## Katkıda Bulunma

- İyileştirmeler, hatalar ve yeni özellik teklifleri için pull request açabilirsiniz.
- Kod stilini koruyun ve küçük bir açıklama ekleyin.

## Lisans

- Bu depo için uygun lisansı ekleyin (ör. MIT). Eğer lisans yoksa, katkıda bulunmadan önce lisans eklemeyi düşünün.

---

Eğer isterseniz README'yi projenin gerçek yapılandırmasına göre (örn. `server.ts` içindeki gerçek PORT ve çalışma biçimi) daha ayrıntılı hale getirebilirim.
npm run dev
npx localtunnel --port 3000