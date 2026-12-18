const { HtmlBasePlugin } = require("@11ty/eleventy");
const markdownIt = require("markdown-it");

const md = markdownIt();

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY = 864e5;
const num = (v) => v.toLocaleString("en", { maximumFractionDigits: 3 });

// everything a line chart needs, in percent of the plot box, in the time zone of the data
function plot(chart) {
  const pts = chart.points;
  const off = /([+-])(\d\d):(\d\d)$/.exec(pts[0].time);
  const offMs = off ? (off[1] === "-" ? -1 : 1) * (off[2] * 60 + +off[3]) * 6e4 : 0;
  const local = pts.map((p) => Date.parse(p.time) + offMs);
  const label = (ms) => { const d = new Date(ms); return d.getUTCDate() + " " + MONTHS[d.getUTCMonth()]; };
  const t0 = Math.floor(local[0] / DAY) * DAY;
  const t1 = Math.floor(local.at(-1) / DAY) * DAY + DAY;
  const x = (ms) => ((ms - t0) / (t1 - t0)) * 100;

  const days = (t1 - t0) / DAY;
  const every = Math.ceil(days / 6);
  const xTicks = Array.from({ length: days + 1 }, (_, i) => ({ x: x(t0 + i * DAY) }));
  // each day is named in the middle of its span, so no label sits on the edge of the plot
  const xLabels = Array.from({ length: days }, (_, i) => i % every === 0 && {
    x: x(t0 + (i + 0.5) * DAY),
    label: label(t0 + i * DAY),
  }).filter(Boolean);

  const max = Math.max(...pts.map((p) => p.value)) || 1;
  let step = 0, n = 0;
  for (let e = -4; !step; e++) {
    for (const m of [1, 2, 2.5, 5]) {
      if (Math.ceil(max / (m * 10 ** e) - 1e-9) <= 5) { step = m * 10 ** e; break; }
    }
  }
  n = Math.ceil(max / step - 1e-9);
  const top = n * step;
  const yTicks = Array.from({ length: n + 1 }, (_, i) => ({
    y: (i / n) * 100,
    label: num(+(i * step).toFixed(6)),
  }));

  const points = pts.map((p, i) => {
    const px = x(local[i]);
    const py = (p.value / top) * 100;
    const d = new Date(local[i]).toISOString();
    return {
      x: px.toFixed(2), y: py.toFixed(2),
      at: px < 30 ? "l" : px > 70 ? "r" : "c",
      end: i === 0 || i === pts.length - 1,
      value: num(p.value), change: p.change, commit: p.commit,
      when: label(local[i]) + ", " + d.slice(11, 16),
    };
  });
  const first = points[0], last = points.at(-1);
  const unit = chart.unit || "";
  return {
    xTicks, xLabels, yTicks, points,
    path: points.map((p) => p.x + "," + (100 - p.y).toFixed(2)).join(" L"),
    aria: `${chart.title}. From ${first.value} on ${label(local[0])} to ${last.value} on ${label(local.at(-1))}.`,
    valueHeader: unit.startsWith("Tokens a second") ? "Tokens a second" : unit.split(",")[0],
  };
}

module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/replay.js");
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/showcase/termites.html");
  eleventyConfig.ignores.add("src/showcase/termites.html"); // copied as is, never a template
  eleventyConfig.addPassthroughCopy("src/showcase/termites-thinking.txt");
  eleventyConfig.addPassthroughCopy("src/showcase/termites-answer.txt");
  eleventyConfig.addGlobalData("layout", "base.njk");

  eleventyConfig.addFilter("date", (value) =>
    new Date(value).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    })
  );
  eleventyConfig.addFilter("isodate", (value) =>
    new Date(value).toISOString().slice(0, 10)
  );
  eleventyConfig.addFilter("head", (list, n) => list.slice(0, n));
  eleventyConfig.addFilter("md", (value) => md.renderInline(String(value ?? "")));
  eleventyConfig.addFilter("number", (value) => value.toLocaleString("en"));
  eleventyConfig.addFilter("plot", plot);
  // largest value in a bars section, so bar widths can be percentages of it
  eleventyConfig.addFilter("maxValue", (rows) =>
    Math.max(...rows.flatMap((row) => row.values))
  );

  eleventyConfig.addCollection("updates", (api) =>
    api.getFilteredByGlob("src/updates/*.md").reverse()
  );

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
};
