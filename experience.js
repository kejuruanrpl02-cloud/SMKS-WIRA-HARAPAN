// Intro and local information reader.
// Ambil elemen layar pembuka dan bagian halaman yang ada di belakangnya.
const welcome = document.querySelector("#welcome");
const entry = document.querySelector("#explore");
const backgroundParts = [
  ...document.querySelectorAll("body>header,body>main,body>footer,body>.skip"),
];
let entering = false;
// Cegah interaksi dengan halaman utama saat layar pembuka aktif.
function lockWelcome(on) {
  backgroundParts.forEach((e) => (e.inert = on));
  document.body.classList.toggle("intro-active", on);
  document.body.style.overflow = on ? "hidden" : "";
}
// Jalankan transisi masuk, lalu pindahkan fokus ke navigasi.
function enterSite() {
  if (entering) return;
  entering = true;
  entry.disabled = true;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: "instant" });
  document.body.classList.add("cinematic-enter");
  welcome.classList.add("departing");
  setTimeout(
    () => {
      welcome.hidden = true;
      lockWelcome(false);
      document.querySelector("header .brand").focus({ preventScroll: true });
      entering = false;
      entry.disabled = false;
      document.body.classList.remove("cinematic-enter");
    },
    reduced ? 30 : 2300,
  );
}
entry.addEventListener("click", enterSite);
if (location.hash.startsWith("#baca=")) {
  welcome.hidden = true;
} else {
  lockWelcome(true);
}
// Siapkan catatan sumber, foto, dan tombol kontak untuk jendela baca.
const sourcesNote =
  '<p class="reader-source">Informasi dirangkum dari publikasi SMKS Wira Harapan. Dokumentasi: sekolah.</p>';
const imageBlock = (src, caption) =>
  `<figure class="reader-figure"><img src="${src}" alt="${esc(caption)}" loading="lazy"><figcaption>${esc(caption)}</figcaption><a class="text-link" href="${src}" target="_blank" rel="noopener">Buka gambar ukuran penuh</a></figure>`;
const contactButtons =
  '<div class="reader-actions"><a class="button" href="https://wa.me/6281236321266" target="_blank" rel="noopener">Hubungi panitia SPMB</a><a class="outline" href="#kontak">Kontak sekolah</a></div>';
