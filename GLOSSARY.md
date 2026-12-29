# Zavia Invite

Platform SaaS undangan pernikahan digital untuk pasar Indonesia, di mana **Customer** membeli **Package** untuk **Template** tertentu dan mengelolanya melalui dashboard.

## Language

**Customer**:
Pemilik akun yang membeli **Package** dan mengelola satu atau lebih **Invitation** melalui dashboard.
_Avoid_: User, client, buyer, reseller, member

**Invitation**:
Satu situs undangan pernikahan digital milik seorang **Customer** yang terhubung ke satu **Template**, satu **Package**, dan memiliki URL publik berbasis slug (`/{slug}`).
_Avoid_: Undangan, event, project, website

**Template**:
Desain tata letak undangan pernikahan buatan tim internal yang memiliki susunan section tetap dan dikelompokkan ke dalam tingkatan akses tertentu sesuai **Package**.
_Avoid_: Theme, layout, skin

**Package**:
Tingkatan pembelian sekali bayar (*one-time payment*) untuk satu **Invitation** yang menentukan fitur yang terbuka, akses tier **Template**, kuota **Guest**, dan durasi **Active Period**.
_Avoid_: Plan, subscription, tier, langganan

**Order**:
Catatan transaksi pembelian **Package** awal maupun *upgrade* **Package** untuk satu **Invitation** oleh **Customer**, termasuk **Admin Fee** tetap sebesar Rp5.000 per transaksi.
_Avoid_: Invoice, bill, checkout, payment

**Admin Fee**:
Biaya tetap Rp5.000 yang dibebankan kepada **Customer** pada setiap transaksi **Order** untuk menutupi biaya layanan pembayaran; terpisah dari nilai **Package**.
_Avoid_: Service fee, biaya Midtrans, pajak

**Active Period**:
Rentang waktu sejak tanggal acara terakhir (6 bulan untuk Basic, 12 bulan untuk Premium dan Exclusive) di mana seluruh fitur **Package** pada **Invitation** aktif penuh sebelum memasuki status **Expired**.
_Avoid_: Masa aktif, expiry, validity

**Guest**:
Penerima undangan pernikahan yang membuka **Invitation** publik (tanpa login) untuk melihat informasi acara, mengirim konfirmasi kehadiran (**RSVP**), atau menulis ucapan (**Wishes**).
_Avoid_: Tamu, visitor, attendee, user

**Guest List**:
Daftar **Guest** yang dikelola **Customer** di dashboard (tersedia mulai **Package** Premium) untuk membuat **Personalized Link** dan melacak status kunjungan maupun **RSVP**.
_Avoid_: Contact list, daftar undangan, attendee list

**Personalized Link**:
Tautan unik menuju sebuah **Invitation** yang terhubung ke satu entri di **Guest List** untuk menampilkan nama **Guest** tersebut secara khusus dan dihitung ke dalam kuota **Package**.
_Avoid_: Custom link, link `?to=`, invite token

**RSVP**:
Konfirmasi kehadiran yang dikirim oleh **Guest** melalui halaman **Invitation** publik.
_Avoid_: Check-in, registrasi

**Wishes**:
Pesan ucapan dan doa yang ditulis oleh **Guest** di halaman **Invitation** publik (fitur **Package** Premium ke atas).
_Avoid_: Komentar, buku tamu, testimonial

**Digital Envelope**:
Bagian informasi pengiriman hadiah pada **Invitation** (mulai **Package** Premium) yang memuat rekening transfer serta alamat kado fisik yang dapat disalin oleh **Guest**.
_Avoid_: Angpao, donasi, gift registry

**Invitation Lifecycle**:
Status sebuah **Invitation** mulai dari **Draft** (dapat diedit & *preview* pribadi sebelum bayar), **Published** (sudah dibayar dan aktif penuh selama **Active Period** dengan `slug` terkunci), hingga **Expired** (melewati **Active Period**; URL tetap aktif dalam tampilan sederhana *read-only*, **Customer** tidak dapat mengedit atau mengunggah media baru, dan galeri dibatasi maksimal 2 foto).
_Avoid_: Project status, state

**Bilingual Translation**:
Fitur khusus **Package** Exclusive (aktif setelah pembayaran) untuk menerjemahkan konten **Invitation** antara bahasa Indonesia dan Inggris secara otomatis (dibatasi kuota *generate*) maupun suntingan manual oleh **Customer**.
_Avoid_: Multi-language, i18n, localization
