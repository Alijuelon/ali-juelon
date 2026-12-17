# Panduan Penggantian Aset (`public/`)

Proyek ini berjalan penuh menggunakan fallback prosedural & primitif 3D. Untuk mengganti aset visual dengan foto/render asli, letakkan file pada path berikut:

- `public/images/portrait.jpg` — Foto portrait Ali Juelon Sinaga (otomatis disampling oleh `ParticlePortrait` dan dipakai sebagai fallback statis).
- `public/images/simda-before.png` — Screenshot kondisi sebelum SIMDA (opsional, jika ingin mengganti panel skematik pada `BeforeAfterHero`).
- `public/images/simda-after.png` — Screenshot dashboard Laravel RBAC SIMDA.
- `public/images/project-virtual-sensor.png` — Visualisasi proyek Virtual Sensor Dissolved Oxygen.
- `public/images/hydrofarm.png` — Foto/diagram perangkat Hydrofarm IoT.
- `public/images/smart-aquaponic.png` — Foto/diagram sistem Smart Aquaponic.
- `public/models/hydrofarm.glb` — Model 3D GLTF untuk `ExplodedView` (saat ini menggunakan 6 primitif berlabel: Arduino, Sensor DO, Relay, Pompa, ESP8266, Power).
