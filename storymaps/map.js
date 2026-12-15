/* global d3 */
(() => {
  "use strict";

  const scale = {
    thresholds: [1, 10, 50, 100, 250],
    colors: ["#dcf0df", "#a8decc", "#68c3ae", "#329b8d", "#147971", "#07544f"],
    missing: "#d7dada",
  };
  window.incidenceScale = scale;

  const sphere = { type: "Sphere" };
  const grid = d3.geoGraticule().step([20, 20])();
  const format = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  let mapCount = 0;

  function element(tag, attributes, parent) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    parent.appendChild(el);
    return el;
  }

  function coordinates(stop) {
    if (!stop) return null;
    const point = stop.coordinates || [stop.lon ?? stop.lng, stop.lat];
    return point.length === 2 && point.every(Number.isFinite) ? point : null;
  }

  window.createAtlasMap = function createAtlasMap({ svg, geography, onStop, onInspect }) {
    const prefix = "atlas-" + ++mapCount;
    const flat = d3.geoNaturalEarth1().precision(0.5);
    const globe = d3.geoOrthographic().precision(0.5);
    const path = d3.geoPath();
    let mode = "map", stops = [], activeIndex = -1;
    let center = [0, 0], pan = [0, 0], magnification = 1;
    let width = 900, height = 500, globeRadius = 0, focusedCountry = null;
    let pointer = null, suppressClick = false, frame = 0, markers = [];
    let focusStopOnDraw = false;

    svg.replaceChildren();
    svg.setAttribute("role", "group");
    svg.setAttribute("viewBox", "0 0 900 500");
    svg.style.touchAction = "none";
    svg.style.cursor = "grab";
    const defs = element("defs", {}, svg);
    const gradient = element("radialGradient", { id: prefix + "-ocean", cx: "40%", cy: "32%", r: "83%" }, defs);
    element("stop", { offset: "0%", "stop-color": "#eaf7f6" }, gradient);
    element("stop", { offset: "100%", "stop-color": "#bedde2" }, gradient);
    const hatch = element("pattern", { id: prefix + "-missing", width: 6, height: 6, patternUnits: "userSpaceOnUse" }, defs);
    element("rect", { width: 6, height: 6, fill: scale.missing }, hatch);
    element("path", { d: "M-1,1 L1,-1 M0,6 L6,0 M5,7 L7,5", stroke: "#b6c1bf", "stroke-width": 0.6 }, hatch);
    const background = element("rect", { width: "100%", height: "100%", fill: "#edf5f5" }, svg);
    const ocean = element("path", { fill: "url(#" + prefix + "-ocean)", stroke: "#a2c4c6", "stroke-width": 1.2 }, svg);
    const graticule = element("path", { fill: "none", stroke: "#a3c7ce", "stroke-width": 0.6, "pointer-events": "none" }, svg);
    const land = element("g", { stroke: "#f4f8f4", "stroke-width": 0.65, "stroke-linejoin": "round" }, svg);
    const markerGroup = element("g", {}, svg);

    function inspect(iso) {
      focusedCountry = iso;
      onInspect?.(iso);
    }

    const countries = geography.features.map((feature) => {
      const shape = element("path", { "data-iso": feature.id, role: "button", tabindex: -1 }, land);
      shape.style.cursor = "pointer";
      const title = element("title", {}, shape);
      shape.addEventListener("click", () => inspect(feature.id));
      shape.addEventListener("focus", () => {
        focusedCountry = feature.id;
        shape.setAttribute("stroke", "#1b3841");
        shape.setAttribute("stroke-width", 2);
      });
      shape.addEventListener("blur", () => {
        shape.removeAttribute("stroke");
        shape.removeAttribute("stroke-width");
      });
      shape.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          inspect(feature.id);
        } else if (["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft"].includes(event.key)) {
          event.preventDefault();
          const visible = countries.filter((country) => country.shape.hasAttribute("d"));
          const offset = ["ArrowUp", "ArrowLeft"].includes(event.key) ? -1 : 1;
          const next = (visible.findIndex((country) => country.shape === shape) + offset + visible.length) % visible.length;
          shape.setAttribute("tabindex", -1);
          visible[next].shape.setAttribute("tabindex", 0);
          visible[next].shape.focus();
        }
      });
      return { feature, shape, title };
    });

    function buildMarkers() {
      markerGroup.replaceChildren();
      markers = [];
      stops.forEach((stop, index) => {
        const point = coordinates(stop);
        if (!point) return;
        const group = element("g", { role: "button", tabindex: 0, "data-stop": index }, markerGroup);
        group.style.cursor = "pointer";
        const label = "Stop " + (index + 1) + ": " + (stop.name || stop.title || "Story stop");
        group.setAttribute("aria-label", label);
        element("title", {}, group).textContent = label;
        const halo = element("circle", { r: 17, opacity: 0.22, "pointer-events": "none" }, group);
        const dot = element("circle", { stroke: "#fffaf0", "stroke-width": 2.2 }, group);
        const number = element("text", {
          "text-anchor": "middle", y: 4, fill: "#fff", "font-size": 11,
          "font-weight": 700, "font-family": "system-ui, sans-serif", "pointer-events": "none",
        }, group);
        number.textContent = String(index + 1);
        group.addEventListener("click", () => onStop?.(index));
        group.addEventListener("keydown", (event) => {
          if (event.key === " " || event.key === "Enter") {
            event.preventDefault();
            onStop?.(index);
          }
        });
        markers.push({ point, index, group, dot, halo });
      });
    }

    function draw() {
      frame = 0;
      const isGlobe = mode === "globe";
      // Keep projection scale in screen pixels so the pins remain readable as the viewport changes.
      const radius = Math.max(1, Math.min(width, height) / 2 - 12);
      globeRadius = radius * magnification;
      const projection = isGlobe ? globe : flat;
      if (isGlobe) {
        globe.scale(globeRadius).rotate([-center[0], -center[1]]).translate([width / 2, height / 2]);
      } else {
        flat.clipExtent(null).rotate([-center[0], 0]).fitExtent([[8, 8], [width - 8, height - 8]], sphere);
        const base = flat.translate();
        flat.scale(flat.scale() * magnification).translate([base[0] + pan[0], base[1] + pan[1]]);
        if (focusStopOnDraw) {
          const [x, y] = flat(coordinates(stops[activeIndex]));
          if (x < 18 || x > width - 18 || y < 18 || y > height - 18) {
            pan[0] += width / 2 - x;
            pan[1] += height / 2 - y;
            flat.translate([base[0] + pan[0], base[1] + pan[1]]);
          }
        }
      }
      focusStopOnDraw = false;
      projection.clipExtent([[0, 0], [width, height]]);
      path.projection(projection);
      background.setAttribute("fill", isGlobe ? "#edf5f5" : "#e7f1f3");
      ocean.setAttribute("d", path(sphere) || "");
      graticule.setAttribute("d", path(grid) || "");
      let firstVisible, tabTarget;
      for (const { feature, shape } of countries) {
        const outline = path(feature);
        if (outline) {
          shape.setAttribute("d", outline);
          firstVisible ||= shape;
          if (feature.id === focusedCountry) tabTarget = shape;
        } else {
          shape.removeAttribute("d");
        }
        shape.setAttribute("tabindex", -1);
      }
      (tabTarget || firstVisible)?.setAttribute("tabindex", 0);
      for (const { point, group } of markers) {
        const [x, y] = projection(point);
        const inView = x >= 0 && x <= width && y >= 0 && y <= height
          && (!isGlobe || d3.geoDistance(point, center) <= Math.PI / 2);
        group.style.display = inView ? "" : "none";
        group.setAttribute("transform", "translate(" + x + "," + y + ")");
      }
    }

    function scheduleDraw() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function reset() {
      magnification = 1;
      pan = [0, 0];
      center = mode === "globe" ? [...(coordinates(stops[activeIndex]) || [15, 12])] : [0, 0];
      scheduleDraw();
    }

    function update(state) {
      const newMode = state.mode === "globe" ? "globe" : "map";
      const modeChanged = mode !== newMode;
      const stopChanged = activeIndex !== state.activeIndex;
      const tourChanged = stops !== state.stops;
      mode = newMode;
      activeIndex = state.activeIndex;
      if (tourChanged) {
        stops = state.stops || [];
        buildMarkers();
      }
      if (modeChanged) reset();
      else if (mode === "globe" && (stopChanged || tourChanged)) center = [...(coordinates(stops[activeIndex]) || [15, 12])];
      else if (mode === "map" && (stopChanged || tourChanged)) focusStopOnDraw = Boolean(coordinates(stops[activeIndex]));

      svg.setAttribute("aria-label", (mode === "globe" ? "Globe" : "World map") + " of malaria incidence, " + state.year + ". Select a country to inspect it. Use arrow keys to move between countries.");
      for (const { feature, shape, title } of countries) {
        const value = state.values?.[feature.id];
        const hasData = Number.isFinite(value) && value >= 0;
        const bucket = hasData ? d3.bisectRight(scale.thresholds, value) : null;
        shape.setAttribute("fill", hasData ? scale.colors[bucket] : "url(#" + prefix + "-missing)");
        const rate = hasData && value > 0 && value < 0.1 ? "<0.1" : format.format(value);
        const amount = hasData ? rate + " cases per 1,000 at risk" : "no estimate";
        title.textContent = feature.properties.name + " · " + state.year + " · " + amount;
        shape.setAttribute("aria-label", title.textContent);
      }
      for (const { index, group, halo, dot } of markers) {
        const selected = index === activeIndex;
        dot.setAttribute("r", selected ? 11.5 : 9);
        dot.setAttribute("fill", selected ? "#b85222" : "#244852");
        halo.setAttribute("fill", selected ? "#e8974c" : "none");
        group.setAttribute("aria-pressed", String(selected));
        if (selected) markerGroup.appendChild(group);
      }
      scheduleDraw();
    }

    function zoom(factor) {
      const previous = magnification;
      magnification = clamp(previous * factor, 1, 8);
      pan = pan.map((offset) => offset * magnification / previous);
      scheduleDraw();
    }

    function rotate(degrees) {
      center[0] = ((center[0] + degrees + 540) % 360) - 180;
      scheduleDraw();
    }

    svg.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || pointer) return;
      suppressClick = false;
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false, center: [...center], pan: [...pan] };
    });
    svg.addEventListener("pointermove", (event) => {
      if (!pointer || event.pointerId !== pointer.id) return;
      const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
      if (!pointer.moved && Math.hypot(dx, dy) < 4) return;
      pointer.moved = true;
      if (!svg.hasPointerCapture(pointer.id)) svg.setPointerCapture(pointer.id);
      svg.style.cursor = "grabbing";
      if (mode === "globe") {
        const degreesPerPixel = 70 / globeRadius;
        center = [pointer.center[0] - dx * degreesPerPixel, clamp(pointer.center[1] + dy * degreesPerPixel, -88, 88)];
      } else {
        const limitX = width * magnification * 0.45, limitY = height * magnification * 0.45;
        pan = [clamp(pointer.pan[0] + dx, -limitX, limitX), clamp(pointer.pan[1] + dy, -limitY, limitY)];
      }
      scheduleDraw();
    });
    function release(event) {
      if (!pointer || event.pointerId !== pointer.id) return;
      suppressClick = pointer.moved;
      pointer = null;
      svg.style.cursor = "grab";
    }
    svg.addEventListener("pointerup", release);
    svg.addEventListener("pointercancel", release);
    svg.addEventListener("pointerleave", (event) => {
      if (pointer && !svg.hasPointerCapture(pointer.id)) release(event);
    });
    svg.addEventListener("click", (event) => {
      if (suppressClick && event.detail !== 0) {
        event.stopImmediatePropagation();
        suppressClick = false;
      }
    }, true);

    new ResizeObserver(([entry]) => {
      if (!entry.contentRect.width || !entry.contentRect.height) return;
      width = Math.max(20, entry.contentRect.width);
      height = Math.max(20, entry.contentRect.height);
      svg.setAttribute("viewBox", "0 0 " + width + " " + height);
      scheduleDraw();
    }).observe(svg);
    return { update, zoom, reset, rotate };
  };
})();
