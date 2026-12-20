const KEYS = { favourites: "sdg11-favourites", added: "sdg11-added" };
const SCORES = { "Very dirty": 1, "Dirty": 2, "Average": 3, "Clean": 4, "Very clean": 5 };
const state = { records: [], favourites: new Set(), query: "", problem: "all", sortBy: "none" };

const $ = (selector) => document.querySelector(selector);

const readStore = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};
const writeStore = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
};
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const matchesSearch = ({ tole, district, problem, disposal }, query) =>
  [tole, district, problem, disposal].join(" ").toLowerCase().includes(query.toLowerCase());

const matchesProblem = (record, problem) => problem === "all" || record.problem === problem;

const sortRecords = (list, sortBy) => {
  if (sortBy === "none") return list;
  const [field, direction] = sortBy.split("-");
  const key = field === "pickups" ? "pickupsPerWeek" : "cleanlinessScore";
  const sign = direction === "asc" ? 1 : -1;
  return [...list].sort((a, b) => ((a[key] ?? 0) - (b[key] ?? 0)) * sign);
};

const computeSummary = (list) => {
  const known = list.filter(({ pickupsPerWeek }) => pickupsPerWeek !== null);
  const totalPickups = known.reduce((sum, { pickupsPerWeek }) => sum + pickupsPerWeek, 0);
  const noBins = list.reduce((count, { enoughDustbins }) => count + (enoughDustbins === "no" ? 1 : 0), 0);
  return { count: list.length, avgPickups: known.length ? totalPickups / known.length : 0, noBins };
};

const cardTemplate = (record) => {
  const { id, tole, district, collection, cleanliness, cleanlinessScore, biodegradable, problem, disposal, enoughDustbins, respondent } = record;
  const saved = state.favourites.has(id);
  return `
    <article class="card score-${cleanlinessScore}" data-id="${id}">
      <h3>${escapeHtml(tole)}</h3>
      <p class="district">${escapeHtml(district)} · reported by ${escapeHtml(respondent)}</p>
      <dl>
        <dt>Waste collected</dt><dd>${escapeHtml(collection)}</dd>
        <dt>Cleanliness</dt><dd>${escapeHtml(cleanliness)}</dd>
        <dt>Biodegradable</dt><dd>${escapeHtml(biodegradable)}</dd>
        <dt>Main problem</dt><dd>${escapeHtml(problem)}</dd>
        <dt>Disposal</dt><dd>${escapeHtml(disposal)}</dd>
        <dt>Enough dustbins</dt><dd>${escapeHtml(enoughDustbins)}</dd>
      </dl>
      <button type="button" class="fav" data-action="fav" aria-pressed="${saved}">${saved ? "Saved" : "Save this place"}</button>
    </article>`;
};

const render = (list) => {
  const message = $("#message");
  $("#cards").innerHTML = list.map(cardTemplate).join("");
  message.hidden = list.length > 0;
  if (!list.length) message.textContent = "No place matches. Clear the search or choose All problems.";
};

const renderSummary = (list) => {
  const { count, avgPickups, noBins } = computeSummary(list);
  $("#summary").textContent = count
    ? `${count} places shown. Average ${avgPickups.toFixed(1)} pickups a week. ${noBins} of ${count} say there are not enough dustbins.`
    : "0 places shown.";
};

const update = () => {
  const visible = sortRecords(
    state.records.filter((r) => matchesSearch(r, state.query) && matchesProblem(r, state.problem)),
    state.sortBy
  );
  render(visible);
  renderSummary(visible);
};

const fillProblemFilter = () => {
  const problems = [...new Set(state.records.map(({ problem }) => problem))].sort();
  $("#problem").innerHTML = `<option value="all">All problems</option>` +
    problems.map((p) => `<option>${escapeHtml(p)}</option>`).join("");
};

const toggleFavourite = (id) => {
  state.favourites.has(id) ? state.favourites.delete(id) : state.favourites.add(id);
  writeStore(KEYS.favourites, [...state.favourites]);
};

const validateReport = ({ respondent, district, tole, pickups, cleanliness, problem, dustbins }) => {
  const errors = {};
  const n = Number(pickups);
  if (respondent.trim().length < 2) errors.respondent = "Enter your first name (at least 2 letters).";
  if (!district) errors.district = "Choose a district.";
  if (tole.trim().length < 3) errors.tole = "Enter the tole name (at least 3 letters).";
  if (pickups === "" || Number.isNaN(n) || n < 0 || n > 7) errors.pickups = "Enter a number from 0 to 7.";
  if (!cleanliness) errors.cleanliness = "Choose how clean the tole is.";
  if (!problem) errors.problem = "Choose the main problem.";
  if (!dustbins) errors.dustbins = "Choose yes, no or maybe.";
  return errors;
};

const showErrors = (errors) => {
  ["respondent", "district", "tole", "pickups", "cleanliness", "problem", "dustbins"].forEach((name) => {
    const field = document.getElementsByName(name)[0];
    $(`#err-${name}`).textContent = errors[name] ?? "";
    field.setAttribute("aria-invalid", name in errors);
  });
  const first = Object.keys(errors)[0];
  if (first) document.getElementsByName(first)[0].focus();
};

const buildRecord = ({ respondent, district, tole, pickups, cleanliness, problem, dustbins }) => ({
  id: `u${Date.now()}`,
  respondent: respondent.trim(),
  district,
  tole: tole.trim(),
  collection: `${Number(pickups)} per week`,
  pickupsPerWeek: Number(pickups),
  cleanliness,
  cleanlinessScore: SCORES[cleanliness],
  biodegradable: "not recorded",
  problem,
  disposal: "not recorded",
  enoughDustbins: dustbins
});

const handleSubmit = (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.target));
  const errors = validateReport(values);
  showErrors(errors);
  if (Object.keys(errors).length) return;
  const record = buildRecord(values);
  state.records.push(record);
  writeStore(KEYS.added, readStore(KEYS.added, []).concat(record));
  event.target.reset();
  fillProblemFilter();
  $("#problem").value = state.problem;
  update();
};

const handleCardClick = (event) => {
  const button = event.target.closest("[data-action='fav']");
  if (!button) return;
  const id = button.closest(".card").dataset.id;
  toggleFavourite(/^\d+$/.test(id) ? Number(id) : id);
  update();
  document.querySelector(`.card[data-id="${id}"] .fav`)?.focus();
};

const loadData = async () => {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    $("#message").hidden = false;
    $("#message").textContent = "Could not load the survey data. Check your connection and reload the page.";
    return null;
  }
};

const init = async () => {
  const data = await loadData();
  if (!data) return;
  state.records = [...data, ...readStore(KEYS.added, [])];
  state.favourites = new Set(readStore(KEYS.favourites, []));
  fillProblemFilter();
  $("#search").addEventListener("input", (e) => { state.query = e.target.value; update(); });
  $("#problem").addEventListener("change", (e) => { state.problem = e.target.value; update(); });
  $("#sort").addEventListener("change", (e) => { state.sortBy = e.target.value; update(); });
  $("#cards").addEventListener("click", handleCardClick);
  $("#report-form").addEventListener("submit", handleSubmit);
  update();
};

init();
