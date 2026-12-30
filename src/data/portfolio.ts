export type Lang = 'en' | 'id';

export interface BiText {
  en: string;
  id: string;
}

export interface FeedItem {
  id: string;
  account: string;
  title: string;
  desc: BiText;
  /** Number of carousel slides (>0), Instagram reel ID (string), or 0 for panoramic strip */
  meta?: number | string;
  views?: string;
}

export interface AccountInfo {
  key: string;
  tab: BiText;
  heading: BiText;
  description: BiText;
  link: string;
}

export interface BrandItem {
  name: string;
  role: BiText;
}

export interface CertificateItem {
  img: string;
  title: string;
  org: BiText;
  date: BiText;
}

export interface ReelItem {
  cover: string;
  title: string;
  views: string;
  igId: string;
  video?: string;
  isBest?: boolean;
}

export interface ResultTab {
  big: BiText;
  cap: BiText;
  stats: Array<{ val: string; label: BiText }>;
  heading: BiText;
  bars: Array<{ title: string; val: number; repostedBy?: string }>;
  footnote: BiText;
}

export interface ExperienceItem {
  category: 'c' | 'r' | 'a' | 's' | 't' | 'o';
  period: string | BiText;
  ongoing?: boolean;
  title: BiText;
  org: string | BiText;
}

export const SITE_URL = 'https://monicariin.github.io/Portfolio-monic-arindra/';

