/* Karya dan profil bawaan, dipakai bersama oleh index.html dan admin.html.
   Yang tersimpan lewat admin selalu menang. `seen` = versi tersimpan yang teksnya sudah
   dirapikan di file ini; begitu disimpan ulang di admin, teks dari admin yang dipakai. */
const DEFAULT_WORKS = [
  { id: 'dalam-lensa-dan-pita', seen: 1, year: '2026', client: 'Museum Mandiri', coverImage: 'img/panggung-dekat.jpg', focus: '50% 62%',
    title: 'Makan Malam Pembukaan Enchanted Garden', titleEn: 'Enchanted Garden Opening Dinner',
    summary: 'Makan malam bersama komunitas dan influencer di aula Museum Mandiri.', summaryEn: 'A dinner with communities and influencers in the Museum Mandiri hall.',
    categories: ['Event & Strategy', 'Photo & Video', 'MC & Host'],
    roles: [
      { name: 'MC', description: 'Menyusun cue card dan membawakan acara langsung di atas panggung.', descriptionEn: 'Wrote the cue cards and hosted live on stage.' },
      { name: 'Editing video', nameEn: 'Video editing', description: 'Membuat video bumper yang tampil di layar televisi di ruangan acara.', descriptionEn: 'Made the video bumper shown on the screens in the room.' } ] },
  { id: 'enchanted-garden-w2', year: '2026', client: 'Museum Mandiri', title: 'Enchanted Garden Week 2',
    summary: 'Aktivasi publik minggu kedua: pertunjukan budaya interaktif, Special Night Tour, dan kampanye publikasi digital.', summaryEn: 'Second week of public activations: interactive cultural performances, a Special Night Tour and a digital publicity campaign.',
    categories: ['Event & Strategy', 'Social Media', 'Spatial & Visual'],
    roles: [
      { name: 'Program acara', nameEn: 'Event programme', description: 'Menyusun jadwal dan alur Angklung Interaktif, Special Night Tour, dan Vocal Social Local.', descriptionEn: 'Planned the schedule and flow for Interactive Angklung, the Special Night Tour and Vocal Social Local.' },
      { name: 'Media sosial', nameEn: 'Social media', description: 'Membuat kalender konten, copywriting caption dan story, serta publikasi jadwal harian.', descriptionEn: 'Built the content calendar, wrote captions and stories, and published the daily schedule.' },
      { name: 'Desain grafis', nameEn: 'Graphic design', description: 'Mendesain aset promosi dan poster jadwal mingguan sesuai identitas visual Museum Mandiri.', descriptionEn: 'Designed promotional assets and weekly schedule posters in line with Museum Mandiri’s visual identity.' } ] },
  { id: 'transisi-light-festival', year: '2026', client: 'Museum Mandiri', title: 'TRANSISI, Light Festival',
    summary: 'Festival cahaya dan teater imersif di courtyard bersejarah Museum Mandiri.', summaryEn: 'A light festival and immersive theatre in the historic courtyard of Museum Mandiri.',
    categories: ['Event & Strategy', 'Spatial & Visual', 'Photo & Video'],
    roles: [
      { name: 'Event planner', description: 'Merancang alur cerita, pengalaman pengunjung, dan pembagian zona atraksi di courtyard.', descriptionEn: 'Planned the storyline, visitor experience and attraction zones in the courtyard.' },
      { name: 'Desain ruang', nameEn: 'Spatial design', description: 'Menata instalasi cahaya, arah pandang panggung, dan jalur sirkulasi pengunjung.', descriptionEn: 'Laid out the light installations, stage sightlines and visitor routes.' },
      { name: 'Desain grafis', nameEn: 'Graphic design', description: 'Mendesain poster utama dan identitas visual untuk semua kanal promosi.', descriptionEn: 'Designed the main poster and the visual identity for every promotion channel.' } ] },
  { id: 'dalam-lensa-28', year: '2026', client: 'Bank Mandiri', title: 'Dalam Lensa dan Pita', 
    summary: 'Perayaan ulang tahun ke-28 Bank Mandiri dengan pameran foto dan arsip kenangan.', summaryEn: 'Bank Mandiri’s 28th anniversary, celebrated with an exhibition of photographs and archives.',
    categories: ['Event & Strategy', 'MC & Host'],
    roles: [
      { name: 'Project officer', description: 'Mengoordinasikan rundown, tim lintas divisi, dan vendor.', descriptionEn: 'Coordinated the rundown, cross-division teams and vendors.' },
      { name: 'MC', description: 'Menyusun cue card dan membawakan acara langsung di atas panggung.', descriptionEn: 'Wrote the cue cards and hosted live on stage.' },
      { name: 'Program acara', nameEn: 'Event programme', description: 'Merancang urutan segmen seremonial dan aktivasi pengunjung.', descriptionEn: 'Planned the order of ceremonial segments and visitor activities.' } ] },
  { id: 'livin-campaigns', year: '2025', client: 'Bank Mandiri', title: "Livin' Tabungan Emas & Food Campaigns",
    summary: 'Kampanye visual digital untuk fitur Livin’ by Mandiri yang mengutamakan keterbacaan pesan dan kualitas photo compositing.', summaryEn: 'Digital campaign visuals for Livin’ by Mandiri features, focused on legible messages and photo compositing.',
    categories: ['Spatial & Visual', 'Social Media'],
    roles: [
      { name: 'Desain grafis', nameEn: 'Graphic design', description: 'Merancang layout, tipografi, dan hierarki visual sesuai brand guideline.', descriptionEn: 'Designed layout, type and visual hierarchy to the brand guidelines.' },
      { name: 'Branding', description: 'Menjaga konsistensi identitas visual kampanye di berbagai rasio layar dan kanal.', descriptionEn: 'Kept the campaign identity consistent across screen ratios and channels.' },
      { name: 'Media sosial', nameEn: 'Social media', description: 'Menyesuaikan konten untuk feed dan story.', descriptionEn: 'Adapted the content for feeds and stories.' } ] },
  { id: 'transisi-festival', seen: 1, year: '2026', client: 'Museum Mandiri', coverImage: 'img/mc-alumni.jpg', focus: '50% 35%',
    title: 'Kumpul Bolo Pisah, Alumni UMS', titleEn: 'Kumpul Bolo Pisah, UMS Alumni',
    summary: 'Salah satu acara pertamaku sebagai MC, setelah sebelumnya selalu bekerja di balik layar.', summaryEn: 'One of my first events as MC. Before that, I always worked behind the scenes.',
    categories: ['MC & Host', 'Spatial & Visual'],
    roles: [
      { name: 'MC', description: 'Membawakan acara bersama Imam Hanapi.', descriptionEn: 'Co-hosted with Imam Hanapi.' },
      { name: 'Desain grafis', nameEn: 'Graphic design', description: 'Mendesain poster utama dan visual bergerak untuk videotron.', descriptionEn: 'Designed the main poster and the moving visuals on the videotron.' } ] },
  { id: 'proj-48c0d149-aed8-428f-8dc3-318997d56baf', seen: 1, year: '2024', client: 'Tugas kuliah', clientEn: 'University project', coverImage: 'img/kuro.jpg', focus: '50% 60%',
    title: "Kuro's Journey to Get to Know Emotion",
    summary: 'Karya bersama Desty dan Mariska, dengan Kuro, si kucing hitam, sebagai tokoh utama.', summaryEn: 'Made with Desty and Mariska, starring Kuro the black cat.',
    categories: ['Spatial & Visual'],
    roles: [ { name: 'Project officer, desain grafis, desain ruang', nameEn: 'Project officer, graphic design, spatial design', description: '' } ] },
  { id: 'kuliner-pagi-malam', year: '2024', client: 'RPP / Kuliner', title: 'Kuliner Pagi Malam',
    summary: 'Video bumper dan logo outro berformat 16:9 untuk menutup video kuliner.', summaryEn: 'A 16:9 video bumper and logo outro for food videos.',
    categories: ['Photo & Video', 'Social Media'],
    roles: [
      { name: 'Editing video', nameEn: 'Video editing', description: 'Mengatur pacing akhir, sinkronisasi audio, dan transisi.', descriptionEn: 'Handled the final pacing, audio sync and transitions.' },
      { name: 'Fotografi', nameEn: 'Photography', description: 'Mengurasi dan mengolah foto makanan.', descriptionEn: 'Curated and retouched the food visuals.' } ] },
  { id: 'museum-mandiri-reports', year: '2025', client: 'Museum Mandiri', title: 'Laporan Operasional Museum Mandiri', titleEn: 'Museum Mandiri Operational Reports',
    summary: 'Sistem pelaporan dan kategorisasi jadwal acara untuk evaluasi manajemen dan perencanaan periode berikutnya.', summaryEn: 'A reporting and event-schedule system for management reviews and planning the next period.',
    categories: ['Event & Strategy'],
    roles: [
      { name: 'Wakil project officer', nameEn: 'Vice project officer', description: 'Membantu koordinasi harian dan memastikan semua checklist operasional terpenuhi.', descriptionEn: 'Supported daily coordination and made sure the operational checklist was completed.' },
      { name: 'Event planner', description: 'Menyusun rekapitulasi jadwal, kategori program, dan laporan akhir acara.', descriptionEn: 'Compiled schedule summaries, programme categories and final event reports.' } ] }
];
const DEFAULT_PROFILE = { seen: 3, photo: 'img/alya.jpg',
  bio: `Aku belajar Rekayasa Perangkat Lunak di Sekolah Menengah Kejuruan (SMK). Dari sana, ketertarikanku pada dunia digital dan kreativitas terus tumbuh, hingga aku menekuni desain multimedia sejak 2023.\n\nSekarang aku mendalami Desain Komunikasi Visual dan mengeksplorasi berbagai bidang kreatif: desain grafis, branding, media sosial, fotografi, videografi, dan manajemen acara.\n\nPortofolio ini merangkum perjalanan, proses, dan karyaku dalam memadukan kreativitas, teknologi, dan komunikasi visual.`,
  bioEn: `I studied Software Engineering at a vocational high school. My interest in digital and creative work kept growing from there, and I have focused on multimedia design since 2023.\n\nI now study Visual Communication Design and explore many creative fields: graphic design, branding, social media, photography, videography and event management.\n\nThis portfolio brings together my journey, process and work in combining creativity, technology and visual communication.` };
