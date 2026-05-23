# 🕸️ Meta Bridge Graph (Bahasa Indonesia)

![Versi](https://img.shields.io/badge/version-1.0.1-blue.svg)
![Lisensi](https://img.shields.io/badge/license-MIT-green.svg)
![TypeScript](https://img.shields.io/badge/language-TypeScript-blue.svg)

**Meta Bridge Graph (MBG)** adalah library manajemen graf berkinerja tinggi yang mengutamakan kenyamanan pengembang. Dirancang untuk menjembatani struktur metadata kompleks dengan implementasi praktis di lingkungan **Frontend** dan **Backend**.

---

## 📖 Daftar Isi
1. [Konsep Inti](#konsep-inti)
2. [Fitur Unggulan](#fitur-unggulan)
3. [Instalasi](#instalasi)
4. [Referensi API](#referensi-api)
    - [Core Engine](#core-engine)
    - [Modul Backend](#modul-backend)
    - [Modul Frontend](#modul-frontend)
5. [Pola Penggunaan Lanjutan](#pola-penggunaan-lanjutan)
6. [Dukungan Multi-Bahasa](#dukungan-multi-bahasa)

---

## 🧠 Konsep Inti

MBG dibangun di atas "Arsitektur Hybrid" yang terdiri dari tiga lapisan:
- **Core**: Logika murni untuk manipulasi graf, deteksi siklus, dan event. Tidak tergantung lingkungan.
- **Backend**: Khusus untuk Node.js. Termasuk persistensi Sistem File (FS) dan sinkronisasi DB.
- **Frontend**: Dioptimalkan untuk Browser. Termasuk rendering Canvas dan pencarian reaktif.

---

## 🌟 Fitur Unggulan

### 1. Generics Aman-Tipe
Definisikan struktur metadata Anda sendiri untuk node dan edge untuk mendapatkan dukungan IntelliSense 100%.
### 2. Sistem Middleware Asinkron
Transformasi atau validasi data sebelum masuk ke state graf. Sangat cocok untuk penambahan timestamp otomatis atau validasi skema.
### 3. Sistem Event Pub/Sub
Bereaksi terhadap setiap perubahan pada graf Anda. Integrasikan dengan framework UI atau sistem logging dengan mudah.
### 4. Deteksi Siklus (Cek DAG)
Cegah loop tak terbatas dengan mendeteksi ketergantungan melingkar menggunakan algoritma DFS yang dioptimalkan.

---

## 🚀 Instalasi

```bash
npm install meta-bridge-graph
```

---

## 🛠 Referensi API

### Core Engine
Jantung dari MBG. Bisa digunakan di mana saja.

```typescript
import { MetaBridgeGraph } from 'meta-bridge-graph';

interface NodeSaya { nama: string }
interface EdgeSaya { bobot: number }

const mbg = new MetaBridgeGraph<NodeSaya, EdgeSaya>();

// Middleware
mbg.useNodeMiddleware(async (node) => {
  return { ...node, tags: ['terverifikasi'] };
});

// Event Listener
mbg.on(event => {
  if (event.type === 'NODE_ADDED') console.log('Node Baru:', event.payload.id);
});

await mbg.addNode({ id: '1', metadata: { nama: 'Akar' } });
```

---

## 💡 Pola Penggunaan Lanjutan

### Mendeteksi Siklus
```typescript
mbg.addEdge({ from: '1', to: '2', relation: 'anak' });
mbg.addEdge({ from: '2', to: '1', relation: 'putaran' });

if (mbg.hasCycle()) {
  console.warn("Ditemukan ketergantungan melingkar!");
}
```

---

## 🌍 Dukungan Bahasa
- [English](./README.md)
- [日本語 (Japanese)](./README.ja.md)

## 👤 Penulis
**ZertCihuy**

## 📄 Lisensi
Proyek ini dilisensikan di bawah **MIT License**.
