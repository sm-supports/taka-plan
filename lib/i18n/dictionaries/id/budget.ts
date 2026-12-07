import type { Dictionary } from "../../types";

/** Daily spending planner: a month's budget split into a daily limit that carries over. */
export const budget: Dictionary["budget"] = {
  title: "Belanja harian",
  intro: "Tetapkan anggaran sebulan dan kami membaginya menjadi batas harian. Uang yang tidak terpakai pindah ke besok; belanja lebih akan diambil dari hari-hari berikutnya.",

  entry: {
    title: "Belanja harian",
    body: "Batas harian dari anggaran bulanan Anda, sisanya terbawa ke hari berikutnya.",
    today: "Hari ini: {amount}",
    open: "Buka",
  },

  setup: {
    label: "Anggaran belanja bulan ini",
    hint: "Yang Anda rencanakan untuk dibelanjakan bulan ini, setelah tabungan disisihkan.",
    fromPlan: "Anggaran menabung dulu Anda menyisakan {amount} untuk belanja tiap bulan, jadi kami isi angka itu. Ubah jika perlu.",
    start: "Mulai",
  },

  today: {
    label: "Hari ini bisa belanja",
    over: "Lebih {amount}",
    onTrack: "Sesuai rencana",
    spent: "Belanja hari ini: {amount}",
    left: "Sisa hari ini: {amount}",
  },

  figures: {
    perDay: "Batas harian",
    daysLeft: "Sisa hari",
    spentSoFar: "Sudah dibelanjakan",
    leftInPeriod: "Sisa bulan ini",
    budget: "Anggaran bulanan",
  },

  period: {
    label: "Bulan anggaran",
    calendar: "Bulan kalender",
    payday: "Gajian ke gajian",
    range: "{start} sampai {end}",
    noPayday: "Isi tanggal gajian di anggaran menabung dulu untuk memakai gajian ke gajian.",
  },

  days: {
    title: "Per hari",
    under: "Dalam batas",
    over: "Melebihi batas",
    future: "Belum tiba",
    dayLabel: "{date}: belanja {spent}, batas {available}",
  },

  spend: {
    add: "Tambah belanja",
    title: "Tambah belanja",
    amount: "Jumlah",
    note: "Untuk apa (opsional)",
    notePlaceholder: "Makan siang, ojek, pulsa…",
    save: "Tambah",
    todayTitle: "Belanja hari ini",
    empty: "Belum ada belanja hari ini.",
    fromBank: "Bank",
    remove: "Hapus",
    removeLabel: "Hapus {amount}",
  },

  change: "Ubah anggaran",
  bankNote: "Uang keluar dari notifikasi bank otomatis dihitung di sini. Hapus centang “Dihitung sebagai belanja” pada transaksi untuk mengecualikannya.",
  moneyLink: "Buka uang Anda",
};
