const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)];
assert.ok(scripts.length, "homepage should contain an inline calculator script");
const source = scripts[scripts.length - 1][1];

class Element {
  constructor(id, value = "") {
    this.id = id;
    this.value = String(value);
    this.defaultValue = String(value);
    this.textContent = "";
    this.disabled = false;
    this.dataset = {};
    this.attributes = {};
    this.listeners = {};
    this.validity = { badInput: false };
    this.style = {};
  }
  addEventListener(type, callback) {
    (this.listeners[type] ||= []).push(callback);
  }
  dispatch(type, extra = {}) {
    const event = { preventDefault() {}, ...extra };
    for (const callback of this.listeners[type] || []) callback.call(this, event);
  }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  focus() {}
  select() {}
  get valueAsNumber() { return this.value.trim() === "" ? NaN : Number(this.value); }
  checkValidity() {
    if (this.value.trim() === "") return false;
    const n = this.valueAsNumber;
    if (!Number.isFinite(n)) return false;
    if (this.min !== undefined && n < Number(this.min)) return false;
    if (this.max !== undefined && n > Number(this.max)) return false;
    if (this.step !== undefined && Math.abs(n / Number(this.step) - Math.round(n / Number(this.step))) > 1e-7) return false;
    return true;
  }
}

const defaults = {
  hours: 4, rate: 20, other: 20, margin: 20, buffer: 0, quote: ""
};
const elements = Object.fromEntries(
  Object.entries(defaults).map(([id, value]) => [id, new Element(id, value)])
);
for (const [id, min, max, step] of [
  ["hours", 0, 10000, 0.01],
  ["rate", 0, 100000, 0.01],
  ["other", 0, 1000000, 0.01],
  ["margin", 0, 90, 0.01],
  ["buffer", 0, 100, 0.01],
  ["quote", 0, 25000000000, 0.01]
]) {
  elements[id].min = min;
  elements[id].max = max;
  elements[id].step = step;
}
const form = new Element("calc");
form.checkValidity = () => ["hours", "rate", "other", "margin", "buffer"].every(id => elements[id].checkValidity());
form.reportValidity = () => {};
const ids = ["hours", "rate", "other", "margin", "buffer", "quote", "calcstatus",
  "price", "breakdown", "labour-cost", "other-cost", "reserve-cost", "effective",
  "summarytext", "copyestimate", "printestimate", "summarystatus", "comparison", "year"];
for (const id of ids) if (!elements[id]) elements[id] = new Element(id);
elements.copyestimate.disabled = true;
elements.printestimate.disabled = true;

const presetNames = ["cleaning", "detailing", "freelance"];
const presetButtons = presetNames.map(name => {
  const button = new Element("preset-" + name);
  button.dataset.preset = name;
  return button;
});
const presetLinks = presetNames.map(name => {
  const link = new Element("link-" + name);
  link.dataset.loadPreset = name;
  return link;
});
const document = {
  getElementById(id) { return elements[id]; },
  querySelectorAll(selector) {
    if (selector === "[data-preset]") return presetButtons;
    if (selector === "[data-load-preset]") return presetLinks;
    return [];
  }
};
const navigator = { clipboard: { writeText: async () => {} } };
const window = { print() {} };
vm.runInNewContext(source, { document, navigator, window, Intl, BigInt, Number, Math, String, Error });

function price() { return elements.price.textContent; }
function submit() { form.dispatch("submit"); }
function setValues(values) {
  for (const [id, value] of Object.entries(values)) {
    elements[id].value = String(value);
    form.dispatch("input");
  }
}

const tests = [];
function test(name, fn) {
  fn();
  tests.push(name);
}

test("default inputs produce £125.00", () => {
  assert.equal(price(), "£125.00");
});
test("cleaning preset produces £114.00", () => {
  presetButtons[0].dispatch("click");
  assert.equal(price(), "£114.00");
});
test("detailing preset produces £123.75", () => {
  presetButtons[1].dispatch("click");
  assert.equal(price(), "£123.75");
});
test("freelance preset produces £218.40", () => {
  presetButtons[2].dispatch("click");
  assert.equal(price(), "£218.40");
});
test("zero-cost and zero-margin boundary produces £0.00", () => {
  setValues({ hours: 0, rate: 0, other: 0, margin: 0, buffer: 0 });
  submit();
  assert.equal(price(), "£0.00");
});
test("one-penny cost rounds up correctly", () => {
  setValues({ hours: 0, rate: 0, other: 0.01, margin: 0, buffer: 0 });
  submit();
  assert.equal(price(), "£0.01");
});
test("90% margin boundary remains finite", () => {
  setValues({ hours: 1, rate: 10, other: 0, margin: 90, buffer: 0 });
  submit();
  assert.equal(price(), "£100.00");
});
test("changing an input marks the result stale and disables copy/print", () => {
  elements.hours.value = "2";
  form.dispatch("input");
  assert.equal(price(), "—");
  assert.equal(elements.copyestimate.disabled, true);
  assert.equal(elements.printestimate.disabled, true);
});
test("reset restores default inputs and recalculates", () => {
  form.dispatch("reset");
  assert.equal(price(), "£125.00");
  assert.equal(elements.hours.value, "4");
});
test("out-of-range margin does not replace the last valid result", () => {
  elements.margin.value = "91";
  submit();
  assert.equal(price(), "£125.00");
});

console.log("PASS: " + tests.length + " calculator behaviour tests");
for (const name of tests) console.log(" - " + name);
