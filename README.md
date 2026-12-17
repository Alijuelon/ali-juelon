# Ali Juelon Sinaga — Laboratory / Instrumentation Portfolio

Portofolio single-page untuk **Ali Juelon Sinaga** (Backend Developer & IoT Engineer) dengan estetika *dark laboratory instrumentation*.

## Menjalankan Proyek

```bash
npm install
npm run dev
npm run build
```

Seluruh konten CV dan feature flags terpusat di `src/content/site.ts`.

## Arsitektur 10 Efek Motion

1. **Infinite Zoom** (`src/components/effects/infinite-zoom.tsx`) — Preloader → Hero.
2. **Gravity Headline** (`src/components/effects/gravity-headline.tsx`) — Hero & Kontak (teks DOM asli + pegas).
3. **Magnetic Type** (`src/components/effects/magnetic-type.tsx`) — Subjudul Hero & daftar Keahlian (hanya pointer presisi).
4. **Liquid Distortion** (`src/components/effects/liquid-distortion.tsx`) — Latar Hero (shader R3F + fallback gradien CSS).
5. **Particle Portrait** (`src/components/effects/particle-portrait.tsx`) — Section Tentang (medan partikel interaktif + fallback gambar statis).
6. **Dither Explosion** (`src/components/effects/dither-explosion.tsx`) — Badge HKI & tag teknologi (1 instance aktif per waktu).
7. **Spotlight Reveal** (`src/components/effects/spotlight-reveal.tsx`) — Kartu Tentang, Pengalaman, Proyek, Keahlian, Pendidikan, Kontak.
8. **Before/After Hero** (`src/components/effects/before-after-hero.tsx`) — Perbandingan proyek SIMDA (keyboard accessible).
9. **Exploded View** (`src/components/effects/exploded-view.tsx`) — Arsitektur Hydrofarm IoT 3D (6 primitif berlabel + fallback skematik).
10. **Scroll Choreography Engine** (`src/components/effects/scroll-choreography.tsx`) — Sinkronisasi Lenis + GSAP ScrollTrigger.

## Catatan Performa & Aksesibilitas

- `prefers-reduced-motion: reduce` menonaktifkan animasi berat, Lenis, partikel, dan WebGL.
- Perangkat layar `< 768px` dan *coarse pointer* otomatis menggunakan fallback 2D/CSS ringan.
- Setiap efek dapat dimatikan dari `features` di `src/content/site.ts`.
