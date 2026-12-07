import type { Dictionary } from "../../types";

/** Money tracker: balance from bank alert emails (Gmail, read on the phone) and transactions typed in. */
export const money: Dictionary["money"] = {
  title: "Uang Anda",
  intro: "Saldo Anda, selalu diperbarui dari email notifikasi bank dan apa pun yang Anda tambahkan sendiri.",

  entry: {
    title: "Uang Anda",
    body: "Saldo dan transaksi Anda, dari email bank Anda.",
    balance: "Saldo: {amount}",
    open: "Buka",
  },

  start: {
    title: "Saldo awal",
    hint: "Berapa isi rekening Anda pada tanggal ini? Setiap notifikasi dan transaksi sejak hari itu ditambahkan ke angka ini.",
    amount: "Saldo",
    date: "Pada tanggal",
    save: "Simpan",
    edit: "Ubah saldo awal",
  },

  balance: {
    label: "Saldo sekarang",
    notSet: "Isi saldo awal untuk melihat saldo Anda.",
    since: "Mulai dengan {amount} pada {date}",
    moneyIn: "Uang masuk",
    moneyOut: "Uang keluar",
  },

  bankCheck: {
    body: "Notifikasi terbaru bank Anda ({date}) menyebut saldo Anda {bank}. Hitungan kami {ours}.",
    use: "Pakai angka bank",
    adjustment: "Koreksi agar sama dengan bank",
  },

  gmail: {
    title: "Notifikasi bank dari Gmail",
    body: "Masuk dengan Gmail tempat bank Anda mengirim notifikasi. Uang masuk ditambahkan dan uang keluar dikurangi otomatis. Email Anda dibaca di ponsel ini, hanya-baca; hanya jumlah dan tanggalnya yang disimpan di akun Anda.",
    connect: "Masuk dengan Google",
    connected: "Terhubung: {email}",
    lastSync: "Terakhir dicek: {time}",
    neverSynced: "Belum dicek",
    sync: "Cek notifikasi baru",
    syncing: "Mengecek email Anda…",
    disconnect: "Putuskan Gmail",
    tapToSync: "Sesi Google Anda sudah habis. Ketuk untuk mengecek notifikasi baru.",
    result: "{added} baru, {unreadable} tidak terbaca",
    nothingNew: "Tidak ada notifikasi baru.",
    truncated: "Masih ada notifikasi lain. Cek lagi untuk membaca sisanya.",
    needStart: "Isi saldo awal dulu, agar kami tahu mulai hari apa notifikasi dibaca.",
    notConfigured: "Masuk dengan Gmail belum disiapkan di situs ini. Anda tetap bisa menambahkan transaksi sendiri.",
    privacyLink: "Cara kami menangani email Anda",
    error: {
      denied: "Masuk dengan Google dibatalkan.",
      popup: "Browser Anda memblokir jendela masuk Google. Izinkan pop-up untuk situs ini lalu coba lagi.",
      load: "Tidak bisa terhubung ke Google. Periksa koneksi Anda lalu coba lagi.",
      scope: "Money Plan perlu izin membaca email Anda untuk menemukan notifikasi bank. Masuk lagi dan centang kotaknya.",
      api: "Gmail tidak bisa dibaca saat ini. Coba lagi sebentar lagi.",
    },
    senders: {
      title: "Pengirim dari bank",
      hint: "Kami mencari email dari alamat atau domain ini, serta email dengan kata seperti “kredit” atau “debit” di subjeknya.",
      builtIn: "Bank yang dikenal untuk negara Anda: {count}",
      add: "Tambah pengirim",
      placeholder: "alerts@yourbank.com",
      addButton: "Tambah",
      remove: "Hapus {sender}",
      open: "Pengirim dari bank",
    },
  },

  list: {
    title: "Transaksi",
    empty: "Belum ada transaksi.",
    add: "Tambah transaksi",
    source: {
      gmail: "Dari Gmail",
      manual: "Ditambahkan Anda",
      adjust: "Koreksi",
    },
    countsAsSpending: "Dihitung sebagai belanja",
    beforeStart: "Sebelum saldo awal; tidak dihitung",
    delete: "Hapus",
    deleteLabel: "Hapus {description}",
    noDescription: "Tanpa catatan",
  },

  form: {
    title: "Tambah transaksi",
    direction: "Jenis",
    credit: "Uang masuk",
    debit: "Uang keluar",
    amount: "Jumlah",
    date: "Tanggal",
    description: "Catatan",
    descriptionPlaceholder: "Belanja dapur, gaji, sewa…",
    save: "Tambah",
  },

  unreadable: {
    title: "Tidak terbaca ({count})",
    hint: "Ini tampak seperti email bank, tetapi kami tidak menemukan jumlah yang jelas, atau mata uangnya lain. Tambahkan sendiri atau abaikan.",
    addManually: "Tambah sendiri",
    dismiss: "Abaikan",
  },

  budgetLink: "Lihat batas belanja hari ini",
};
