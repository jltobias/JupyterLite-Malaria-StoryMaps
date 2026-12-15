/* global createAtlasMap, incidenceScale, MALARIA_TOURS */
"use strict";

const byId = (id) => document.getElementById(id);
const number = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
const formatRate = (value) => {
  if (!Number.isFinite(value)) return "No estimate";
  return value > 0 && value < 0.1 ? "<0.1" : number.format(value);
};

function drawTrend(years, series, stop) {
  const svg = byId("trend-chart");
  const values = series.filter(Number.isFinite);
  const value = series[years.indexOf(stop.year)];
  byId("trend-title").textContent = "Incidence in " + stop.year;
  byId("stop-rate").textContent = formatRate(value);
  svg.replaceChildren();
  svg.setAttribute("aria-label", stop.name + " annual incidence, " + years[0] + " to " + years.at(-1) + ". " + stop.year + ": " + formatRate(value) + ".");
  const add = (tag, attrs) => {
    const item = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, data] of Object.entries(attrs)) item.setAttribute(key, data);
    svg.append(item);
    return item;
  };
  if (!values.length) {
    add("text", { x: 160, y: 52, "text-anchor": "middle", fill: "#536963", "font-size": 13 }).textContent = "No estimates in this series";
    return;
  }
  const peak = Math.max(1, ...values);
  const increment = 10 ** Math.floor(Math.log10(peak));
  const maximum = Math.ceil(peak / increment) * increment;
  const x = (index) => 27 + 286 * index / (years.length - 1);
  const y = (rate) => 82 - rate * 65 / maximum;
  for (const tick of [0, maximum]) {
    const tickY = y(tick);
    add("path", { d: "M27 " + tickY + "H313", stroke: "#c4d1c8", fill: "none" });
    add("text", { x: 23, y: tickY + 3, "text-anchor": "end", fill: "#536963", "font-size": 9 }).textContent = tick;
  }
  for (const i of [0, years.length - 1]) {
    add("text", { x: x(i), y: 100, "text-anchor": i === 0 ? "start" : "end", fill: "#536963", "font-size": 10 }).textContent = years[i];
  }
  let line = "";
  series.forEach((rate, i) => {
    if (Number.isFinite(rate)) {
      const command = Number.isFinite(series[i - 1]) ? " L" : " M";
      line += command + x(i) + " " + y(rate);
    }
  });
  add("path", { d: line, stroke: "#24766d", "stroke-width": 2.5, fill: "none", "stroke-linejoin": "round" });
  series.forEach((rate, i) => {
    if (Number.isFinite(rate)) {
      const dot = add("circle", { cx: x(i), cy: y(rate), r: 2, fill: "#24766d" });
      const tip = document.createElementNS(svg.namespaceURI, "title");
      tip.textContent = years[i] + ": " + formatRate(rate);
      dot.append(tip);
    }
  });
  const selectedX = x(years.indexOf(stop.year));
  add("path", { d: "M" + selectedX + " 6V85", stroke: "#a95a36", "stroke-dasharray": "3 3" });
  if (Number.isFinite(value)) add("circle", { cx: selectedX, cy: y(value), r: 4.5, fill: "#a94e2d", stroke: "#fff8ef", "stroke-width": 1.5 });
}

function buildLegend() {
  const { thresholds, colors, missing } = incidenceScale;
  const labels = thresholds.map((high, i) => (thresholds[i - 1] || 0) + "–<" + high);
  labels.push(thresholds.at(-1) + "+", "No estimate");
  const swatches = [...colors, missing];
  labels.forEach((label, i) => {
    const item = document.createElement("span");
    item.className = "legend-item";
    const swatch = document.createElement("i");
    swatch.style.backgroundColor = swatches[i];
    if (i === colors.length) swatch.style.backgroundImage = "repeating-linear-gradient(135deg, transparent 0 3px, #acb9b7 3px 4px)";
    item.append(swatch, label);
    byId("legend-items").append(item);
  });
}