// Konten untuk halaman informasi yang dibuka lewat jendela baca.
const pages = {
  about: {
    title: "Mengenal SMKS Wira Harapan",
    body: `${imageBlock("school.jpg", "Kampus SMKS Wira Harapan di Dalung, Badung")}<p>SMKS Wira Harapan berdiri pada 2008 dan berada di bawah naungan Yayasan Perguruan Kristen Harapan. Sekolah berlokasi di Jalan Raya Padang Luwih, Banjar Tegal Jaya, Dalung, Kuta Utara, Badung, Bali.</p><p>Pendidikan memadukan pengetahuan, keterampilan, kedisiplinan, dan karakter berlandaskan kasih. Siswa dipersiapkan untuk melanjutkan studi, memasuki dunia kerja, maupun berwirausaha.</p><h3>Yang menjadi bagian dari Wira</h3><ul><li>Enam konsentrasi keahlian pada bidang pariwisata, teknologi informasi, serta seni dan ekonomi kreatif.</li><li>Beasiswa bagi siswa berprestasi akademik dan nonakademik.</li><li>Program pertukaran pelajar dengan JSR Australia serta pengalaman internasional lainnya.</li><li>Gedung pembelajaran empat lantai, aula berkapasitas 600 orang, dan laboratorium praktik.</li></ul><h3>Visi</h3><blockquote>Berkualitas dan berdaya saing global.</blockquote><p>Misi sekolah meliputi peningkatan kompetensi pendidik, karakter Pancasila, sarana sesuai perkembangan teknologi, pelayanan bersahaja, jejaring nasional dan internasional, pendidikan berbudaya dan ramah lingkungan, serta pengelolaan berintegritas.</p><a class="button" href="#jurusan">Temukan jurusanmu</a>`,
  },
  "alur-penanganan-siswa": {
    title: "Pendampingan & penanganan siswa",
    body: `<p>Sekolah menyediakan mekanisme penanganan pelanggaran siswa dan layanan bimbingan konseling. Berikut bagan yang dipublikasikan sekolah, ditampilkan utuh agar urutan serta hubungan antarbagian tetap sesuai sumber.</p>${imageBlock("student-flow.webp", "Mekanisme penanganan pelanggaran siswa SMKS Wira Harapan")}<h3>Butuh pendampingan?</h3><p>Hubungi wali kelas atau layanan BK untuk penjelasan sesuai keadaan siswa. Komunikasi dengan orang tua atau wali menjadi bagian dari pendampingan di sekolah.</p><a class="button" href="#kontak">Lihat kontak sekolah</a>`,
  },
  info_ppdb: {
    title: "SPMB 2027/2028",
    body: `<p class="reader-lead">Mulai perjalananmu bersama SMKS Wira Harapan.</p><p>Penerimaan peserta didik baru yang dipublikasikan sekolah adalah untuk tahun pelajaran 2027/2028. Lihat brosur informasi dan alur di bawah, lalu hubungi panitia untuk konfirmasi jadwal, persyaratan, biaya, dan ketersediaan tempat.</p>${imageBlock("spmb-info.webp", "Informasi pendaftaran SPMB 2027/2028")}${imageBlock("flow.jpg", "Alur pendaftaran yang dipublikasikan sekolah")}<h3>Pilihan konsentrasi keahlian</h3><p>Perhotelan, Kuliner, Usaha Layanan Pariwisata, Pengembangan Perangkat Lunak dan Gim, Desain Komunikasi Visual, serta Teknik Jaringan Komputer dan Telekomunikasi.</p><h3>Panitia yang bisa dihubungi</h3><ul><li>Ni Ketut Setiawati — 0812-3632-1266</li><li>Hariyanti — 0812-3851-5662</li><li>Ni Wayan Dwi Arini — 0856-0693-2940</li></ul>${contactButtons}<p class="reader-source">Halaman ini menyediakan informasi dan konsultasi. Pengisian maupun pengiriman pendaftaran tidak dilakukan melalui website profil ini.</p>`,
  },
  "unit-produksi-ti": {
    title: "Unit Produksi TI",
    body: `<p class="reader-lead">Belajar berkarya melalui layanan nyata.</p><p>Unit Produksi TI menggabungkan kegiatan usaha dan pembelajaran kewirausahaan. Siswa memperoleh ruang untuk menerapkan keterampilan sesuai bidang keahliannya.</p><h3>Perangkat lunak</h3><ul><li>Website promosi dan profil sekolah atau perusahaan.</li><li>Aplikasi web, desktop, serta mobile.</li><li>Blog atau WordPress, hosting, domain, pengetikan, dan input data.</li></ul><h3>Multimedia</h3><ul><li>Fotografi, studio foto, dan dokumentasi video.</li><li>Video editing dan pembuatan materi iklan.</li><li>Desain kartu nama, brosur, spanduk, dan baliho.</li></ul><h3>Komputer & jaringan</h3><ul><li>Instalasi komputer, jaringan lokal, Wi-Fi, dan internet.</li><li>Perawatan perangkat serta pembersihan virus.</li><li>Layanan aksesori komputer dan pemesanan perangkat.</li></ul><p>Untuk permintaan layanan dan ketersediaan pengerjaan, hubungi sekolah melalui (0361) 9004245 atau wiraharapan08@yahoo.com.</p><a class="button" href="#kontak">Konsultasikan kebutuhanmu</a>`,
  },
  "bursa-kerja-khusus": {
    title: "Bursa Kerja Khusus",
    body: `<p>BKK membantu menyediakan informasi lowongan, pemasaran lulusan, serta penyaluran dan penempatan tenaga kerja. Unit ini menjadi mitra Dinas Tenaga Kerja dan Transmigrasi.</p><h3>Layanan untuk lulusan</h3><ul><li>Informasi peluang kerja sesuai bidang keahlian.</li><li>Penghubung antara calon tenaga kerja dan dunia usaha.</li><li>Dukungan penyaluran serta penempatan tenaga kerja.</li></ul><h3>Informasi lowongan</h3><p>Publikasi yang ditemukan pada halaman BKK berupa arsip tahun 2022. Lowongan tersebut tidak ditampilkan sebagai lowongan aktif. Hubungi sekolah untuk informasi kesempatan kerja yang masih tersedia.</p><a class="button" href="#kontak">Tanyakan informasi BKK</a>`,
  },
  eschool: {
    title: "E-School Wira Harapan",
    body: `<p>E-School merupakan layanan digital sekolah. Halaman ini membantu kamu menemukan jalur bantuan untuk akses akun dan layanan pembelajaran.</p><h3>Untuk siswa dan orang tua</h3><p>Hubungi wali kelas atau administrasi sekolah jika memerlukan petunjuk penggunaan akun, informasi akses, atau bantuan kendala layanan.</p><h3>Privasi akun</h3><p>Website profil ini tidak terhubung dengan basis data E-School dan tidak menerima kata sandi atau data akademik. Tidak ada formulir masuk tiruan di sini.</p><a class="button" href="#kontak">Minta bantuan sekolah</a>`,
  },
  "struktur-organisasi": {
    title: "Struktur organisasi",
    body: imageBlock("structure.webp", "Struktur organisasi SMKS Wira Harapan"),
  },
  video: {
    title: "Kenali sekolah kami",
    body: '<p>Video profil SMKS Wira Harapan.</p><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/bFOoqyuGEcM" title="Video profil SMKS Wira Harapan" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div><p class="reader-source">Video diputar melalui YouTube dan memerlukan koneksi internet. Jika pemutar dibatasi, kamu tetap dapat mengenal sekolah melalui profil, jurusan, dan galeri di website ini.</p>',
  },
  sumber: {
    title: "Tentang informasi website",
    body: "<p>Website ini adalah desain ulang profil SMKS Wira Harapan. Semua menu informasi sekolah ditampilkan di dalam website ini.</p><p>Informasi bersumber dari halaman profil, jurusan, fasilitas, guru, layanan, SPMB, dan berita yang dipublikasikan sekolah pada domain smkwiraharapan.sch.id. Foto serta bagan resmi ditampilkan dengan atribusi kepada sekolah.</p><p>Artikel ditulis ulang dalam bentuk ringkasan. Rincian yang bertentangan atau belum bisa dipastikan diberi penjelasan. Logo dan banner tema memakai materi yang diberikan untuk desain ini.</p><p>Kontak telepon, email, WhatsApp, peta, serta akun sosial media tetap membuka aplikasi atau layanan terkait.</p>",
  },
};
majors.forEach((m, i) => {
  pages[m.slug] = {
    title: m.name,
    body: `${imageBlock("major" + i + ".webp", "Dokumentasi " + m.name)}<p class="reader-lead">${m.desc}</p><h3>Yang akan kamu pelajari</h3><ul>${m.skills.map((s) => `<li>${s}</li>`).join("")}</ul><h3>Peluang setelah lulus</h3><p>${m.career}</p><div class="reader-actions"><a class="button" href="#baca=info_ppdb">Lihat panduan SPMB</a><a class="outline" href="#jurusan">Lihat jurusan lainnya</a></div>`,
  };
});
// Tambahkan setiap artikel dan daftar semua cerita ke jendela baca.
stories.forEach(
  (n) =>
    (pages[n.slug] = {
      title: n.title,
      body: `<p class="reader-date">KABAR WIRA · ${esc(n.date)}</p>${imageBlock(n.image, n.title)}${n.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}<div class="reader-actions"><a class="button" href="#baca=articles">Kabar lainnya</a></div>`,
    }),
);
pages.articles = {
  title: "Semua cerita Wira",
  body:
    '<p>Kegiatan, pengalaman belajar, dan prestasi dari sekolah.</p><div class="reader-story-list">' +
    stories
      .map(
        (n) =>
          `<a href="#baca=${n.slug}"><img src="${n.image}" alt="" loading="lazy"><div><small>${esc(n.date)}</small><h3>${esc(n.title)}</h3><span>Baca cerita</span></div></a>`,
      )
      .join("") +
    "</div>",
};
// Arahkan tautan sekolah yang didukung ke konten lokal.
function localizeLinks(root = document) {
  root.querySelectorAll("a[href]").forEach((a) => {
    let u;
    try {
      u = new URL(a.getAttribute("href"), location.href);
    } catch {
      return;
    }
    if (
      u.hostname === "smkwiraharapan.sch.id" ||
      u.hostname === "eschool.smkwiraharapan.sch.id"
    ) {
      let slug = u.hostname.startsWith("eschool.")
        ? "eschool"
        : u.pathname.replace(/^\/+|\/+$/g, "") || "sumber";
      if (slug === "tenaga-pendidik-dan-kependidikan") {
        slug = "sumber";
      }
      a.setAttribute("href", "#baca=" + slug);
      a.removeAttribute("target");
      a.removeAttribute("rel");
    } else if (
      u.hostname === "www.youtube.com" &&
      u.searchParams.get("v") === "bFOoqyuGEcM"
    ) {
      a.setAttribute("href", "#baca=video");
      a.removeAttribute("target");
      a.removeAttribute("rel");
    }
  });
}
localizeLinks();
new MutationObserver(() => localizeLinks()).observe(document.body, {
  childList: true,
  subtree: true,
});
let readerHash = "";
// Baca penanda #baca= pada URL dan buka konten yang sesuai.
function routeReader() {
  const hash = location.hash;
  if (!hash.startsWith("#baca=")) {
    readerHash = "";
    if (modal.open && modal.classList.contains("reader-open")) modal.close();
    return;
  }
  let slug;
  try {
    slug = decodeURIComponent(hash.slice(6));
  } catch {
    slug = "sumber";
  }
  const page = pages[slug] || {
    title: "Informasi sekolah",
    body: '<p>Informasi ini belum tersedia. Silakan hubungi sekolah untuk rincian lebih lanjut.</p><a class="button" href="#kontak">Kontak sekolah</a>',
  };
  readerHash = hash;
  modal.classList.add("reader-open");
  show(
    `<article class="local-reader"><div class="reader-breadcrumb">HARAPAN / JELAJAH INFORMASI</div><h2 class="modal-title">${page.title}</h2>${page.body}${sourcesNote}</article>`,
  );
  document.querySelector("#modal-content").scrollTop = 0;
  localizeLinks(modal);
}
window.addEventListener("hashchange", routeReader);
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#baca="]');
  if (a && a.getAttribute("href") === location.hash) {
    e.preventDefault();
    routeReader();
  }
});
modal.addEventListener("close", () => {
  modal.classList.remove("reader-open");
  if (location.hash === readerHash && readerHash) {
    history.replaceState(null, "", location.pathname + location.search);
    readerHash = "";
  }
  if (!welcome.hidden) lockWelcome(true);
});
routeReader();

// Siapkan lapisan bintang dekoratif dan pilihan warnanya.
const starLayer = document.querySelector(".ambient-stars");
const compactSky = matchMedia("(max-width: 640px)");
const starColors = ["#beeaff", "#e4f6ff", "#f8d99e"];

for (let index = 0; index < 12; index++) {
  const star = document.createElement("span");
  star.textContent = index % 3 === 0 ? "✧" : "✦";
  if (index >= 6) star.classList.add("ambient-star-extra");

  // Atur posisi dan ukuran bintang secara acak di tepi halaman.
  const placeStar = () => {
    const edgeWidth = compactSky.matches ? 5 : 13;
    const fromEdge = 1 + Math.random() * edgeWidth;
    const x = index % 2 ? 100 - fromEdge : fromEdge;
    star.style.left = `${x}%`;
    star.style.top = `${12 + Math.random() * 83}%`;
    star.style.fontSize = `${8 + Math.random() * 11}px`;
    star.style.color = starColors[index % starColors.length];
  };

  placeStar();
  star.style.animationDuration = `${4.5 + Math.random() * 4}s`;
  star.style.animationDelay = `${Math.random() * 4}s`;
  star.addEventListener("animationiteration", placeStar);
  starLayer.append(star);
}
