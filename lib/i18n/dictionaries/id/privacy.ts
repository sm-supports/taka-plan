import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "Privasi",
  updated: "Terakhir diperbarui: 8 Desember 2026",
  intro: "Money Plan gratis. Anda masuk dengan akun Google Anda. Halaman ini menjelaskan apa yang disimpan di akun Anda, untuk apa akses Gmail dipakai, siapa yang bisa melihat data Anda, bagaimana data itu dilindungi, dan cara menghapus semuanya.",

  device: {
    heading: "Apa yang disimpan, dan di mana",
    body: "Jawaban, rencana, saldo, transaksi, dan anggaran belanja Anda disimpan di browser ini dan di akun Money Plan Anda, jadi muncul di setiap perangkat tempat Anda masuk. Akun Anda disimpan di server kami (Cloudflare), terhubung dengan ID, nama, alamat email, dan foto akun Google Anda.",
  },

  server: {
    heading: "Siapa yang bisa melihatnya",
    body: "Hanya Anda, saat masuk dengan akun Google Anda. Kami tidak menjual data Anda, tidak menampilkan iklan, dan tidak membagikannya kepada siapa pun. Keluar akan menghapus data Anda dari perangkat itu; data tetap ada di akun Anda sampai Anda menghapus akun.",
  },

  gmail: {
    heading: "Akses Gmail",
    body: "Saat Anda masuk, Google juga meminta izin Anda agar Money Plan dapat membaca email Anda (hanya-baca). Anda bisa menghapus centangnya. Jika Anda mengizinkan, browser Anda meminta email notifikasi bank langsung ke Gmail: pesan dari pengirim notifikasi bank Anda, dari pengirim yang Anda tambahkan, atau yang subjeknya memuat kata seperti “credited” (uang masuk) atau “debited” (uang keluar). Aplikasi membaca setiap email itu di browser Anda dan menemukan jumlah, tanggal, apakah itu uang masuk atau uang keluar, serta saldo yang tertera.",
    stored: "Dari setiap notifikasi, hanya rincian ini yang disimpan di akun Anda: jumlah, tanggal, uang masuk atau uang keluar, saldo, dan deskripsi singkat (nama merchant, atau subjek email jika tidak ada). Jika aplikasi menemukan notifikasi yang tidak bisa dibacanya, aplikasi menyimpan pengirim, subjek, dan kutipan singkat hingga 300 karakter (paling banyak 50 notifikasi seperti itu), agar Anda bisa memeriksanya dan menambahkannya secara manual; Anda bisa mengabaikannya kapan saja. Tidak ada hal lain dari email Anda yang disimpan, dan email lain tidak pernah dibaca.",
    token: "Kunci masuk Google disimpan di memori browser Anda hanya selama aplikasi terbuka dan berlaku sekitar satu jam. Kunci itu tidak pernah dikirim ke server kami. Kami tidak pernah melihat kata sandi Google Anda.",
    limitedUse:
      "Penggunaan dan pengalihan informasi yang diterima Money Plan dari Google API mematuhi Kebijakan Data Pengguna Layanan Google API (Google API Services User Data Policy), termasuk persyaratan Penggunaan Terbatas (Limited Use). Data Gmail hanya dipakai untuk memperbarui saldo dan transaksi Anda sendiri. Data itu tidak dipakai untuk iklan, tidak dijual, tidak dibaca oleh siapa pun, tidak dipakai untuk mengembangkan, meningkatkan, atau melatih model AI atau machine learning, dan tidak dikirim ke layanan AI mana pun.",
    revoke: "Anda bisa memutuskan Gmail kapan saja lewat “Putuskan Gmail”, atau mencabut akses Money Plan di Akun Google Anda, di Keamanan, Aplikasi pihak ketiga dengan akses akun. “Hapus akun” di bagian bawah setiap halaman menghapus akun Anda dan semua yang tersimpan di dalamnya.",
  },

  transfer: {
    heading: "Dengan siapa kami berbagi data",
    body: "Data akun Anda disimpan di Cloudflare, penyedia hosting kami, hanya agar layanan bisa berjalan. Kami tidak membagikan, mengalihkan, atau menjual data Anda, termasuk data dari Gmail, kepada pihak lain mana pun: bukan pengiklan, bukan pialang data, bukan pemberi pinjaman, dan bukan perusahaan AI. Kami hanya akan mengungkapkan data jika diwajibkan oleh hukum.",
  },

  protection: {
    heading: "Bagaimana data Anda dilindungi",
    body: "Semua lalu lintas ke Money Plan menggunakan HTTPS. Akun Anda disimpan di database Cloudflare, yang mengenkripsi data saat disimpan (at rest). Akun Anda hanya bisa dibaca melalui sesi Anda sendiri yang sedang masuk; cookie sesi tidak bisa dibaca oleh skrip, dan server kami hanya menyimpan hash-nya. Kunci masuk Gmail tidak pernah meninggalkan browser Anda.",
  },

  retention: {
    heading: "Berapa lama kami menyimpannya, dan cara menghapusnya",
    body: "Data Anda disimpan selama Anda memiliki akun. “Putuskan Gmail” langsung menghentikan aplikasi membaca email Anda. “Hapus akun” segera menghapus akun Anda, semua sesi Anda, dan semua yang tersimpan di dalamnya dari database kami. Cadangan database penyedia hosting kami mungkin menyimpan salinannya hingga 30 hari sebelum terhapus selamanya.",
  },

  contact: {
    heading: "Pertanyaan",
    body: "Kirim email kepada kami di info@moneyplan.tech.",
  },
};
