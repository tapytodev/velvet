export const footerData = {
  brand: "Velvet & Smoke",
  tagline: "Asmalı Mescit · İstanbul",
  description:
    "Pirinç ışığın altında, kadife perdelerin ardında — özenle damıtılmış bir gece.",
  columns: [
    {
      title: "Mekan",
      links: [
        { label: "Anasayfa", href: "/" },
        { label: "Hakkımızda", href: "/hakkimizda" },
        { label: "İletişim", href: "/iletisim" },
      ],
    },
    {
      title: "Bağlantı",
      links: [
        { label: "Instagram", href: "https://instagram.com/velvetandsmoke" },
        { label: "WhatsApp", href: "https://wa.me/905558889900" },
        { label: "hello@velvetandsmoke.com", href: "mailto:hello@velvetandsmoke.com" },
      ],
    },
  ],
  address: "Asmalı Mescit, Minare Sokak No:7, Beyoğlu / İstanbul",
  hours: "Salı — Pazar · 19:00 — 02:00 · Pazartesi kapalı",
} as const;