export const FEEDS: FeedItem[] = [
  { id: 'd1', account: 'i', title: 'Tips cari cuan tambahan', desc: { en: '168K views. How students can earn extra money', id: '168 rb tayangan. Cara cari uang tambahan selama kuliah' }, meta: 4, views: '168K' },
  { id: 't6', account: 't', title: 'Terangin', desc: { en: 'Terangin Daily Dump', id: 'Terangin Daily Dump' }, meta: 6 },
  { id: 'c1', account: 'c', title: 'Cahyan Legend', desc: { en: '“Legendary Crunch” product post', id: 'Post produk “Legendary Crunch”' } },
  { id: 'o1', account: 'l', title: 'Yummy', desc: { en: 'Seamless carousel template, 5 connected slides', id: 'Template carousel nyambung, 5 slide' }, meta: 0 },
  { id: 'q1', account: 'a', title: 'Tugas P1, P2, dan P3', desc: { en: 'Ansa Debat carousel on what each speaker does', id: 'Carousel Ansa Debat soal tugas tiap pembicara' }, meta: 4 },
  { id: 'p3', account: 'p', title: 'Goza Padel Club', desc: { en: '“Play hard, swing harder”', id: '“Play hard, swing harder”' } },
  { id: 'b1', account: 'b', title: 'Brosur Hiperkolesterolemia', desc: { en: 'Trifold health brochure', id: 'Brosur kesehatan lipat tiga' } },
  { id: 'p6', account: 'p', title: 'Padel Community Match', desc: { en: 'Event poster', id: 'Poster acara' } },
  { id: 'c6', account: 'c', title: 'Cahyan Legend', desc: { en: 'Four signature menus', id: 'Empat menu andalan' } },
  { id: 't5', account: 't', title: 'Terangin', desc: { en: 'Website update announcement', id: 'Pengumuman website baru' } },
  { id: 'y1', account: 'r', title: 'Bulan Rajab 1448 H', desc: { en: 'RDK 48 ITS. Concept, revisions and final check', id: 'RDK 48 ITS. Konsep, revisi, dan finalisasi' }, meta: 2 },
  { id: 'q2', account: 'a', title: 'Rebuttal 3 Lapis', desc: { en: 'Ansa Debat carousel on layered rebuttals', id: 'Carousel Ansa Debat soal bantahan berlapis' }, meta: 5 },
  { id: 'b2', account: 'b', title: 'Brosur Siaga Diare', desc: { en: 'Trifold brochure for parents of toddlers', id: 'Brosur lipat tiga untuk orang tua balita' } },
  { id: 'q3', account: 'a', title: 'Cara Bedah Mosi', desc: { en: 'Ansa Debat carousel on building a case', id: 'Carousel Ansa Debat soal menyusun case building' }, meta: 5 },
  { id: 'p4', account: 'p', title: 'Goza Padel Club', desc: { en: '“Match ready” post', id: 'Post “Match ready”' } },
  { id: 'z1', account: 'f', title: 'Open Recruitment Asdos Fisika', desc: { en: 'Orange series, recruitment carousel', id: 'Seri oranye, carousel rekrutmen' }, meta: 4 },
  { id: 'c3', account: 'c', title: 'Cahyan Legend', desc: { en: '“Comfort” soup post', id: 'Post kuah “Comfort”' } },
  { id: 't7', account: 't', title: 'Terangin', desc: { en: 'Terangin at Festival Riset dan Inovasi', id: 'Terangin at Festival Riset dan Inovasi' }, meta: 5 },
  { id: 'm1', account: 'm', title: 'Miwang', desc: { en: 'Coming soon banner across the feed', id: 'Banner coming soon sepanjang feed' } },
  { id: 'c5', account: 'c', title: 'Cahyan Legend', desc: { en: '“Warm the Legend” dumpling post', id: 'Post siomay “Warm the Legend”' } },
  { id: 'b3', account: 'b', title: 'Brosur Diabetes Tipe II', desc: { en: 'Trifold health brochure', id: 'Brosur kesehatan lipat tiga' } },
  { id: 'p1', account: 'p', title: 'Goza Padel Club', desc: { en: '“Morning Power Up”', id: '“Morning Power Up”' } },
  { id: 'q4', account: 'a', title: '3 Pilihan Stance Tim Kontra', desc: { en: 'Ansa Debat carousel for the opposition side', id: 'Carousel Ansa Debat untuk tim kontra' }, meta: 5 },
  { id: 'b4', account: 'b', title: 'Brosur Patuh Minum Obat', desc: { en: 'Trifold brochure on hypertension', id: 'Brosur lipat tiga hipertensi' } },
  { id: 'c2', account: 'c', title: 'Cahyan Legend', desc: { en: '“100% Pure Meat” post', id: 'Post “100% Pure Meat”' } },
  { id: 'p2', account: 'p', title: 'Goza Padel Club', desc: { en: 'Logo cover', id: 'Cover logo' } },
  { id: 'q5', account: 'a', title: 'Teknik “Comparing Worlds”', desc: { en: 'Ansa Debat carousel on closing a debate', id: 'Carousel Ansa Debat soal menutup perdebatan' }, meta: 5 },
  { id: 'q6', account: 'a', title: 'Argumen Bagus Tapi Tetap Kalah?', desc: { en: 'Ansa Debat carousel on signposting', id: 'Carousel Ansa Debat soal teknik signposting' }, meta: 5 },
  { id: 'b5', account: 'b', title: 'Littleworks', desc: { en: 'Flyer design', id: 'Desain flyer' } },
  { id: 'c4', account: 'c', title: 'Cahyan Legend', desc: { en: '“Pengen ngemil?” snack post', id: 'Post camilan “Pengen ngemil?”' } },
  { id: 'p5', account: 'p', title: 'Goza Padel Club', desc: { en: 'Community match recap', id: 'Rekap community match' } },
  { id: 'm2', account: 'm', title: 'Miwang', desc: { en: 'Bottle label design', id: 'Desain label botol' } },
  { id: 'y2', account: 'r', title: 'Tipe-tipe Mahasiswa Setelah EAS', desc: { en: 'RDK 48 ITS. Concept, revisions and final check', id: 'RDK 48 ITS. Konsep, revisi, dan finalisasi' }, meta: 6 },
  { id: 'y3', account: 'r', title: 'Filosofi Warna', desc: { en: 'RDK 48 ITS. Concept, revisions and final check', id: 'RDK 48 ITS. Konsep, revisi, dan finalisasi' }, meta: 2 },
  { id: 'y4', account: 'r', title: 'Filosofi Logo', desc: { en: 'RDK 48 ITS. Concept, revisions and final check', id: 'RDK 48 ITS. Konsep, revisi, dan finalisasi' }, meta: 4 },
  { id: 'y5', account: 'r', title: 'Infaq Ramadan', desc: { en: 'RDK 48 ITS. Concept, revisions and final check', id: 'RDK 48 ITS. Konsep, revisi, dan finalisasi' } },
  { id: 'y6', account: 'r', title: 'Kafilah Firdaus', desc: { en: 'RDK 48 ITS. Concept, revisions and final check', id: 'RDK 48 ITS. Konsep, revisi, dan finalisasi' } },
  { id: 'w1', account: 'j', title: 'Sertifikat Peserta', desc: { en: 'J-Fest 37. Concept, revisions and final check', id: 'J-Fest 37. Konsep, revisi, dan finalisasi' }, meta: 3 },
  { id: 'w2', account: 'j', title: 'J-Fest x Fotoyu', desc: { en: 'J-Fest 37. Concept, revisions and final check', id: 'J-Fest 37. Konsep, revisi, dan finalisasi' } },
  { id: 'w3', account: 'j', title: 'Do and Don’t Fun Run 5K', desc: { en: 'J-Fest 37. Concept, revisions and final check', id: 'J-Fest 37. Konsep, revisi, dan finalisasi' }, meta: 2 },
  { id: 'j1', account: 'j', title: 'Rundown Fun Run 5K', desc: { en: 'J-Fest 37. Concept, revisions and final check', id: 'J-Fest 37. Konsep, revisi, dan finalisasi' } },
  { id: 'j2', account: 'j', title: 'Teknis Pemenuhan SKEM', desc: { en: 'J-Fest 37. Concept, revisions and final check', id: 'J-Fest 37. Konsep, revisi, dan finalisasi' } },
  { id: 'w4', account: 'j', title: 'Do and Don’t Peserta Kajian', desc: { en: 'J-Fest 37. Concept, revisions and final check', id: 'J-Fest 37. Konsep, revisi, dan finalisasi' }, meta: 3 },
  { id: 'e2', account: 'f', title: 'H-1 Oprec Asdos Fisika', desc: { en: 'Orange series, countdown', id: 'Seri oranye, hitung mundur' } },
  { id: 'e3', account: 'f', title: 'H-5 Oprec Asdos Fisika', desc: { en: 'Orange series, countdown', id: 'Seri oranye, hitung mundur' } },
  { id: 'z2', account: 'f', title: 'Recruitment Asdos Fisika is Open', desc: { en: 'Blue series, recruitment carousel', id: 'Seri biru, carousel rekrutmen' }, meta: 4 },
  { id: 'z3', account: 'f', title: 'Open Recruitment Extended', desc: { en: 'Blue series', id: 'Seri biru' } },
  { id: 'z4', account: 'f', title: 'H-1 Open Recruitment', desc: { en: 'Blue series, countdown', id: 'Seri biru, hitung mundur' } },
  { id: 'r1', account: 't', title: 'Definisi “makan” kita berbeda', desc: { en: 'Reel for @teranginits', id: 'Reels untuk @teranginits' }, meta: 'DdTwHLzyVzk' },
  { id: 'u2', account: 't', title: 'Apa yang menarik di Terangin?', desc: { en: 'Reel for @teranginits', id: 'Reels untuk @teranginits' }, meta: 'DdQRqjuyc3L' },
  { id: 'u3', account: 't', title: 'Terangin at RENex Summit 2026', desc: { en: 'Reel for @teranginits', id: 'Reels untuk @teranginits' }, meta: 'DYpa7mnygpT' },
  { id: 'h4', account: 'k', title: 'Program Akselerasi Mandapro Exist', desc: { en: 'Three posts that join into one banner, edited by me', id: 'Tiga postingan yang menyambung jadi satu banner, editanku' } },
  { id: 'h5', account: 'k', title: 'Sejarah Layanan Akselerasi', desc: { en: 'Accelerated program feed, edited by me', id: 'Feed program akselerasi, editanku' }, meta: 3 },
  { id: 'h6', account: 'k', title: 'Filosofi Logo', desc: { en: 'Accelerated program feed, edited by me', id: 'Feed program akselerasi, editanku' }, meta: 2 },
  { id: 'h7', account: 'k', title: 'Tahukah Anda? Apa itu Akselerasi', desc: { en: 'Accelerated program feed, edited by me', id: 'Feed program akselerasi, editanku' }, meta: 2 },
  { id: 'o2', account: 'l', title: 'Out of Office', desc: { en: 'Seamless carousel template, 5 connected slides', id: 'Template carousel nyambung, 5 slide' }, meta: 0 },
  { id: 'o3', account: 'l', title: 'Campus Diaries', desc: { en: 'Seamless carousel template, 5 connected slides', id: 'Template carousel nyambung, 5 slide' }, meta: 0 },
  { id: 'o4', account: 'l', title: 'Rumah', desc: { en: 'Seamless carousel template, 5 connected slides', id: 'Template carousel nyambung, 5 slide' }, meta: 0 },
  { id: 'o5', account: 'l', title: 'ZEST', desc: { en: 'Seamless carousel template, 5 connected slides', id: 'Template carousel nyambung, 5 slide' }, meta: 0 },
  { id: 'd2', account: 'i', title: 'Barang wajib maba pas awal ngekos', desc: { en: '63.1K views. A checklist for students moving into their first room', id: '63,1 rb tayangan. Checklist barang buat anak kos baru' }, meta: 6, views: '63.1K' },
  { id: 'd3', account: 'i', title: 'Cara jadi asdos/aslab', desc: { en: '51.7K views. How to become a teaching or lab assistant', id: '51,7 rb tayangan. Cara daftar jadi asdos atau aslab' }, meta: 4, views: '51.7K' },
  { id: 'd4', account: 'i', title: 'Ngerasa salah jurusan padahal masih maba?', desc: { en: '21.4K views. What to do before switching majors', id: '21,4 rb tayangan. Yang perlu dilakuin sebelum pindah jurusan' }, meta: 6, views: '21.4K' },
  { id: 'd5', account: 'i', title: '4 tips survive di perkuliahan', desc: { en: '17.3K views. Four survival tips for new students', id: '17,3 rb tayangan. Empat tips bertahan buat mahasiswa baru' }, meta: 4, views: '17.3K' },
  { id: 'd6', account: 'i', title: 'Apa yang harus kita lakukan setelah gagal?', desc: { en: '12.4K views. Getting back up after failing', id: '12,4 rb tayangan. Cara bangkit lagi habis gagal' }, meta: 7, views: '12.4K' },
  { id: 'd7', account: 'i', title: 'Ngapain sih perempuan sekolah tinggi-tinggi?', desc: { en: '10.8K views. On women and higher education, with STYLE Edutrip', id: '10,8 rb tayangan. Soal perempuan dan kuliah tinggi, bareng STYLE Edutrip' }, meta: 7, views: '10.8K' },
];

