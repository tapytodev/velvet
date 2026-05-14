export const locationData = {
  eyebrow: "ZİYARET",
  title: "Bizi bulun",
  address: {
    label: "ADRES",
    lines: ["Asmalı Mescit, Minare Sokak No:7", "Beyoğlu / İstanbul"],
  },
  hours: {
    label: "AÇILIŞ SAATLERİ",
    items: [
      { day: "Salı — Cuma", time: "19:00 — 02:00" },
      { day: "Cumartesi — Pazar", time: "19:00 — 02:00" },
      { day: "Pazartesi", time: "Kapalı" },
    ],
  },
  contact: {
    label: "REZERVASYON",
    phone: "0555 888 99 00",
    whatsapp:
      "https://wa.me/905558889900?text=Merhaba%2C%20masa%20rezervasyonu%20yapt%C4%B1rmak%20istiyorum.",
    whatsappLabel: "WhatsApp ile yazın",
  },
  mapImage:
    "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1400&q=85&auto=format&fit=crop",
} as const;
