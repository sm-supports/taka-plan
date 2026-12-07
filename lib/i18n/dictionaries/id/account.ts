import type { Dictionary } from "../../types";

/** Account: Google sign-in, sync across devices, sign-out and deleting the account. */
export const account: Dictionary["account"] = {
  signIn: {
    title: "Masuk ke Money Plan",
    body: "Masuk dengan akun Google Anda. Rencana, saldo, transaksi, dan anggaran Anda disimpan di akun Anda, jadi semuanya ada di setiap ponsel atau komputer tempat Anda masuk.",
    gmail: "Google juga akan meminta izin membaca email Anda (hanya-baca), agar notifikasi bank bisa memperbarui saldo Anda. Anda bisa menghapus centang itu dan tetap memakai semua fitur lainnya.",
    button: "Masuk dengan Google",
    working: "Sedang masuk…",
    checking: "Memeriksa akun Anda…",
    privacy: "Privasi",
    about: "Tentang Money Plan",
    error: {
      denied: "Masuk dengan Google dibatalkan.",
      popup: "Browser Anda memblokir jendela masuk Google. Izinkan pop-up untuk situs ini lalu coba lagi.",
      load: "Tidak bisa terhubung ke Google. Periksa koneksi Anda lalu coba lagi.",
      server: "Sudah masuk dengan Google, tetapi Money Plan tidak bisa memulai sesi Anda. Coba lagi sebentar lagi.",
      "not-configured": "Masuk dengan Google belum disiapkan di situs ini.",
    },
  },
  panel: {
    title: "Akun Anda",
    signedInAs: "Masuk sebagai {email}",
    sync: {
      idle: "Tersimpan di akun Anda",
      saving: "Menyimpan…",
      offline: "Offline: perubahan disimpan saat Anda kembali online",
      error: "Belum bisa menyimpan. Kami akan mencoba lagi.",
    },
    signOut: "Keluar",
    signOutHint: "Keluar akan menghapus data Anda dari perangkat ini. Data tetap ada di akun Anda.",
    delete: "Hapus akun",
    deleteTitle: "Hapus akun Anda?",
    deleteBody: "Ini menghapus akun Anda dan semua yang tersimpan di dalamnya, di semua perangkat. Tindakan ini tidak bisa dibatalkan.",
    deleteConfirm: "Hapus akun saya",
    deleteFailed: "Belum bisa menghapus akun. Coba lagi.",
    cancel: "Batal",
  },
};