export const ACCOUNTS: AccountInfo[] = [
  {
    key: '',
    tab: { en: 'All', id: 'Semua' },
    heading: { en: 'All accounts', id: 'Semua akun' },
    description: { en: 'Designs I made, plus campus projects where I led the concept.', id: 'Desain buatanku, ditambah proyek kampus yang konsepnya aku pimpin.' },
    link: '',
  },
  {
    key: 'i',
    tab: { en: 'My account', id: 'Akun pribadi' },
    heading: { en: '@monicarindra_', id: '@monicarindra_' },
    description: { en: 'Carousels from my own account, most viewed first. View counts are from my 2026 portfolio.', id: 'Carousel dari akunku sendiri, urut dari tayangan terbanyak. Angka tayangan dari portofolio 2026.' },
    link: 'monicarindra_',
  },
  {
    key: 't',
    tab: { en: 'Terangin', id: 'Terangin' },
    heading: { en: '@teranginits', id: '@teranginits' },
    description: { en: 'Wind-energy startup. I work as media and branding staff.', id: 'Startup energi angin. Aku staf media dan branding di sini.' },
    link: 'teranginits',
  },
  {
    key: 'a',
    tab: { en: 'Ansa Debat', id: 'Ansa Debat' },
    heading: { en: '@ansadebat', id: '@ansadebat' },
    description: { en: 'Debate academy. Educational carousels, each with its own cast of characters.', id: 'Akademi debat. Carousel edukasi dengan karakter khas di tiap topik.' },
    link: 'ansadebat',
  },
  {
    key: 'c',
    tab: { en: 'Cahyan Legend', id: 'Cahyan Legend' },
    heading: { en: '@cahyanlegend_cateringciksiu', id: '@cahyanlegend_cateringciksiu' },
    description: { en: 'Catering brand. Product and menu posts.', id: 'Brand katering. Post produk dan menu.' },
    link: 'cahyanlegend_cateringciksiu',
  },
  {
    key: 'p',
    tab: { en: 'Goza Padel', id: 'Goza Padel' },
    heading: { en: 'Goza Padel Club', id: 'Goza Padel Club' },
    description: { en: 'Padel community. Feed posts and event poster.', id: 'Komunitas padel. Post feed dan poster acara.' },
    link: '',
  },
  {
    key: 'm',
    tab: { en: 'Miwang', id: 'Miwang' },
    heading: { en: '@miwang.id', id: '@miwang.id' },
    description: { en: 'Shallot oil. Feed banner and bottle label.', id: 'Minyak bawang merah. Banner feed dan label botol.' },
    link: 'miwang.id',
  },
  {
    key: 'f',
    tab: { en: 'Asdos Fisika', id: 'Asdos Fisika' },
    heading: { en: '@asdosfisikaits', id: '@asdosfisikaits' },
    description: { en: 'Physics teaching assistants at ITS. I edited the orange and blue recruitment series.', id: 'Asisten dosen Fisika ITS. Seri rekrutmen oranye dan biru ini editanku.' },
    link: 'asdosfisikaits',
  },
  {
    key: 'r',
    tab: { en: 'RDK ITS', id: 'RDK ITS' },
    heading: { en: '@rdk.its', id: '@rdk.its' },
    description: { en: 'Ramadan on campus. Head of the Media Unit, leading branding and marketing, media production, creative design and website development. My part is the concept, revisions and final check.', id: 'Ramadan di Kampus. Kepala Unit Media, membawahi branding dan marketing, media production, desain kreatif, dan website development. Bagianku konsep, revisi, dan finalisasi.' },
    link: 'rdk.its',
  },
  {
    key: 'j',
    tab: { en: 'J-Fest 37', id: 'J-Fest 37' },
    heading: { en: '@jfest.37', id: '@jfest.37' },
    description: { en: 'JMMI Festival. Head of the Media Division, leading branding, media production and creative design. My part was the concept, revisions and final check.', id: 'JMMI Festival. Kepala Divisi Media, membawahi subdivisi branding, media production, dan desain kreatif. Bagianku konsep, revisi, dan finalisasi.' },
    link: 'jfest.37',
  },
  {
    key: 'k',
    tab: { en: 'Akselerasi', id: 'Akselerasi' },
    heading: { en: '@akselerasi.maxist', id: '@akselerasi.maxist' },
    description: { en: 'Accelerated program at MAN 2 Kota Probolinggo. Edited by me.', id: 'Layanan akselerasi MAN 2 Kota Probolinggo. Editanku.' },
    link: 'akselerasi.maxist',
  },
  {
    key: 'l',
    tab: { en: 'Carousel templates', id: 'Template carousel' },
    heading: { en: '@arindrawwr', id: '@arindrawwr' },
    description: { en: 'Ready-to-edit Canva carousel templates I design. Every set is one long picture, so drag it sideways. Five of my 25 sets; the photos are placeholders.', id: 'Template carousel Canva siap edit buatanku. Tiap set itu satu gambar panjang yang nyambung, jadi tinggal digeser. Lima dari 25 set; fotonya cuma contoh.' },
    link: 'https://lynk.id/arindrawwr',
  },
  {
    key: 'b',
    tab: { en: 'Brochures', id: 'Brosur' },
    heading: { en: 'Brochures and flyers', id: 'Brosur dan flyer' },
    description: { en: 'Print work: health trifolds and a business flyer.', id: 'Karya cetak: brosur kesehatan lipat tiga dan flyer bisnis.' },
    link: '',
  },
];

