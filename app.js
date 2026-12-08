// Data enam jurusan, kompetensi, dan pilihan karier.
const majors = [
  {
    name: "Perhotelan",
    cat: "Pariwisata",
    slug: "perhotelan",
    desc: "Mengembangkan keterampilan hospitality, pelayanan tamu, dan operasional perhotelan.",
    skills: [
      "Front office: reservasi, resepsionis, operator telepon, kasir, dan porter.",
      "Housekeeping: ruang publik, kamar, linen, seragam, dan laundry.",
      "Food & beverage: pelayanan makanan dan minuman.",
    ],
    career:
      "Staf front office, room attendant, laundry attendant, pramusaji, dan cook. Peluang kerja di hotel, vila, restoran, kapal pesiar, atau usaha mandiri.",
  },
  {
    name: "Kuliner",
    cat: "Pariwisata",
    slug: "kuliner",
    desc: "Dari dapur hingga penyajian: eksplorasi seni mengolah makanan, minuman, pastry, dan bakery.",
    skills: [
      "Teknik pengolahan dan penyajian makanan serta minuman.",
      "Pelayanan restoran, bartender, dan barista.",
      "Pastry dan bakery dengan fasilitas praktik berstandar hotel.",
    ],
    career:
      "Chef, butcher, pâtissier, baker, bartender, pramusaji, katering, dan wirausaha kuliner.",
  },
  {
    name: "Usaha Layanan Pariwisata",
    cat: "Pariwisata",
    slug: "usaha-layanan-pariwisata",
    desc: "Membuka wawasan melalui perjalanan, pemanduan wisata, ticketing, dan penyelenggaraan acara.",
    skills: [
      "Reservasi tiket dan dokumen perjalanan domestik serta internasional.",
      "Pemanduan, layanan transfer, dan perhitungan paket perjalanan.",
      "Penjualan produk wisata, ground handling, dan pengelolaan acara.",
    ],
    career:
      "Travel agent, staf maskapai, ground handling, kapal pesiar, event organizer, dan wirausaha.",
  },
  {
    name: "Pengembangan Perangkat Lunak & Gim",
    cat: "Teknologi informasi",
    slug: "pengembangan-perangkat-lunak-dan-gim",
    desc: "Mengubah ide menjadi aplikasi, website, dan gim. Dikenal juga sebagai Rekayasa Perangkat Lunak.",
    skills: [
      "Pemrograman web dengan PHP.",
      "Pengembangan aplikasi Android dan pemrograman Java.",
      "Pengelolaan basis data MySQL serta SQL Server.",
    ],
    career:
      "Programmer, web developer, game developer, software tester, software engineer, database administrator, UI/UX designer, serta freelancer IT.",
  },
  {
    name: "Desain Komunikasi Visual",
    cat: "Seni & ekonomi kreatif",
    slug: "desain-komunikasi-visual",
    desc: "Bercerita melalui desain, fotografi, animasi, dan video untuk dunia kreatif yang terus berkembang.",
    skills: [
      "Pengolahan teks, gambar, suara, animasi, dan video.",
      "Penggunaan perangkat desain seperti Photoshop, CorelDraw, dan After Effects.",
      "Pembuatan materi komunikasi untuk media cetak dan interaktif.",
    ],
    career:
      "Bidang desain grafis, produksi konten visual, multimedia, dan materi promosi perusahaan.",
  },
  {
    name: "Teknik Jaringan Komputer & Telekomunikasi",
    cat: "Teknologi informasi",
    slug: "teknik-jaringan-komputer-dan-telekomunikasi",
    desc: "Mempelajari komputer dan jaringan, dari perakitan hingga instalasi dan keamanan jaringan.",
    skills: [
      "Perakitan, perawatan, dan perbaikan komputer serta periferal.",
      "Instalasi perangkat keras, sistem operasi PC, dan server.",
      "Perancangan, instalasi, serta perawatan jaringan LAN dan WAN.",
    ],
    career:
      "Administrator jaringan, teknisi komputer dan laptop, network service, internet service, instalasi client-server, serta konsultan IT.",
  },
];
// Pintasan untuk mencari elemen dan mengamankan teks yang dimasukkan ke HTML.
const $ = (s) => document.querySelector(s),
  $$ = (s) => document.querySelectorAll(s);
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
// Buat kartu jurusan sesuai kategori yang dipilih.
function renderMajors(filter = "all") {
  $("#major-grid").innerHTML = majors
    .map((m, i) =>
      filter === "all" || m.cat === filter
        ? `<article class="major"><img src="major${i}.webp" alt="Kegiatan praktik ${esc(m.name)}" loading="lazy"><div class="card-body"><span class="category">${m.cat}</span><h3>${m.name}</h3><p>${m.desc}</p><button data-major="${i}">Jelajahi jurusan</button></div></article>`
        : "",
    )
    .join("");
} // Tampilkan semua jurusan saat awal dan perbarui kartu saat filter dipilih.