async function init() {
  const readJSON = async (file) => {
    const response = await fetch(file);
    if (!response.ok) throw new Error(file + " returned " + response.status);
    return response.json();
  };
  const [data, geography] = await Promise.all([readJSON("data/incidence.json"), readJSON("data/world.geojson")]);
  const { countries, years } = data;
  const names = new Map(geography.features.map((f) => [f.id, f.properties.name]));
  for (const [iso, record] of Object.entries(countries)) names.set(iso, record.name);
  for (const [iso, name] of [...names].sort((a, b) => a[1].localeCompare(b[1]))) {
    byId("country").add(new Option(name, iso));
  }
  const yearControl = byId("year");
  yearControl.min = years[0];
  yearControl.max = years.at(-1);
  byId("series-source").href = data.metadata.sourceUrl;
  buildLegend();

  let tour, index, year, country, mode;
  const map = createAtlasMap({
    svg: byId("map"), geography,
    onStop: (i) => goTo(tour, i),
    onInspect: inspect,
  });

  function save(replace = false) {
    const stop = tour.stops[index];
    const query = new URLSearchParams({ tour: tour.id, stop: stop.id });
    if (mode === "globe") query.set("view", mode);
    if (year !== stop.year) query.set("year", year);
    if (country !== stop.iso) query.set("country", country);
    if (location.hash.slice(1) !== query.toString()) {
      history[replace ? "replaceState" : "pushState"](null, "", "#" + query);
    }
  }

  function showReading() {
    byId("country").value = country;
    const rate = countries[country]?.values[years.indexOf(year)];
    const amount = Number.isFinite(rate) ? formatRate(rate) + " new cases per 1,000 people at risk." : "No published incidence estimate.";
    byId("country-reading").textContent = names.get(country) + " · " + year + " · " + amount;
  }

  function updateMap() {
    const yearIndex = years.indexOf(year);
    const values = Object.fromEntries(Object.entries(countries).map(([iso, record]) => [iso, record.values[yearIndex]]));
    byId("flat").setAttribute("aria-pressed", mode === "map");
    byId("globe").setAttribute("aria-pressed", mode === "globe");
    byId("rotate-left").hidden = byId("rotate-right").hidden = mode !== "globe";
    byId("layer-year").textContent = byId("year-value").textContent = year;
    yearControl.value = year;
    map.update({ stops: tour.stops, activeIndex: index, year, values, mode });
    showReading();
  }

  function inspect(iso) {
    if (!names.has(iso)) return;
    country = iso;
    showReading();
    save(true);
  }

  function buildStops() {
    const strip = byId("stops");
    strip.replaceChildren();
    tour.stops.forEach((stop, i) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "stop";
      chip.setAttribute("aria-label", stop.year + ", " + stop.name + ": " + stop.title);
      const dot = document.createElement("i");
      dot.setAttribute("aria-hidden", "true");
      const date = document.createElement("b");
      date.textContent = stop.year;
      const place = document.createElement("small");
      place.textContent = stop.name;
      chip.append(dot, date, place);
      chip.addEventListener("click", () => goTo(tour, i));
      strip.append(chip);
    });
  }

  function showStop() {
    const stop = tour.stops[index];
    byId("tour-name").textContent = tour.title;
    byId("position").textContent = (index + 1) + " of " + tour.stops.length;
    byId("stop-year").textContent = stop.year;
    byId("stop-place").textContent = stop.name;
    byId("stop-title").textContent = stop.title;
    byId("stop-text").textContent = stop.text;
    byId("stop-source").textContent = stop.sourceTitle + " ↗";
    byId("stop-source").href = stop.sourceUrl;
    byId("previous").disabled = index === 0;
    byId("next").disabled = index === tour.stops.length - 1;
    byId("timeline-dates").textContent = tour.stops[0].year + " – " + tour.stops.at(-1).year;
    for (const button of byId("tours").children) button.setAttribute("aria-pressed", button.value === tour.id);
    const strip = byId("stops");
    for (const [i, chip] of [...strip.children].entries()) {
      if (i === index) chip.setAttribute("aria-current", "step");
      else chip.removeAttribute("aria-current");
    }
    const active = strip.children[index];
    const offset = active.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    if (offset < 0 || offset + active.offsetWidth > strip.clientWidth) strip.scrollLeft += offset;
    document.querySelector(".story-body").scrollTop = 0;
    document.title = stop.name + ", " + stop.year + " · " + tour.title + " · Malaria atlas";
    drawTrend(years, countries[stop.iso]?.values || years.map(() => null), stop);
    updateMap();
  }

  function goTo(nextTour, nextIndex, options = {}) {
    const rebuild = tour !== nextTour;
    tour = nextTour;
    index = nextIndex;
    const stop = tour.stops[index];
    year = options.year ?? stop.year;
    country = options.country ?? stop.iso;
    mode = options.mode ?? mode ?? "map";
    if (rebuild) buildStops();
    showStop();
    if (!options.fromURL) save();
  }

  function loadURL() {
    const raw = location.hash.slice(1);
    const params = new URLSearchParams(raw);
    const requested = params.get("tour") || raw;
    const selected = MALARIA_TOURS.find((item) => item.id === requested) || MALARIA_TOURS[0];
    const stop = Math.max(0, selected.stops.findIndex((s) => s.id === params.get("stop")));
    const requestedYear = Number(params.get("year"));
    goTo(selected, stop, {
      mode: params.get("view") === "globe" ? "globe" : "map",
      year: years.includes(requestedYear) ? requestedYear : undefined,
      country: names.has(params.get("country")) ? params.get("country") : undefined,
      fromURL: true,
    });
  }

  for (const item of MALARIA_TOURS) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = item.title;
    button.value = item.id;
    button.title = item.description;
    button.addEventListener("click", () => goTo(item, 0));
    byId("tours").append(button);
  }
  byId("previous").addEventListener("click", () => goTo(tour, index - 1));
  byId("next").addEventListener("click", () => goTo(tour, index + 1));
  byId("country").addEventListener("change", (e) => inspect(e.target.value));
  yearControl.addEventListener("input", () => {
    year = Number(yearControl.value);
    updateMap();
    save(true);
  });
  for (const [id, projection] of [["flat", "map"], ["globe", "globe"]]) {
    byId(id).addEventListener("click", () => {
      mode = projection;
      updateMap();
      save();
    });
  }
  byId("zoom-in").onclick = () => map.zoom(1.4);
  byId("zoom-out").onclick = () => map.zoom(1 / 1.4);
  byId("reset-map").onclick = () => map.reset();
  byId("rotate-left").onclick = () => map.rotate(-20);
  byId("rotate-right").onclick = () => map.rotate(20);
  const fullscreen = byId("full-screen");
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      fullscreen.hidden = true;
    }
  };
  document.addEventListener("fullscreenchange", () => {
    fullscreen.title = document.fullscreenElement ? "Exit full screen" : "Enter full screen";
    fullscreen.setAttribute("aria-label", fullscreen.title);
  });
  window.addEventListener("hashchange", loadURL);
  for (const jump of document.querySelectorAll('a[href="#narrative"]')) {
    jump.addEventListener("click", (event) => {
      event.preventDefault();
      const story = byId("narrative");
      story.focus({ preventScroll: true });
      story.scrollIntoView({ block: "start" });
    });
  }
  byId("loading").hidden = true;
  byId("atlas").hidden = false;
  loadURL();
}

init().catch((error) => {
  byId("atlas").hidden = true;
  const status = byId("loading");
  status.hidden = false;
  const link = document.createElement("a");
  link.href = "../";
  link.textContent = "Project homepage";
  status.replaceChildren("The map data could not load. Reload the page to retry. ", link);
  console.error("Malaria atlas could not start.", error);
});