export const BRANDS: BrandItem[] = [
  { name: 'PT Terangin Terang Sedunia', role: { en: 'Media and branding staff', id: 'Staf media dan branding' } },
  { name: 'Bank BRI', role: { en: 'Student ambassador', id: 'Student ambassador' } },
  { name: 'Vidio', role: { en: 'Student affiliate', id: 'Afiliasi mahasiswa' } },
  { name: 'Blackbox AI', role: { en: 'Trial content creator', id: 'Trial content creator' } },
  { name: 'Gradient', role: { en: 'Ambassador', id: 'Ambassador' } },
  { name: 'Ruangguru Privat', role: { en: 'Collab and endorsement', id: 'Kolaborasi dan endorse' } },
  { name: 'twostrap.id', role: { en: 'Collab and endorsement', id: 'Kolaborasi dan endorse' } },
  { name: 'style.edutrip', role: { en: 'Collab and endorsement', id: 'Kolaborasi dan endorse' } },
  { name: 'photomatics.id', role: { en: 'Collab and endorsement', id: 'Kolaborasi dan endorse' } },
  { name: 'kostcare.sby', role: { en: 'Collab and endorsement', id: 'Kolaborasi dan endorse' } },
  { name: 'memoji.studio', role: { en: 'Collab and endorsement', id: 'Kolaborasi dan endorse' } },
  { name: 'memorylane.id', role: { en: 'Collab and endorsement', id: 'Kolaborasi dan endorse' } },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    img: 's1',
    title: 'Navigate Your Future, Unlock Your Potential',
    org: { en: 'Sharing Session Devcare, Development Studies, ITS', id: 'Sharing Session Devcare, Studi Pembangunan ITS' },
    date: { en: '6 November 2026', id: '6 November 2026' },
  },
  {
    img: 's2',
    title: 'ROTASHIP 2026 “Break The Code”',
    org: { en: 'Geophysical Engineering Student Association, ITS', id: 'Himpunan Mahasiswa Teknik Geofisika ITS' },
    date: { en: '31 October 2026', id: '31 Oktober 2026' },
  },
  {
    img: 's3',
    title: 'Basic Media Schooling 2026',
    org: { en: 'HIMATEKINS ITS', id: 'HIMATEKINS ITS' },
    date: { en: '11 September 2026', id: '11 September 2026' },
  },
  {
    img: 's4',
    title: 'Shaping a Noble Identity: Build Your Personal Brand',
    org: { en: 'Student Ambassador Upgrading, OMITS 19th', id: 'Upgrading Student Ambassador OMITS 19th' },
    date: { en: '29 August 2026', id: '29 Agustus 2026' },
  },
  {
    img: 's5',
    title: 'Student Ambassador Upgrading',
    org: { en: '11th Physics Summit, HIMASIKA ITS', id: '11th Physics Summit, HIMASIKA ITS' },
    date: { en: '23 August 2026', id: '23 Agustus 2026' },
  },
];