renderMajors();
$$("[data-filter]").forEach(
  (b) =>
    (b.onclick = () => {
      $$("[data-filter]").forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      renderMajors(b.dataset.filter);
    }),
);
// Kelola jendela detail dan kembalikan fokus saat ditutup.
const modal = $("#modal");
let lastFocus;
function show(content) {
  lastFocus = document.activeElement;
  $("#modal-content").innerHTML = content;
  modal.showModal();
  document.body.style.overflow = "hidden";
  modal.scrollTop = 0;
}
function close() {
  modal.close();
}
$(".close").onclick = close;
modal.addEventListener("close", () => {
  document.body.style.overflow = "";
  lastFocus?.focus();
});
modal.onclick = (e) => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      close();
  }
};
// Buka detail jurusan, foto galeri, atau informasi sekolah sesuai tombol yang diklik.
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-major],[data-photo],[data-info]");
  if (!b) return;
  if (b.dataset.major !== undefined) {
    const i = Number(b.dataset.major),
      m = majors[i];
    show(
      `<span class="category">${m.cat}</span><h2 class="modal-title">${m.name}</h2><img class="modal-major-image" src="major${i}.webp" alt="Praktik ${m.name}"><p class="modal-text">${m.desc}</p><h3>Kompetensi yang dipelajari</h3><ul class="modal-text">${m.skills.map((s) => `<li>${s}</li>`).join("")}</ul><h3>Arah karier</h3><p class="modal-text">${m.career}</p><a class="button" href="#baca=${m.slug}">Kenali jurusan lebih dekat</a>`,
    );
  }
  if (b.dataset.photo)
    show(
      `<img class="modal-image" src="${esc(b.dataset.photo)}" alt="${esc(b.dataset.caption)}"><p class="modal-text">${esc(b.dataset.caption)}</p>`,
    );
  if (b.dataset.info === "structure")
    show(
      '<h2 class="modal-title">Struktur organisasi</h2><img class="modal-image" src="structure.webp" alt="Bagan struktur organisasi SMKS Wira Harapan"><a class="text-link" href="#baca=struktur-organisasi">Tentang informasi ini</a>',
    );
  if (b.dataset.info === "teachers") {
    show(
      '<h2 class="modal-title">Guru & tenaga kependidikan</h2><p class="modal-text">Daftar sesuai halaman resmi sekolah yang diperbarui 4 Februari 2026.</p><input class="teacher-search" type="search" placeholder="Cari nama, mata pelajaran, atau jabatan…" aria-label="Cari guru dan tenaga kependidikan"><div class="table-wrap">' +
        teacherTables
          .map(
            (rows, i) =>
              `<h3>${i === 0 ? "Tenaga pendidik" : "Tenaga kependidikan"}</h3><table>${rows.map((cells, j) => `<tr ${j ? "data-teacher" : ""}>${cells.map((c) => `<${j ? "td" : "th"}>${esc(c)}</${j ? "td" : "th"}>`).join("")}</tr>`).join("")}</table>`,
          )
          .join("") +
        '</div><p id="teacher-empty" hidden>Tidak ada nama atau jabatan yang cocok.</p><p class="source-note"><a href="#baca=sumber">Sumber: daftar tenaga pendidik dan kependidikan resmi</a></p>',
    );
    // Saring baris guru berdasarkan teks yang diketik.
    $(".teacher-search").oninput = (e) => {
      let count = 0;
      $$("[data-teacher]").forEach((row) => {
        row.hidden = !row.textContent
          .toLowerCase()
          .includes(e.target.value.toLowerCase());
        if (!row.hidden) count++;
      });
      $("#teacher-empty").hidden = count > 0;
    };
  }
});
// Buat tombol galeri dari daftar foto praktik.
$("#gallery").innerHTML = [
  ["major0", "Praktik perhotelan"],
  ["major3", "Laboratorium perangkat lunak"],
  ["major4", "Kreativitas visual"],
  ["major2", "Usaha layanan pariwisata"],
]
  .map(
    ([im, title]) =>
      `<button data-photo="${im}.webp" data-caption="${title} — dokumentasi resmi SMKS Wira Harapan"><img src="${im}.webp" alt="${title}" loading="lazy"><span>${title} ⊕</span></button>`,
  )
  .join("");
