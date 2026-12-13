"use strict";

const scholarships = [
  {
    title: "Beasiswa Bina Inspiratif 2026",
    organization: "Dompet Dhuafa Jawa Barat",
    category: "Dalam Negeri",
    opensOn: "2026-11-25",
    closesOn: "2026-12-15",
    description: "Bantuan UKT hingga Rp8 juta untuk mahasiswa aktif berstatus yatim di Bandung Raya.",
    requirements: [
      "Sedang kuliah di jenjang D4 atau S1 semester 1–4, berdomisili di Bandung Raya, dan punya IPK minimal 3,00.",
      "Beragama Islam dan berstatus yatim karena ayah telah meninggal dunia.",
      "Siapkan surat keterangan mahasiswa aktif, KHS, tagihan UKT, dan dokumen lain pada pengumuman.",
      "Bersedia mengikuti pembinaan dan pemantauan program.",
    ],
    website: "https://beasiswa.unisba.ac.id/beasiswa/beasiswa-bina-inspiratif",
  },
  {
    title: "Beasiswa Riset ETH Zürich 2027",
    organization: "ETH Zürich · Departemen Ilmu Komputer",
    category: "Luar Negeri",
    opensOn: "2026-11-01",
    closesOn: "2026-12-16",
    closesAt: "2026-12-16T13:00:00+01:00",
    description: "Pendanaan riset musim panas di Swiss untuk mahasiswa aktif S1 atau S2, termasuk biaya hidup, perjalanan, dan visa.",
    requirements: [
      "Terdaftar di program S1 atau S2 ilmu komputer atau bidang terkait.",
      "Telah menyelesaikan dua tahun studi saat program dimulai dan diperkirakan lulus pada 2028 atau setelahnya.",
      "Mampu mengikuti kegiatan riset dalam bahasa Inggris selama Juli dan Agustus 2027.",
      "Siapkan CV dan surat motivasi berbahasa Inggris serta transkrip resmi sesuai panduan.",
    ],
    website: "https://inf.ethz.ch/studies/summer-research-fellowship/how-to-apply.html",
    source: "https://inf.ethz.ch/studies/summer-research-fellowship.html",
  },
  {
    title: "Beasiswa Bakti BCA 2027",
    organization: "Bank Central Asia",
    category: "Dalam Negeri",
    opensOn: "2026-08-03",
    closesOn: "2026-09-30",
    description: "Bantuan biaya kuliah, uang saku, dan kegiatan pengembangan diri bagi mahasiswa aktif.",
    requirements: [
      "Mahasiswa aktif S1 nonvokasi di perguruan tinggi negeri dan sedang menjalani semester 3 saat mendaftar.",
      "Warga negara Indonesia, belum menikah, dan berusia maksimal 21 tahun per 31 Desember 2026.",
      "Aktif dalam kegiatan organisasi atau kepanitiaan dan tidak sedang menerima beasiswa lain.",
      "Penuhi syarat khusus jalur bantuan finansial, prestasi akademik, atau prestasi nonakademik.",
    ],
    website: "https://www.bca.co.id/id/tentang-bca/csr/Bakti-BCA/bakti-pendidikan/beasiswa-bakti-bca",
    source: "https://www.bca.co.id/id/tentang-bca/media-riset/pressroom/siaran-pers/2026/08/10/04/11/beasiswa-bakti-bca-2027-resmi-dibuka-komitmen-cetak-talenta-muda",
  },
  {
    title: "Djarum Beasiswa Plus 2026/2027",
    organization: "Djarum Foundation",
    category: "Dalam Negeri",
    opensOn: "2026-04-08",
    closesOn: "2026-06-10",
    description: "Beasiswa satu tahun dan pelatihan keterampilan bagi mahasiswa aktif di kampus mitra.",
    requirements: [
      "Menempuh semester 4 program S1 atau D4 di perguruan tinggi mitra Djarum Foundation.",
      "Memiliki IPK minimal 3,00 hingga semester 3.",
      "Aktif berorganisasi di dalam atau di luar kampus.",
      "Tidak sedang menerima beasiswa dari pihak lain.",
    ],
    website: "https://www.djarumfoundation.org/program/bakti-pendidikan/",
    source: "https://beasiswa.polinema.ac.id/public/beasiswa/detail/beasiswa-djarum-plus-20262027-202607101301/9",
  },
];

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const jakartaDate = new Intl.DateTimeFormat("en", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});
const jakartaTime = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Jakarta",
});
const statusLabels = {
  open: "Dibuka",
  upcoming: "Belum dibuka",
  closed: "Ditutup",
};
const statusOrder = { open: 0, upcoming: 1, closed: 2 };

