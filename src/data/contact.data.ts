export const contactData = {
  hero: {
    eyebrow: "ZİYARET",
    title: "Perdenin ardındayız.",
    subtitle:
      "Masa rezervasyonu için WhatsApp en hızlı yol. Akşamın erken saatlerinde dönüş yapıyoruz.",
  },
  details: [
    {
      label: "ADRES",
      lines: ["Asmalı Mescit, Minare Sokak No:7", "Beyoğlu / İstanbul"],
      href: "https://maps.google.com/?q=Asmalı+Mescit+Beyoğlu+İstanbul",
      hrefLabel: "Haritada aç",
    },
    {
      label: "TELEFON",
      lines: ["0555 888 99 00"],
      href: "tel:+905558889900",
      hrefLabel: "Ara",
    },
    {
      label: "E-POSTA",
      lines: ["hello@velvetandsmoke.com"],
      href: "mailto:hello@velvetandsmoke.com",
      hrefLabel: "Mail gönder",
    },
    {
      label: "INSTAGRAM",
      lines: ["@velvetandsmoke"],
      href: "https://instagram.com/velvetandsmoke",
      hrefLabel: "Takip et",
    },
  ],
  hours: {
    label: "AÇILIŞ SAATLERİ",
    items: [
      { day: "Salı — Cuma", time: "19:00 — 02:00" },
      { day: "Cumartesi — Pazar", time: "19:00 — 02:00" },
      { day: "Pazartesi", time: "Kapalı" },
    ],
  },
  whatsapp: {
    eyebrow: "REZERVASYON",
    title: "Masanızı ayırtın",
    description:
      "Akşamın hangi saatinde, kaç kişi olacağınızı ve özel bir not (doğum günü, sürpriz, alerji) varsa belirtin.",
    label: "Masa rezervasyonu için yazın",
    href: "https://wa.me/905558889900?text=Merhaba%2C%20masa%20rezervasyonu%20yapt%C4%B1rmak%20istiyorum.",
  },
  mapImage:
    "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1600&q=85&auto=format&fit=crop",
} as const;
