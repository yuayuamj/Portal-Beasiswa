"use strict";

const { scholarships } = scholarshipData;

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

let openScholarships;
let currentDetail;

function refreshAvailability() {
  const now = Date.now();
  const revised = scholarships
    .filter((scholarship) => isRegistrationOpen(scholarship, now))
    .sort((first, second) => registrationDeadline(first) - registrationDeadline(second));

  if (detailDialog.open && !isRegistrationOpen(currentDetail, now)) detailDialog.close();
  if (openScholarships?.length === revised.length && openScholarships.every((entry, index) => entry === revised[index])) return;

  openScholarships = revised;
  renderList();
}

function showDetail(scholarship) {
  if (!isRegistrationOpen(scholarship, Date.now())) {
    refreshAvailability();
    return;
  }

  const view = detailTemplate.content.cloneNode(true);
  view.querySelector(".detail-category").textContent = scholarship.category;
  view.querySelector("h2").textContent = scholarship.title;
  view.querySelector(".organizer").textContent = scholarship.organization;
  view.querySelector(".detail-description").textContent = scholarship.description;
  if (scholarship.opensOn) {
    showDate(view.querySelector(".opens-on"), scholarship.opensOn);
  } else {
    view.querySelector(".opens-date").hidden = true;
  }
  showDeadline(view.querySelector(".closes-on"), scholarship);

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

  currentDetail = scholarship;
  detailContent.replaceChildren(view);
  detailDialog.showModal();
  detailContent.querySelector("h2").focus();
}

function renderList() {
  const keyword = search.value.trim().toLocaleLowerCase("id-ID");
  const now = Date.now();
  const visibleScholarships = openScholarships.filter((scholarship) => {
    if (!isRegistrationOpen(scholarship, now)) return false;
    const searchableText = [scholarship.title, scholarship.organization, scholarship.category, scholarship.description]
      .join(" ").toLocaleLowerCase("id-ID");
    return (!category.value || scholarship.category === category.value) && searchableText.includes(keyword);
  });

  resultCount.textContent = `${visibleScholarships.length} beasiswa ditemukan`;
  if (visibleScholarships.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty";
    emptyState.textContent = openScholarships.length
      ? "Belum ada beasiswa yang cocok. Coba kata kunci atau lokasi lain."
      : "Belum ada pendaftaran beasiswa yang sedang dibuka.";
    results.replaceChildren(emptyState);
    return;
  }

  const cards = document.createDocumentFragment();
  for (const scholarship of visibleScholarships) {
    const card = cardTemplate.content.cloneNode(true);
    card.querySelector(".category").textContent = scholarship.category;
    card.querySelector("h3").textContent = scholarship.title;
    card.querySelector(".organizer").textContent = scholarship.organization;
    card.querySelector(".summary").textContent = scholarship.description;
    showDeadline(card.querySelector("time"), scholarship);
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

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshAvailability();
});
showDate(document.querySelector("#data-updated"), scholarshipData.updatedOn);
refreshAvailability();
window.setInterval(refreshAvailability, 60_000);
