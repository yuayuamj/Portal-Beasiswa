"use strict";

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

function currentDate(now = new Date()) {
  const parts = Object.fromEntries(jakartaDate.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function registrationDeadline(scholarship) {
  if (scholarship.closesAt) return Date.parse(scholarship.closesAt);
  if (scholarship.closesOn) return Date.parse(`${scholarship.closesOn}T00:00:00+07:00`) + 86_400_000;
  return scholarship.rolling ? Infinity : NaN;
}

function isRegistrationOpen(scholarship, now) {
  const opensAt = scholarship.opensOn ? Date.parse(`${scholarship.opensOn}T00:00:00+07:00`) : -Infinity;
  return opensAt <= now && now < registrationDeadline(scholarship);
}

function showDate(time, date, timestamp) {
  time.dateTime = timestamp ?? date;
  time.textContent = dateFormat.format(new Date(date));
  if (timestamp) time.textContent += `, ${jakartaTime.format(new Date(timestamp))} WIB`;
}

function showDeadline(time, scholarship) {
  if (scholarship.rolling) {
    const label = document.createElement("strong");
    label.textContent = "Sepanjang tahun";
    time.replaceWith(label);
    return;
  }

  const timestamp = scholarship.closesAt;
  const date = timestamp ? currentDate(new Date(timestamp)) : scholarship.closesOn;
  showDate(time, date, timestamp);
}