export const REELS: ReelItem[] = [
  { cover: 'd0', title: 'If u need… jasa edit', views: '6.5K', igId: 'Dhe6JH_Pm8k', isBest: true },
  { cover: 'r2', title: 'POV: asdos ngoreksi jawaban ujian', views: '562K', igId: 'Dd3y3DePSmM' },
  { cover: 'v2', title: '“Sayang, cara jawab ini gimana?”', views: '368K', igId: 'DbnD6YbvAPp' },
  { cover: 'v3', title: 'Mama, aku Fisika (bukan DKV)', views: '285K', igId: 'DVo1iGeE5t4' },
  { cover: 'v4', title: 'Jedag-jedug sampai videotron ITS', views: '155K', igId: 'C-RO1VhS-Rj' },
  { cover: 'v5', title: '19 snack untuk 19 tahunku', views: '92.9K', igId: 'DgHifbrvw8s' },
  { cover: 'v6', title: 'Princess is wanna have fun!', views: '71.8K', igId: 'DIi6n-XvTOQ' },
  { cover: 'v7', title: 'Pas bikin cheatsheet', views: '48.8K', igId: 'Dey7ze1P96s' },
  { cover: 'r6', title: 'Apa itu bom nuklir?', views: '38.5K', igId: 'DMcnl76vzm6' },
  { cover: 'r3', title: 'ITS', views: '13K', igId: 'Dcdj2AqPXSn' },
  { cover: 'r4', title: 'Mau dapat nilai fisika bagus?', views: '7.9K', igId: 'De1Bbrlv6gw' },
  { cover: 'r1', title: 'Definisi “makan” kita berbeda', views: '7.2K', igId: 'DdTwHLzyVzk' },
  { cover: 'r8', title: '“Udah cantik, pinter lagi”', views: '6.6K', igId: 'DQBOv-uj8K8' },
  { cover: 'r7', title: '3 hal yang harus kalian tau!', views: '6.2K', igId: 'DQn6hwAD7lM' },
  { cover: 'r5', title: 'Jambore Nasional AMKI Muda 2025', views: '', igId: 'DQlJ_IZCX5K' },
];

