// ===== DATA: edit di sini. Untuk ganti foto, taruh di assets/ lalu ubah path-nya. =====
const SITE = 'https://smkti-baliglobal.sch.id/';
const jurusan = [ // [nama, foto, deskripsi singkat, detail]
  ['Rekayasa Perangkat Lunak', 'gambar/jurusan/rpl.png', 'Membangun aplikasi dan perangkat lunak.', 'Pemrograman web, basis data, pembuatan aplikasi dan game, hingga penerapan kecerdasan buatan.'],
  ['Teknik Komputer dan Jaringan', 'gambar/jurusan/tkj.png', 'Merakit dan mengelola jaringan.', 'Merakit, mengelola, dan memelihara komputer serta infrastruktur jaringan.'],
  ['Desain Komunikasi Visual', 'gambar/jurusan/dkv.png', 'Berkarya lewat desain dan media.', 'Desain grafis, fotografi, videografi, dan produksi konten visual digital.'],
  ['Animasi', 'gambar/jurusan/animasi.png', 'Menghidupkan karakter dan cerita.', 'Storyboard, pembentukan karakter, serta produksi animasi 2D dan 3D.'],
  ['Bisnis Digital', 'gambar/jurusan/bd.png', 'Salah satu dari lima konsentrasi keahlian.', '[Placeholder] Detail kurikulum menunggu data resmi sekolah.']
];
const fasilitas = [
  ['Lab komputer', 'gambar/fasilitas/lab.jpg', 'Laboratorium komputer untuk tiap jurusan.'],
  ['Ruang belajar', 'gambar/fasilitas/kelas.jpg', 'Ruang kelas yang nyaman.'],
  ['Akses internet', 'gambar/fasilitas/wifi.jpg', 'Internet dapat diakses dari seluruh area sekolah.'],
  ['Ekstrakurikuler', 'gambar/fasilitas/ekstra.jpg', 'Beragam pilihan untuk mendukung kreativitas.']
];
const kegiatan = [
  ['Launching film animasi', 'file/galery/GEMHNU.jpg', 'Peluncuran film animasi MoW Panji Semirang.'],
  ['Operet Teater Bagol', 'file/galery/YMUSKT.jpg', 'Penampilan dalam lomba operet.'],
  ['Praktik green screen', 'file/galery/SZWAIV.jpg', 'Proses produksi multimedia.'],
  ['Magang industri', 'file/galery/STMIFP.jpeg', 'Belajar langsung di dunia kerja.']
];
const prestasi = [
  'Juara I Pencak Silat Tapak Suci Grandprix Universitas Jember, tingkat nasional',
  'Juara II News Presenter, Jurnalistik Citra Competition se-Bali',
  'Juara II E-Sport MLBB City Qualifier se-Bali',
  'Juara III News Anchor UKM Radio Kampus Genius FM, tingkat nasional',
  'Juara III E-Sport Free Fire GYC Flash Peak se-Bali'
];
const berita = [ // [kategori, judul, tautan]
  ['Pengumuman', 'Lihat pengumuman resmi sekolah', SITE + 'halaman/pengumuman'],
  ['Kegiatan, 15 Juni 2026', 'Berbagi bingkisan Galungan untuk guru dan staf', SITE + 'halaman/berita_link/1049'],
  ['Akademik, 12 Juni 2026', 'Pembagian rapor dan apresiasi murid kelas X', SITE + 'halaman/berita_link/1048'],
  ['Penerimaan murid baru', 'Informasi dan pendaftaran SPMB', 'https://spmb.smkti-baliglobal.sch.id/']
];

// ===== RENDER =====
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const url = p => SITE + p;
$('#carousel').innerHTML = jurusan.map((j, i) => `<button class="card" data-i="${i}"><img src="${url(j[1])}" alt="${j[0]}" loading="lazy"><div><h3>${j[0]}</h3><p>${j[2]}</p></div></button>`).join('');
const gallery = list => list.map(f => `<figure class="reveal"><img class="photo" src="${url(f[1])}" alt="${f[0]}" loading="lazy"><h3>${f[0]}</h3><p>${f[2]}</p></figure>`).join('');
$('#facilities').innerHTML = gallery(fasilitas);
$('#activities').innerHTML = gallery(kegiatan);
$('#awards').innerHTML = prestasi.map(p => `<li>${p}</li>`).join('');
$('#news').innerHTML = berita.map(b => `<a href="${b[2]}"><small>${b[0]}</small><br>${b[1]}</a>`).join('');

// Foto gagal dimuat -> placeholder
$$('img:not(dialog img)').forEach(img => {
  const fail = () => { img.onerror = null; img.src = 'assets/placeholder.svg'; };
  img.onerror = fail;
  if (img.complete && !img.naturalWidth) fail();
});

// ===== LIGHTBOX & DETAIL JURUSAN =====
const box = $('#box');
function open(src, title, text) {
  box.querySelector('img').src = src;
  box.querySelector('img').alt = title;
  box.querySelector('h3').textContent = title;
  box.querySelector('p').textContent = text;
  box.showModal();
}
document.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (card) open(card.querySelector('img').src, jurusan[card.dataset.i][0], jurusan[card.dataset.i][3]);
  else if (e.target.matches('.photo')) open(e.target.src, e.target.alt, '');
});
box.addEventListener('click', e => { if (e.target === box || e.target.closest('button')) box.close(); });

// ===== CAROUSEL, NAVBAR, ANIMASI =====
const car = $('#carousel');
$$('.arrow').forEach(b => b.onclick = () => car.scrollBy({ left: b.dataset.dir * (car.firstElementChild.offsetWidth + 20), behavior: 'smooth' }));
let down = null, moved = false; // geser dengan mouse
car.onpointerdown = e => { moved = false; if (e.pointerType === 'mouse') down = { x: e.clientX, left: car.scrollLeft }; };
addEventListener('pointermove', e => {
  if (!down || Math.abs(e.clientX - down.x) < 6) return;
  moved = true; car.style.scrollSnapType = 'none';
  car.scrollLeft = down.left - (e.clientX - down.x);
});
addEventListener('pointerup', () => { down = null; car.style.scrollSnapType = ''; });
car.addEventListener('click', e => { if (moved) { e.stopPropagation(); moved = false; } }, true);
car.ondragstart = e => e.preventDefault();

addEventListener('scroll', () => {
  $('#nav').classList.toggle('scrolled', scrollY > 10);
  $('#top').classList.toggle('show', scrollY > 600);
}, { passive: true });
$('#top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
$$('#links a').forEach(a => a.onclick = () => $('#nav').classList.remove('open'));
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }));
  $$('.reveal').forEach(el => io.observe(el));
}
