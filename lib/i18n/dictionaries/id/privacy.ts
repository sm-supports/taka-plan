import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Privasi",
  updated: "Terakhir diperbarui: Desember 2026",
  intro: "Taka Plan gratis dan tidak memakai akun pengguna. Halaman ini menjelaskan apa yang tetap di ponsel Anda, apa yang sampai ke server kami, dan cara kerja masuk dengan Gmail.",

  device: {
    heading: "Yang tetap di ponsel Anda",
    body: "Jawaban, rencana, saldo, transaksi, dan anggaran belanja Anda disimpan di browser ini, hanya di perangkat ini. Menghapus data situs di browser akan menghapusnya. Kami tidak bisa melihat atau memulihkannya.",
  },

  server: {
    heading: "Yang sampai ke server kami",
    body: "Server kami hanya mengirim aplikasi, tabel suku bunga, dan data tiap negara. Server tidak menyimpan catatan apa pun tentang jawaban, uang, atau email Anda.",
  },

  gmail: {
    heading: "Masuk dengan Gmail",
    body: "Jika Anda memilih “Masuk dengan Google”, Google meminta izin Anda agar Taka Plan dapat membaca email Anda (hanya-baca). Ponsel Anda lalu meminta email notifikasi bank langsung ke Gmail, membaca jumlah, tanggal, dan apakah itu uang masuk atau keluar, lalu menambahkannya ke transaksi Anda di perangkat ini. Emailnya sendiri tidak disimpan, dan tidak ada yang dikirim ke server kami atau ke pihak lain.",
    token: "Kunci masuk Google disimpan di memori ponsel hanya selama aplikasi terbuka dan berlaku sekitar satu jam. Kami tidak pernah melihat kata sandi Google Anda.",
    limitedUse:
      "Penggunaan dan pengalihan informasi yang diterima Taka Plan dari Google API mematuhi Kebijakan Data Pengguna Layanan Google API (Google API Services User Data Policy), termasuk persyaratan Penggunaan Terbatas (Limited Use). Kami tidak memakai data Gmail Anda untuk iklan, tidak menjualnya, dan tidak ada orang yang membacanya.",
    revoke: "Anda bisa memutuskan kapan saja lewat “Putuskan Gmail”, atau mencabut akses Taka Plan di Akun Google Anda, di Keamanan, Aplikasi pihak ketiga dengan akses akun.",
  },

  contact: {
    heading: "Pertanyaan",
    body: "Buka issue di halaman GitHub publik proyek ini.",
  },
};