export const RESULTS: Record<'ig' | 'tt', ResultTab> = {
  ig: {
    big: { en: '1,243,592', id: '1.243.592' },
    cap: { en: 'reach on Instagram, @monicarindra_', id: 'jangkauan di Instagram, @monicarindra_' },
    stats: [
      { val: '71,678', label: { en: 'interactions', id: 'interaksi' } },
      { val: '5,691', label: { en: 'followers', id: 'pengikut' } },
      { val: '42,000+', label: { en: 'likes', id: 'suka' } },
      { val: '4,900+', label: { en: 'saves', id: 'simpan' } },
    ],
    heading: { en: 'Popular carousels, by views', id: 'Carousel populer menurut tayangan' },
    bars: [
      { title: 'Tips cari cuan tambahan', val: 168 },
      { title: 'Barang wajib maba pas awal ngekos', val: 63.1 },
      { title: 'Cara jadi asdos / aslab', val: 51.7 },
      { title: 'Salah jurusan padahal masih maba?', val: 21.4 },
    ],
    footnote: { en: 'From my Instagram insights and profile grid.', id: 'Dari insight Instagram dan grid profilku.' },
  },
  tt: {
    big: { en: '1.3M', id: '1,3 jt' },
    cap: { en: 'reach on TikTok, @namakumonic', id: 'jangkauan di TikTok, @namakumonic' },
    stats: [
      { val: '173K', label: { en: 'likes', id: 'suka' } },
      { val: '19K+', label: { en: 'profile views', id: 'kunjungan profil' } },
      { val: '7.2K+', label: { en: 'shares', id: 'dibagikan' } },
    ],
    heading: { en: 'Top videos by views, past 365 days', id: 'Video teratas menurut tayangan, 365 hari terakhir' },
    bars: [
      { title: 'BK bukan halanganku untuk memilih ITS', val: 553 },
      { title: 'Hal lumrah di ITS', val: 201, repostedBy: '@arek.its' },
      { title: 'SEBIRU ITS', val: 120 },
      { title: 'Ayo masuk ITS adik-adik', val: 31, repostedBy: '@seputarits' },
    ],
    footnote: { en: 'From my TikTok analytics.', id: 'Dari analitik TikTok-ku.' },
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  { category: 'c', period: '2025–', ongoing: true, title: { en: 'Media and Branding Staff', id: 'Staf Media dan Branding' }, org: 'PT Terangin Terang Sedunia' },
  { category: 'c', period: '2025–2026', title: { en: 'BRILiaN Student Ambassador', id: 'BRILiaN Student Ambassador' }, org: 'Bank BRI' },
  { category: 'c', period: '2026', title: { en: 'Brand collaborations and endorsements', id: 'Kolaborasi dan endorse brand' }, org: 'Ruangguru Privat, style.edutrip, twostrap.id, photomatics.id, kostcare.sby, memoji.studio, memorylane.id' },
  { category: 'c', period: '2025–2026', title: { en: 'Content creator and campus affiliate', id: 'Content creator dan afiliasi kampus' }, org: 'Vidio, Blackbox AI, digitalbrandingsby' },
  { category: 'r', period: '2026–', ongoing: true, title: { en: 'Research Intern (early stage)', id: 'Peneliti magang (tahap awal)' }, org: { en: 'National Research and Innovation Agency (BRIN)', id: 'Badan Riset dan Inovasi Nasional (BRIN)' } },
  { category: 'a', period: '2026', title: { en: '2nd place, Musabaqah Da’i (Islamic public speaking)', id: 'Juara 2 Musabaqah Da’i' }, org: 'MTQ ITS 2026' },
  { category: 'a', period: '2025', title: { en: 'Karya Salemba Empat Scholarship', id: 'Beasiswa Karya Salemba Empat' }, org: 'KSE' },
  { category: 'a', period: '2024', title: { en: 'Bintang Beasiswa, 1 of 80 from 13,000+ applicants', id: 'Bintang Beasiswa, 1 dari 80 dari 13.000+ pendaftar' }, org: 'Glow & Lovely, Batch 8' },
  { category: 'a', period: '2024', title: { en: '2nd place, National Scientific Essay', id: 'Juara 2 Esai Ilmiah Nasional' }, org: 'Indonesian Corrosion Week, ITS' },
  { category: 'a', period: '2024', title: { en: 'Winner, Influencer Duta GenRe', id: 'Pemenang Influencer Duta GenRe' }, org: 'Probolinggo' },
  { category: 'a', period: '2023', title: { en: 'Top semifinalist of 309 teams', id: 'Semifinalis teratas dari 309 tim' }, org: 'Samsung Solve for Tomorrow' },
  { category: 'a', period: '2023', title: { en: 'Finalist, programming and Excel', id: 'Finalis pemrograman dan Excel' }, org: 'PROCOMMIT V13, ITS' },
  { category: 'a', period: '2023', title: { en: '1st place, debate', id: 'Juara 1 debat' }, org: 'Faperta Fair, Universitas Panca Marga' },
  { category: 'a', period: '2023', title: { en: '4th place, integrated physics (city level)', id: 'Juara 4 fisika terintegrasi (tingkat kota)' }, org: 'Madrasah Science Competition' },
  { category: 't', period: '2024–', ongoing: true, title: { en: 'Physics Teaching Assistant', id: 'Asisten dosen Fisika' }, org: 'Institut Teknologi Sepuluh Nopember' },
  { category: 't', period: '2024–', ongoing: true, title: { en: 'Freelance tutor, kindergarten and elementary', id: 'Tutor lepas TK dan SD' }, org: '' },
  { category: 't', period: '2024', title: { en: 'Assistant Physics Olympiad Tutor', id: 'Asisten tutor Olimpiade Fisika' }, org: 'Ambiscamp' },
  { category: 's', period: { en: 'Nov 2026', id: 'Nov 2026' }, title: { en: 'Navigate Your Future, Unlock Your Potential', id: 'Navigate Your Future, Unlock Your Potential' }, org: { en: 'Sharing Session Devcare, Development Studies, ITS', id: 'Sharing Session Devcare, Studi Pembangunan ITS' } },
  { category: 's', period: { en: 'Oct 2026', id: 'Okt 2026' }, title: { en: 'ROTASHIP 2026 “Break The Code”', id: 'ROTASHIP 2026 “Break The Code”' }, org: { en: 'Geophysical Engineering Student Association, ITS', id: 'Himpunan Mahasiswa Teknik Geofisika ITS' } },
  { category: 's', period: 'Sep 2026', title: { en: 'Basic Media Schooling 2026', id: 'Basic Media Schooling 2026' }, org: 'HIMATEKINS ITS' },
  { category: 's', period: { en: 'Aug 2026', id: 'Agu 2026' }, title: { en: 'Shaping a Noble Identity: Build Your Personal Brand', id: 'Shaping a Noble Identity: Build Your Personal Brand' }, org: { en: 'Student Ambassador Upgrading, OMITS 19th', id: 'Upgrading Student Ambassador OMITS 19th' } },
  { category: 's', period: { en: 'Aug 2026', id: 'Agu 2026' }, title: { en: 'Student Ambassador Upgrading', id: 'Upgrading Student Ambassador' }, org: { en: '11th Physics Summit, HIMASIKA ITS', id: '11th Physics Summit, HIMASIKA ITS' } },
  { category: 's', period: '2022–2025', title: { en: 'Invited speaker', id: 'Pembicara undangan' }, org: 'Duta Pelajar Juara Indonesia, GenRe Probolinggo, Silasnum Education, PRODISTIK ITS' },
  { category: 'o', period: '2026–', ongoing: true, title: { en: 'Head of Media Unit', id: 'Kepala Unit Media' }, org: { en: 'RDK 48 ITS: branding and marketing, media production, creative design, website development', id: 'RDK 48 ITS: branding dan marketing, media production, desain kreatif, website development' } },
  { category: 'o', period: '2026', title: { en: 'Head of Media Division', id: 'Kepala Divisi Media' }, org: { en: 'J-Fest 37, JMMI ITS: branding, media production, creative design', id: 'J-Fest 37, JMMI ITS: branding, media production, desain kreatif' } },
  { category: 'o', period: '2025', title: { en: 'Academics Officer, and MC at the 26th ISITIA', id: 'Pengurus Akademik, dan MC ISITIA ke-26' }, org: 'ITS IEEE Student Branch' },
  { category: 'o', period: '2025–', ongoing: true, title: { en: 'Treasurer, Head of Event Division, event staff', id: 'Bendahara, Kepala Divisi Acara, staf acara' }, org: 'JMMI ITS' },
  { category: 'o', period: '2025', title: { en: 'Vice Head of Media Division', id: 'Wakil Kepala Divisi Media' }, org: 'PKKMB TPKI ITS' },
  { category: 'o', period: '2025', title: { en: 'MC and Liaison Officer, Procommit V15', id: 'MC dan Liaison Officer, Procommit V15' }, org: 'PRODISTIK ITS' },
  { category: 'o', period: '2025', title: { en: 'Ambassador, mentor and analyst', id: 'Ambassador, mentor, dan analis' }, org: 'Physics Summit 10th, ITS CAMP, AKSI NIRWASITA' },
  { category: 'o', period: '2024–2026', title: { en: 'Committee: branding, event, marketing, ambassador', id: 'Panitia: branding, acara, marketing, ambassador' }, org: 'RDK ITS, ITS Bersholawat, UKM Football Arena Harmoni, UKM Expo ITS' },
];

export const EXPERIENCE_TABS: Array<{ key: '' | ExperienceItem['category']; label: BiText }> = [
  { key: '', label: { en: 'All', id: 'Semua' } },
  { key: 'c', label: { en: 'Creative', id: 'Kreatif' } },
  { key: 'r', label: { en: 'Research', id: 'Riset' } },
  { key: 'a', label: { en: 'Awards', id: 'Prestasi' } },
  { key: 's', label: { en: 'Speaker', id: 'Pemateri' } },
  { key: 't', label: { en: 'Teaching', id: 'Mengajar' } },
  { key: 'o', label: { en: 'Organizations', id: 'Organisasi' } },
];

export const rb = (v: string) => v.replace('.', ',').replace('K', ' rb');
