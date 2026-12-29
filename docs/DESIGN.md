---
name: "Zavia — Platform Undangan Digital Pernikahan"
description: "Sistem desain editorial-modern untuk platform self-service undangan pernikahan digital di Indonesia, memadukan kehangatan kertas undangan klasik dengan kejelasan produk digital."
---

## Overview

Zavia adalah platform self-service undangan pernikahan digital untuk calon pengantin di Indonesia. Sistem desain ini memadukan keanggunan rumah percetakan undangan butik dengan kejelasan produk SaaS modern: permukaan kertas hangat berpadu dengan tinta marun botani yang dalam, aksen hijau sage, dan sentuhan perunggu sampanye.

Target audiens adalah pasangan muda Indonesia (B2C) yang menginginkan undangan digital yang rapi, cepat dibagikan lewat WhatsApp, dan tetap harmonis tanpa perlu repot mengatur warna atau tipografi secara manual.

## Colors

Palet warna menggunakan **Deep Botanical Maroon** sebagai tinta utama yang memberi kesan sakral, hangat, dan dewasa di atas permukaan **Warm Ivory** yang lembut. **Botanical Sage** hadir sebagai warna sekunder untuk status kesiapan dan elemen natural, sementara **Champagne Bronze** menjadi aksen hangat untuk detail istimewa.

- **Primary (`#4F1122`):** Tinta utama untuk CTA, judul penekanan, dan elemen aktif.
- **Secondary (`#496457`):** Hijau sage botani untuk badge kategori, aksen natural, dan indikator ramah.
- **Tertiary (`#3D2200` / `#D59F64`):** Perunggu sampanye untuk penanda paket unggulan dan detail editorial.
- **Surface (`#FFF8F7` & `#FAEAEB`):** Latar kertas hangat dengan kontainer bertingkat untuk memisahkan seksi tanpa garis berat.
- **Status Colors:** Hijau (`#1E6B43`) untuk sukses/terkonfirmasi, kuning/amber (`#9A6700`) untuk peringatan/ragu, merah (`#BA1A1A`) untuk error.

```yaml
colors:
  accent: "#B8864D"
  success: "#1E6B43"
  on-success: "#FFFFFF"
  warning: "#9A6700"
  on-warning: "#FFFFFF"
  light:
    primary: "#4F1122"
    on-primary: "#FFFFFF"
    primary-container: "#6B2737"
    on-primary-container: "#FFD9DE"
    secondary: "#496457"
    on-secondary: "#FFFFFF"
    secondary-container: "#CBEAD9"
    on-secondary-container: "#1B352A"
    tertiary: "#3D2200"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFEEDF"
    on-tertiary-container: "#482900"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F7"
    on-background: "#211A1B"
    surface: "#FFF8F7"
    surface-dim: "#E5D7D7"
    surface-bright: "#FFF8F7"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF0F1"
    surface-container: "#FAEAEB"
    surface-container-high: "#F4E5E6"
    surface-container-highest: "#EEDFE0"
    on-surface: "#211A1B"
    surface-variant: "#F5DDDF"
    on-surface-variant: "#534345"
    outline: "#867275"
    outline-variant: "#D8C1C3"
    inverse-surface: "#372E2F"
    inverse-on-surface: "#FCEDEE"
    inverse-primary: "#FFB2BE"
```

## Typography

Sistem tipografi memadukan **Cormorant Garamond** (regular dan *italic*, `wght@500;600;700`) untuk judul display dan tajuk editorial yang romantis, puitis, dan berwibawa layaknya surat undangan butik, **Manrope** yang modern dan bersih untuk teks antarmuka serta paragraf yang nyaman dibaca di ponsel, dan **Source Code Pro** untuk penanda mono (kode pesanan, slug URL, dan nomor rekening). Pada template undangan publik *Klasik Floral* dan pratinjaunya, **Pinyon Script** digunakan sebagai aksen kaligrafi monogram dan tajuk acara.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 38px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Layout desktop dirancang pada kanvas **1440px** dengan kontainer konten maksimum `1280px` dan margin sisi `64px` (menyusut ke `20px` di ponsel). Skala spasi berbasis kelipatan `4px` / `8px` menjaga ritme vertikal yang lapang pada Option A dan lebih terstruktur pada Option B.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-md: 64px
  section-lg: 96px
  page-margin: 64px
```

## Elevation & Depth

Hierarki visual dibangun melalui **garis pembatas tipis `1px` yang tegas** (`outline` dan `outline-variant`), kontras permukaan marun dalam (`primary`) terhadap gading hangat (`surface`) dan blush lembut (`surface-container-low` / `surface-container`), serta **tanpa bayangan jatuh** (`shadow-none`). Halaman editorial menggunakan kolom terbuka dengan garis pemisah vertikal/horizontal yang lapang, sedangkan antarmuka dashboard dan admin memakai kontainer berbingkai tipis `1px`.

## Shapes

Sistem bentuk mengikuti bahasa editorial modern yang selaras dengan landing page:
- **Tombol Aksi (Seluruh Platform):** Semua tombol utama, sekunder, dan outline pada halaman pemasaran, dashboard, editor, checkout, maupun admin menggunakan sudut persegi panjang halus (`4px` / `DEFAULT` / `rounded`), bukan pil penuh. Pada halaman pemasaran editorial, CTA juga dipadukan dengan ikon `arrow_outward` atau tautan teks bergaris bawah.
- **Kontainer & Lencana:** Halaman editorial memakai kolom terbuka dengan pembatas garis tipis (`hairline-divided`), sedangkan antarmuka dashboard dan admin memakai kartu `6px` (`md`) hingga `12px` (`xl`) dengan garis tepi `1px`. Lencana status ringkas (*Tayang*, *Draft*, *Aktif*) dan avatar inisial tetap menggunakan sudut `full` (`9999px`).

```yaml
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
```

## Motion & Micro-interaction

Gerakan terasa halus dan tenang seperti membuka lipatan undangan kertas. Transisi hover berlangsung cepat (`150ms`), sedangkan perpindahan tab atau akordeon FAQ melambat secara natural (`250ms`). Hormati `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Nada bicara:** Hangat, tulus, praktis, dan meyakinkan (Bahasa Indonesia alami untuk calon pengantin Indonesia, menghindari istilah teknis yang kaku).
- **Kapitalisasi:** Sentence case untuk judul editorial dan deskripsi; Title Case hanya untuk nama paket, kategori template, dan istilah acara resmi (Akad Nikah, Resepsi).
- **Label aksi:** Gunakan kata kerja yang jelas hasilnya: *Mulai Gratis*, *Lihat Katalog Template*, *Lihat Preview*, *Salin Rekening*.
- **Format angka & tanggal:** Gunakan format Indonesia (`Rp0`, `Rp99.000`, `14 Juni 2026`, `08.00 WIB`).

## Components

Spesifikasi visual dan markup komponen tersedia langsung pada sticker sheet HTML di direktori `components/`, dengan penanda komentar `<!-- COMPONENT: name -->`:

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-secondary`, `button-outline`, `button-destructive`, `button-icon`, `button-with-icon`, `button-editorial`, `button-editorial-link`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`, `typography-mono`
