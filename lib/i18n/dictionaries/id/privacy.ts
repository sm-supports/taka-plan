import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Privasi",
  updated: "Terakhir diperbarui: Desember 2026",
  intro: "Money Plan gratis. Anda masuk dengan akun Google Anda. Halaman ini menjelaskan apa yang disimpan di akun Anda, untuk apa akses Gmail dipakai, dan cara menghapus semuanya.",

  device: {
    heading: "Apa yang disimpan, dan di mana",
    body: "Jawaban, rencana, saldo, transaksi, dan anggaran belanja Anda disimpan di browser ini dan di akun Money Plan Anda, jadi muncul di setiap perangkat tempat Anda masuk. Akun Anda disimpan di server kami (Cloudflare), terhubung dengan nama, alamat email, dan foto akun Google Anda.",
  },

  server: {
    heading: "Siapa yang bisa melihatnya",
    body: "Hanya Anda, saat masuk dengan akun Google Anda. Kami tidak menjual data Anda, tidak menampilkan iklan, dan tidak membagikannya kepada siapa pun. Keluar akan menghapus data Anda dari perangkat itu; data tetap ada di akun Anda sampai Anda menghapus akun.",
  },

  gmail: {
    heading: "Akses Gmail",
    body: "Saat Anda masuk, Google juga meminta izin Anda agar Money Plan dapat membaca email Anda (hanya-baca). Anda bisa menghapus centangnya. Jika Anda mengizinkan, ponsel Anda meminta email notifikasi bank langsung ke Gmail dan membaca jumlah, tanggal, serta apakah itu uang masuk atau uang keluar. Hanya rincian transaksi itu yang ditambahkan ke akun Anda. Emailnya sendiri tidak pernah sampai ke server kami dan tidak disimpan.",
    token: "Kunci masuk Google disimpan di memori ponsel hanya selama aplikasi terbuka dan berlaku sekitar satu jam. Kami tidak pernah melihat kata sandi Google Anda.",
    limitedUse:
      "Penggunaan dan pengalihan informasi yang diterima Money Plan dari Google API mematuhi Kebijakan Data Pengguna Layanan Google API (Google API Services User Data Policy), termasuk persyaratan Penggunaan Terbatas (Limited Use). Kami tidak memakai data Gmail Anda untuk iklan, tidak menjualnya, dan tidak ada orang yang membacanya.",
    revoke: "Anda bisa memutuskan Gmail kapan saja lewat “Putuskan Gmail”, atau mencabut akses Money Plan di Akun Google Anda, di Keamanan, Aplikasi pihak ketiga dengan akses akun. “Hapus akun” di bagian bawah setiap halaman menghapus akun Anda dan semua yang tersimpan di dalamnya.",
  },

  contact: {
    heading: "Pertanyaan",
    body: "Buka issue di halaman GitHub publik proyek ini.",
  },
};
