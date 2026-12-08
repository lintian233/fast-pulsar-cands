"use strict";

const projectRows = document.getElementById("source-rows");
const search = document.getElementById("source-search");
const searchStatus = document.getElementById("search-status");
const mobileSort = document.getElementById("mobile-sort");
const sortButtons = [...document.querySelectorAll("[data-sort]")];
const tableRegions = document.querySelectorAll(".table-scroll");
const narrowTable = matchMedia("(max-width: 58rem)");

const pulsarColumns = sortButtons.map(button => ({
  field: button.dataset.sort,
  label: button.textContent.trim(),
}));
const withdrawnColumns = pulsarColumns.map(column => (
  column.field === "discovery" ? { ...column, label: "Detection date" } : column
));
const frbColumns = [...document.querySelectorAll(".frb-table th")].map(header => ({
  field: header.dataset.field,
  label: header.textContent.trim(),
}));
const numeric = new Set(["dm", "period"]);
const coordinates = new Set(["ra", "dec"]);
const measurements = new Set([...numeric, ...coordinates, "project", "bursts"]);
const decimal = new Intl.NumberFormat("en", {
  useGrouping: false,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const statusLabels = {
  "other-detection": "Other detection",
  fermi: "Fermi pulsar",
  single: "Single pulse",
  withdrawn: "Judged a false positive after review.",
};

const detailRow = document.getElementById("record-template").content.firstElementChild.cloneNode(true);
const detail = detailRow.querySelector(".record-detail");
const observationDetail = detail.querySelector(".observation-detail");
const detailToggle = detail.querySelector(".detail-toggle");
const observationFacts = observationDetail.querySelector(".observation-facts");
const observationNote = observationDetail.querySelector(".observation-note dd");
const burstMeasurements = observationDetail.querySelector(".burst-measurements");
const burstRows = burstMeasurements.querySelector("tbody");
const burstColumns = [...burstMeasurements.querySelectorAll("th")].map(header => ({
  field: header.dataset.field,
  label: header.textContent.trim(),
}));
const viewer = detail.querySelector(".plot-viewer");
const controls = viewer.querySelector(".plot-controls");
const original = viewer.querySelector(".original-link");
const figure = viewer.querySelector(".plot-figure");
const image = figure.querySelector("img");
const plotMessage = figure.querySelector(".plot-message");

let expandedRecord = null;
let imageRequest = 0;
let sortField = "";
let sortDirection = 1;

async function showPlot(source, plot, button) {
  for (const control of controls.children) {
    control.setAttribute("aria-pressed", String(control === button));
  }
  original.href = plot.path;
  original.textContent = button ? "Open original" : plot.label;
  original.setAttribute("aria-label", button ? `Open original ${plot.label} image` : plot.label);
  image.alt = `${plot.label} diagnostic for ${source.name}`;
  image.hidden = true;
  plotMessage.hidden = false;
  plotMessage.textContent = "Loading diagnostic…";
  figure.setAttribute("aria-busy", "true");

  const request = ++imageRequest;
  image.src = plot.path;
  let loaded = false;
  try {
    await image.decode();
    loaded = true;
  } catch {
    // A missing file or a newer selection can interrupt decoding.
  }
  if (request !== imageRequest) return;

  image.hidden = !loaded;
  plotMessage.hidden = loaded;
  if (!loaded) plotMessage.textContent = "Diagnostic image unavailable.";
  figure.setAttribute("aria-busy", "false");
}

function renderPlots(source) {
  const single = source.plots.length === 1;
  const buttons = single ? [] : source.plots.map(plot => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = plot.label;
    button.addEventListener("click", () => showPlot(source, plot, button));
    return button;
  });
  controls.replaceChildren(...buttons);
  controls.hidden = single;
  showPlot(source, source.plots[0], buttons[0]);
}

function renderObservationDetails(source) {
  observationDetail.hidden = true;
  detailToggle.setAttribute("aria-expanded", "false");
  observationFacts.replaceChildren();

  const withdrawn = source.status === "withdrawn";
  const fields = [
    ["Name", withdrawn ? `${source.name} (${source.id})` : source.name],
    ["PID", source.project],
    ["RA (J2000)", source.ra],
    ["DEC (J2000)", source.dec],
    ["SOURCENAME", source.target],
    ["Obs date", source.observation],
    [withdrawn ? "Detection date" : "Discovery date", source.discovery],
    ["BEAM", source.beam],
  ];
  if (source.referenceBeam) fields.push(["Reference beam", source.referenceBeam]);
  for (const [label, value] of fields) {
    const fact = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value ?? "—";
    fact.append(term, description);
    observationFacts.append(fact);
  }
  renderObservationNote(source);

  burstRows.replaceChildren();
  burstMeasurements.hidden = !source.detections;
  for (const detection of source.detections ?? []) {
    const row = burstRows.insertRow();
    row.setAttribute("role", "row");
    row.classList.toggle("reference-burst", detection.beam === source.referenceBeam);
    for (const { field, label } of burstColumns) {
      const cell = row.insertCell();
      cell.setAttribute("role", "cell");
      cell.dataset.label = label;
      cell.textContent = formatValue(field, detection[field]);
      cell.classList.toggle("numeric", numeric.has(field));
    }
  }
}

function renderObservationNote(source) {
  const status = source.status === "confirmed"
    ? "Confirmed in FAST observations at another epoch."
    : statusLabels[source.status];
  const notes = [...(source.notes ?? [])];
  if (status) notes.push({ text: status, href: source.otherDetection });

  if (!notes.length) {
    observationNote.textContent = "—";
    return;
  }

  const list = document.createElement("ul");
  for (const { text, href } of notes) {
    const item = document.createElement("li");
    if (href) {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = text;
      item.append(link);
    } else {
      item.textContent = text;
    }
    list.append(item);
  }
  observationNote.replaceChildren(list);
}

function setExpandedRecord(record) {
  if (record === expandedRecord) return;
  if (expandedRecord) {
    expandedRecord.row.classList.remove("is-expanded");
    expandedRecord.button.setAttribute("aria-expanded", "false");
    expandedRecord.button.removeAttribute("aria-controls");
  }
  expandedRecord = record;

  if (!record) {
    detailRow.remove();
    return;
  }

  const { source, row, button } = record;
  row.classList.add("is-expanded");
  button.setAttribute("aria-expanded", "true");
  button.setAttribute("aria-controls", detail.id);
  detail.setAttribute("aria-labelledby", button.id);
  detailRow.cells[0].colSpan = row.cells.length;
  row.after(detailRow);
  renderObservationDetails(source);
  renderPlots(source);
}

function annotation(source) {
  const mark = document.createElement(source.otherDetection ? "a" : "span");
  mark.className = "annotation";
  mark.textContent = source.status === "withdrawn" ? source.id : statusLabels[source.status];
  if (source.otherDetection) mark.href = source.otherDetection;
  return mark;
}

function createRecord(source, columns) {
  const row = document.createElement("tr");
  row.id = source.id;
  row.className = "source-row";
  row.setAttribute("role", "row");
  const button = document.createElement("button");
  button.type = "button";
  button.id = `${source.id}-toggle`;
  button.className = "source-button";
  button.textContent = source.name;
  button.setAttribute("aria-expanded", "false");

  if (source.status === "withdrawn") {
    button.setAttribute("aria-label", `${source.name} (${source.id})`);
  }

  if (source.status === "confirmed") {
    const marker = document.createElement("span");
    marker.className = "epoch-mark";
    marker.setAttribute("aria-hidden", "true");
    marker.textContent = "†";
    button.append(marker);
    button.setAttribute("aria-describedby", "discovery-confirmation");
  }

  for (const { field, label } of columns) {
    const cell = row.insertCell();
    cell.setAttribute("role", "cell");
    cell.dataset.field = field;
    if (field === "name") {
      cell.append(button);
      if (statusLabels[source.status]) cell.append(annotation(source));
      continue;
    }
    cell.dataset.label = label;
    cell.textContent = formatValue(field, source[field]);
    if (source.referenceBeam && coordinates.has(field)) {
      cell.title = `${source.referenceBeam} beam center (J2000)`;
    }
    cell.classList.toggle("numeric", numeric.has(field));
    cell.classList.toggle("measurement", measurements.has(field));
  }

  const record = { source, row, button };
  row.addEventListener("click", event => {
    if (event.target.closest("a")) return;
    if (!button.contains(event.target) && window.getSelection()?.isCollapsed === false) return;

    button.focus({ preventScroll: true });
    const opening = expandedRecord !== record;
    setExpandedRecord(opening ? record : null);
    const fragment = opening ? source.id : row.closest(".research-section").id;
    history.replaceState(null, "", `#${fragment}`);
    row.scrollIntoView({ block: "nearest" });
  });
  return record;
}

function coordinateValue(value) {
  const sign = value.startsWith("-") ? -1 : 1;
  const [degrees, minutes, seconds] = value.replace(/^[+-]/, "").split(":").map(Number);
  return sign * (degrees + minutes / 60 + seconds / 3600);
}

function formatValue(field, value) {
  if (value == null) return "—";
  if (field === "dm") return decimal.format(value);
  if (field === "period") return (Number(value) * 1000).toFixed(4);
  if (!coordinates.has(field)) return value;

  const centiseconds = Math.round(Math.abs(coordinateValue(value)) * 360000);
  const major = Math.floor(centiseconds / 360000);
  const minutes = Math.floor(centiseconds / 6000) % 60;
  const seconds = (centiseconds % 6000) / 100;
  const sign = field === "ra" ? "" : value.startsWith("-") ? "-" : "+";
  const hoursOrDegrees = field === "ra" ? major % 24 : major;
  return sign + [
    String(hoursOrDegrees).padStart(2, "0"),
    String(minutes).padStart(2, "0"),
    seconds.toFixed(2).padStart(5, "0"),
  ].join(":");
}

function compareSources(first, second) {
  const a = first.source[sortField];
  const b = second.source[sortField];
  if (a === null || b === null) return Number(a === null) - Number(b === null);
  if (numeric.has(sortField)) return (Number(a) - Number(b)) * sortDirection;
  if (coordinates.has(sortField)) return (coordinateValue(a) - coordinateValue(b)) * sortDirection;
  return a.localeCompare(b) * sortDirection;
}

const discoveryRecords = discoverySources.map(source => createRecord(source, pulsarColumns));
const projectRecords = projectSources.map(source => createRecord(source, pulsarColumns));
const withdrawnRecords = withdrawnSources.map(source => createRecord(source, withdrawnColumns));
const referenceBurst = frbCandidate.detections.find(detection => detection.beam === frbCandidate.referenceBeam);
const frbRecord = createRecord({
  ...frbCandidate,
  ...referenceBurst,
  id: frbCandidate.name,
  beam: frbCandidate.detections.map(detection => detection.beam).join(", "),
  bursts: frbCandidate.detections.length,
}, frbColumns);
const records = new Map(
  [...discoveryRecords, ...projectRecords, frbRecord, ...withdrawnRecords]
    .map(record => [record.source.id, record]),
);

const emptyRow = document.createElement("tr");
emptyRow.setAttribute("role", "row");
const emptyCell = emptyRow.insertCell();
emptyCell.setAttribute("role", "cell");
emptyCell.colSpan = pulsarColumns.length;
emptyCell.className = "notice";
emptyCell.textContent = "No matching sources.";

function renderProjects() {
  const query = search.value.trim().toLowerCase();
  const visible = projectRecords.filter(({ source }) => [
    source.name, source.id, source.project, statusLabels[source.status],
  ].some(value => value?.toLowerCase().includes(query)));
  if (sortField) visible.sort(compareSources);
  searchStatus.textContent = `${visible.length} ${visible.length === 1 ? "matching source" : "matching sources"}`;

  if (expandedRecord?.row.parentElement === projectRows && !visible.includes(expandedRecord)) {
    setExpandedRecord(null);
    history.replaceState(null, "", "#other-publications");
  }

  const rows = visible.flatMap(record => record === expandedRecord ? [record.row, detailRow] : [record.row]);
  projectRows.replaceChildren(...(rows.length ? rows : [emptyRow]));
}

function setSort(field, direction) {
  sortField = field;
  sortDirection = direction;
  const value = `${field}:${direction}`;
  mobileSort.value = [...mobileSort.options].some(option => option.value === value) ? value : "";
  for (const button of sortButtons) {
    const header = button.closest("th");
    if (button.dataset.sort === field) {
      header.setAttribute("aria-sort", direction === 1 ? "ascending" : "descending");
    } else {
      header.removeAttribute("aria-sort");
    }
  }
  renderProjects();
}

function readLocation() {
  const fragment = location.hash.slice(1);
  const record = records.get(fragment);
  if (record && !record.row.isConnected) {
    search.value = "";
    renderProjects();
  }
  setExpandedRecord(record ?? null);
  document.getElementById(fragment)?.scrollIntoView({ block: "start" });
}

function syncTableControls() {
  const tabIndex = narrowTable.matches ? -1 : 0;
  for (const control of [...sortButtons, ...tableRegions]) control.tabIndex = tabIndex;
}

detailToggle.addEventListener("click", () => {
  observationDetail.hidden = !observationDetail.hidden;
  detailToggle.setAttribute("aria-expanded", String(!observationDetail.hidden));
});
search.addEventListener("input", renderProjects);
for (const button of sortButtons) {
  button.addEventListener("click", () => {
    const field = button.dataset.sort;
    setSort(field, sortField === field ? -sortDirection : 1);
  });
}
mobileSort.addEventListener("change", () => {
  const [field, direction] = mobileSort.value.split(":");
  setSort(field, Number(direction) || 1);
});
narrowTable.addEventListener("change", syncTableControls);
window.addEventListener("hashchange", readLocation);

document.getElementById("discovery-rows").append(...discoveryRecords.map(record => record.row));
document.getElementById("frb-rows").append(frbRecord.row);
document.getElementById("withdrawn-rows").append(...withdrawnRecords.map(record => record.row));
renderProjects();
syncTableControls();
readLocation();
