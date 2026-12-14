"use strict";

const form = document.querySelector("#form-beasiswa");
const deadlineFields = document.querySelector("#deadline-fields");
const formStatus = document.querySelector("#form-status");
const draftList = document.querySelector("#draft-list");
const downloadButton = document.querySelector("#download-data");
const drafts = [];

function scholarshipKey({ title, organization }) {
  return `${title} / ${organization}`.trim().replace(/\s+/g, " ").toLocaleLowerCase("id-ID");
}

function readScholarship(values) {
  const get = (field) => (values.get(field) ?? "").trim();
  const title = get("title");
  const organization = get("organization");
  const category = get("category");
  const description = get("description");
  const requirements = get("requirements").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (!title || !organization || !description || !requirements.length) {
    throw new Error("Isi nama, penyelenggara, ringkasan, dan syarat beasiswa.");
  }
  if (!["Dalam Negeri", "Luar Negeri"].includes(category)) {
    throw new Error("Pilih lokasi studi.");
  }

  const website = URL.canParse(get("website")) ? new URL(get("website")) : null;
  if (!website || website.protocol !== "https:" || website.username || website.password) {
    throw new Error("Masukkan link resmi yang dimulai dengan https://.");
  }

  const entry = { title, organization, category, description, requirements, website: website.href };
  const opensOn = get("opensOn");
  if (opensOn) entry.opensOn = opensOn;
  if (values.has("rolling")) {
    entry.rolling = true;
  } else {
    const closesOn = get("closesOn");
    const closesTime = get("closesTime");
    if (!closesOn) throw new Error("Isi tanggal penutupan.");
    if (opensOn && closesOn < opensOn) {
      throw new Error("Tanggal penutupan harus sama dengan atau setelah tanggal mulai.");
    }
    if (closesTime) {
      entry.closesAt = `${closesOn}T${closesTime}:00+07:00`;
    } else {
      entry.closesOn = closesOn;
    }
    if (!(registrationDeadline(entry) > Date.now())) {
      throw new Error("Pilih tenggat yang belum lewat.");
    }
  }
  return entry;
}

function renderDrafts() {
  const hasDraft = drafts.length > 0;
  draftList.hidden = !hasDraft;
  downloadButton.hidden = !hasDraft;
  const items = drafts.map((entry, index) => {
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = entry.title;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "draft-remove";
    remove.textContent = "Hapus draf";
    remove.setAttribute("aria-label", `Hapus draf ${entry.title}`);
    remove.addEventListener("click", () => {
      drafts.splice(index, 1);
      renderDrafts();
      setStatus(`${entry.title} dihapus dari draf.`);
      (draftList.querySelector("button") ?? form.elements.title).focus();
    });
    item.append(label, remove);
    return item;
  });
  draftList.replaceChildren(...items);
}

function setStatus(message, state = "success") {
  formStatus.hidden = false;
  formStatus.dataset.state = state;
  formStatus.textContent = message;
}

function buildPublishedData() {
  const data = {
    updatedOn: currentDate(),
    scholarships: [...scholarshipData.scholarships, ...drafts],
  };
  return `"use strict";\n\nconst scholarshipData = ${JSON.stringify(data, null, 2)};\n`;
}

form.elements.rolling.addEventListener("change", () => {
  deadlineFields.disabled = form.elements.rolling.checked;
  deadlineFields.hidden = deadlineFields.disabled;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    const entry = readScholarship(new FormData(form));
    const key = scholarshipKey(entry);
    if ([...scholarshipData.scholarships, ...drafts].some((current) => scholarshipKey(current) === key)) {
      throw new Error("Beasiswa dengan nama dan penyelenggara yang sama sudah ada.");
    }
    drafts.push(entry);
    renderDrafts();
    form.reset();
    deadlineFields.disabled = false;
    deadlineFields.hidden = false;
    setStatus(`${entry.title} ditambahkan ke draf.`);
  } catch (error) {
    setStatus(error.message, "error");
  }
});

downloadButton.addEventListener("click", () => {
  const data = new Blob([buildPublishedData()], { type: "text/javascript;charset=utf-8" });
  const url = URL.createObjectURL(data);
  const link = document.createElement("a");
  link.href = url;
  link.download = "data-beasiswa.js";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  setStatus("File data-beasiswa.js siap diunggah.");
});