const search = document.querySelector("#search");
const category = document.querySelector("#category");
const results = document.querySelector("#results");
const resultCount = document.querySelector("#result-count");
const cardTemplate = document.querySelector("#card-template");
const detailDialog = document.querySelector("#detail-dialog");
const detailContent = document.querySelector("#detail-content");
const detailTemplate = document.querySelector("#detail-template");
const posterDialog = document.querySelector("#poster-dialog");
const posterListLink = document.querySelector("#open-list");

function currentDate(now = new Date()) {
  const parts = Object.fromEntries(jakartaDate.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function registrationStatus(scholarship, today, now) {
  if (today < scholarship.opensOn) return "upcoming";
  if (scholarship.closesAt && now >= new Date(scholarship.closesAt)) return "closed";
  if (today > scholarship.closesOn) return "closed";
  return "open";
}

function showDate(time, date, timestamp) {
  time.dateTime = timestamp ?? date;
  time.textContent = dateFormat.format(new Date(date));
  if (timestamp) time.textContent += `, ${jakartaTime.format(new Date(timestamp))} WIB`;
}

function showDetail(scholarship) {
  const view = detailTemplate.content.cloneNode(true);
  view.querySelector(".detail-category").textContent = scholarship.category;
  view.querySelector("h2").textContent = scholarship.title;
  view.querySelector(".organizer").textContent = scholarship.organization;
  view.querySelector(".detail-description").textContent = scholarship.description;
  showDate(view.querySelector(".opens-on"), scholarship.opensOn);
  showDate(view.querySelector(".closes-on"), scholarship.closesOn, scholarship.closesAt);
  const now = new Date();
  const state = registrationStatus(scholarship, currentDate(now), now);
  view.querySelector(".detail-status").textContent = statusLabels[state];

  const requirements = view.querySelector(".requirements");
  for (const requirement of scholarship.requirements) {
    const item = document.createElement("li");
    item.textContent = requirement;
    requirements.append(item);
  }

  const note = view.querySelector(".scholarship-note");
  note.hidden = !scholarship.note;
  note.textContent = scholarship.note ?? "";
  const website = view.querySelector(".apply-link");
  website.href = scholarship.website;
  const source = view.querySelector(".source-link");
  if (scholarship.source) {
    source.href = scholarship.source;
  } else {
    source.remove();
  }

  detailContent.replaceChildren(view);
  detailDialog.showModal();
  detailContent.querySelector("h2").focus();
}

function renderList() {
  const keyword = search.value.trim().toLocaleLowerCase("id-ID");
  const now = new Date();
  const today = currentDate(now);
  const visibleScholarships = scholarships
    .filter((scholarship) => {
      const searchableText = [scholarship.title, scholarship.organization, scholarship.category, scholarship.description]
        .join(" ").toLocaleLowerCase("id-ID");
      return (!category.value || scholarship.category === category.value) && searchableText.includes(keyword);
    })
    .map((scholarship) => ({ scholarship, status: registrationStatus(scholarship, today, now) }))
    .sort((first, second) => statusOrder[first.status] - statusOrder[second.status]
      || first.scholarship.closesOn.localeCompare(second.scholarship.closesOn));

  resultCount.textContent = `${visibleScholarships.length} beasiswa ditemukan`;
  if (visibleScholarships.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty";
    emptyState.textContent = "Belum ada beasiswa yang cocok. Coba kata kunci atau lokasi lain.";
    results.replaceChildren(emptyState);
    return;
  }

  const cards = document.createDocumentFragment();
  for (const { scholarship, status } of visibleScholarships) {
    const card = cardTemplate.content.cloneNode(true);
    card.querySelector(".category").textContent = scholarship.category;
    const statusLabel = card.querySelector(".status");
    statusLabel.textContent = statusLabels[status];
    statusLabel.dataset.state = status;
    card.querySelector("h3").textContent = scholarship.title;
    card.querySelector(".organizer").textContent = scholarship.organization;
    card.querySelector(".summary").textContent = scholarship.description;
    showDate(card.querySelector("time"), scholarship.closesOn, scholarship.closesAt);
    const button = card.querySelector("button");
    button.setAttribute("aria-label", `Lihat detail ${scholarship.title}`);
    button.addEventListener("click", () => showDetail(scholarship));
    cards.append(card);
  }
  results.replaceChildren(cards);
}

document.querySelector("#filter-form").addEventListener("submit", (event) => event.preventDefault());
search.addEventListener("input", renderList);
category.addEventListener("change", renderList);
for (const button of document.querySelectorAll("[data-open-poster]")) {
  button.addEventListener("click", () => posterDialog.showModal());
}
posterListLink.addEventListener("click", () => posterDialog.close());
document.querySelector("#print-poster").addEventListener("click", () => window.print());

renderList();