// Simpan pilihan filter berita dan ambil elemen pencarian.
let newsFilter = "all";
const newsGrid = $("#news-grid");
const newsSearch = $("#news-search");
const newsEmpty = $("#empty");
const newsFilters = $$("[data-news]");

// Saring berita dan tampilkan berita pertama sebagai sorotan saat tanpa filter.
function renderNews() {
  const query = newsSearch.value.trim().toLocaleLowerCase("id");
  const visible = news.filter(
    (item) =>
      (newsFilter === "all" || item.category === "Prestasi") &&
      [item.title, item.category, item.summary].some((value) =>
        value.toLocaleLowerCase("id").includes(query),
      ),
  );
  newsGrid.innerHTML = visible
    .map((item) => {
      const featured = newsFilter === "all" && !query && item === news[0];
      const url = esc(item.url);
      return `<article${featured ? ' class="news-featured"' : ""}>
      <a class="news-photo" href="${url}" tabindex="-1" aria-hidden="true">
        <img src="${esc(item.image)}" alt="" loading="lazy">
      </a>
      <div class="news-copy">
        <div class="news-meta">
          <span class="category">${featured ? "Terbaru" : esc(item.category)}</span>
          <time datetime="${esc(item.published)}">${esc(item.date)}</time>
        </div>
        <h3><a href="${url}">${esc(item.title)}</a></h3>
        ${featured ? `<p>${esc(item.summary)}</p>` : ""}
        <a class="text-link" href="${url}" aria-label="Baca cerita: ${esc(item.title)}">Baca cerita <span aria-hidden="true">→</span></a>
      </div>
    </article>`;
    })
    .join("");
  newsEmpty.hidden = visible.length > 0;
  newsEmpty.textContent = "Tidak ada berita yang cocok. Coba kata kunci lain.";
}

renderNews();
// Perbarui daftar saat pengguna mengetik atau mengganti filter berita.
newsSearch.addEventListener("input", renderNews);
newsFilters.forEach((button) =>
  button.addEventListener("click", () => {
    newsFilter = button.dataset.news;
    newsFilters.forEach((filter) => {
      filter.classList.toggle("active", filter === button);
      filter.setAttribute("aria-pressed", String(filter === button));
    });
    renderNews();
  }),
);
// Buka dan tutup menu HP lewat tombol, tautan, atau tombol Escape.
const menu = $(".menu-toggle"),
  nav = $("nav");
menu.onclick = () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  menu.textContent = open ? "✕" : "☰";
};
$$("header nav a").forEach(
  (a) =>
    (a.onclick = () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      menu.textContent = "☰";
    }),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) menu.click();
});
