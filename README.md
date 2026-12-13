# Aplikasi Ramalan Cuaca

Aplikasi mobile untuk melihat cuaca terkini berdasarkan nama kota. Data diambil dari [Open-Meteo API](https://open-meteo.com) tanpa API key.

**Nama:** Jaffna Naufal Safaraz  
**NIM/NIS:** (41155050240003)  

## Teknologi

- React Native dengan Expo
- TypeScript
- Open-Meteo Geocoding API dan Forecast API
- @expo/vector-icons
- react-native-safe-area-context

## Fitur

- Mencari cuaca berdasarkan nama kota (awal: Bandung)
- Menampilkan suhu, kondisi cuaca, ikon, dan kecepatan angin
- Indikator loading saat mengambil data
- Pesan error jika kota tidak ditemukan atau tidak ada koneksi

## Cara Kerja

1. Nama kota dikirim ke Geocoding API untuk mendapatkan latitude dan longitude.
2. Koordinat dikirim ke Forecast API untuk mendapatkan cuaca terkini.
3. Kode cuaca (WMO) diubah menjadi teks dan ikon.

## File Utama

- `App.tsx` : tampilan aplikasi
- `services/weatherApi.ts` : pengambilan data dari API

## Cara Menjalankan

```bash
npm install
npx expo start
```

## Download APK

[Unduh APK Aplikasi Cuaca](https://github.com/jaffnanaufal-hue/weather-app/releases/latest/download/cuaca.apk)

Untuk Android. Jika diminta, izinkan instal dari sumber tidak dikenal.
Scan QR code menggunakan Expo Go.

## Screenshot

### Tampilan Awal di android studio

<img src="screenshots/awal.jpeg" width="250">

### Tampilan Apk di Hp nya

<img src="screenshots/tampilan.jpeg" width="250">