const CATEGORIES = [['Event & Strategy', 'Acara', 'Events'], ['Spatial & Visual', 'Desain', 'Design'], ['Social Media', 'Media sosial', 'Social media'], ['Photo & Video', 'Foto dan video', 'Photo and video'], ['MC & Host', 'MC', 'MC']];

/* Menggabungkan bawaan dengan isi /api/portfolio. version 0 = belum pernah disimpan. */
function mergePortfolio(rows) {
  const saved = new Map(rows.map(r => [r.id, r]));
  const join = (base, row) => {
    if (!row) return { ...base, version: 0 };
    if (row.version !== base.seen) return { focus: base.focus, ...row };
    const text = Object.fromEntries(Object.entries(base).filter(([k]) => !['coverImage', 'photo', 'seen'].includes(k)));
    return { ...row, ...text };
  };
  const works = DEFAULT_WORKS.filter(d => !saved.get(d.id)?.deleted).map(d => join(d, saved.get(d.id)));
  const own = new Set(DEFAULT_WORKS.map(d => d.id));
  const added = rows.filter(r => r.kind === 'project' && !r.deleted && !own.has(r.id));
  return {
    works: [...added, ...works].sort((a, b) => (parseInt(b.year) || 0) - (parseInt(a.year) || 0)),
    profile: join(DEFAULT_PROFILE, rows.find(r => r.kind === 'profile'))
  };
}
