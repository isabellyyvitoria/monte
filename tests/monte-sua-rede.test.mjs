// Testes locais do Monte sua rede, sem depender de navegador.
// Rode com: node tests/monte-sua-rede.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

class ClassList {
  constructor(el) { this.el = el; }
  add(...names) { names.forEach((n) => this.el.classes.add(n)); }
  remove(...names) { names.forEach((n) => this.el.classes.delete(n)); }
  toggle(name, force) {
    if (force === undefined) force = !this.el.classes.has(name);
    force ? this.el.classes.add(name) : this.el.classes.delete(name);
    return force;
  }
  contains(name) { return this.el.classes.has(name); }
}

class Element {
  constructor(tag = "div") {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.classes = new Set();
    this.classList = new ClassList(this);
    this.style = {};
    this.dataset = {};
    this.attributes = {};
    this.listeners = {};
    this._innerHTML = "";
    this.textContent = "";
    this.disabled = false;
    this.width = 0;
    this.height = 0;
  }
  set className(value) { this.classes = new Set(String(value).split(/\s+/).filter(Boolean)); }
  get className() { return [...this.classes].join(" "); }
  set innerHTML(value) { this._innerHTML = String(value); this.children = []; }
  get innerHTML() { return this._innerHTML; }
  appendChild(child) { this.children.push(child); return child; }
  remove() {}
  setAttribute(name, value) { this.attributes[name] = String(value); }
  getAttribute(name) { return this.attributes[name]; }
  addEventListener(name, fn) { (this.listeners[name] ||= []).push(fn); }
  querySelector() { const el = new Element(); el.parentNode = this; return el; }
  removeChild(child) { this.children = this.children.filter((item) => item !== child); }
  querySelectorAll() { return []; }
  getBoundingClientRect() { return { width: 390, height: 430, top: 0, bottom: 430 }; }
  scrollIntoView() {}
  focus() {}
  click() { (this.listeners.click || []).forEach((fn) => fn()); }
  getContext() {
    return new Proxy({}, {
      get(_target, prop) {
        if (prop === "measureText") return (text) => ({ width: String(text).length * 10 });
        return () => {};
      },
      set() { return true; },
    });
  }
  toBlob(callback) { callback(new Blob(["png"], { type: "image/png" })); }
}

const byId = new Map();
const document = {
  getElementById(id) {
    if (!byId.has(id)) byId.set(id, new Element());
    return byId.get(id);
  },
  createElement(tag) { return new Element(tag); },
  createElementNS(_ns, tag) { return new Element(tag); },
  querySelector() { return new Element(); },
  querySelectorAll() { return []; },
  body: new Element("body"),
  fonts: { ready: Promise.resolve() },
};

const sandbox = {
  console,
  document,
  performance,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  requestAnimationFrame: (fn) => fn(0),
  Blob,
  File,
  URL,
  navigator: {},
};
sandbox.window = sandbox;
sandbox.window.matchMedia = () => ({ matches: true });
sandbox.window.addEventListener = () => {};
sandbox.window.innerHeight = 844;
sandbox.window.scrollY = 0;
sandbox.window.scrollTo = () => {};

vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(new URL("../script.js", import.meta.url), "utf8"), sandbox);

const api = sandbox.window.__MonteSuaRedeTest;
assert.ok(api, "superfície de testes exposta");
const { state, evalCheck, loadMission } = api;
const internet = (src) => evalCheck({ type: "internet", src });
const server = (src) => evalCheck({ type: "server", src });
function setNetwork(cables, cfgPatch = {}) {
  state.cables = cables.map((c) => [...c]);
  state.cfg = {
    notebook: { ip: "auto", dns: "auto", ipAddr: "192.168.0.10", mask: "255.255.255.0", gateway: "192.168.0.1" },
    pc: { ip: "auto", dns: "auto", ipAddr: "192.168.0.11", mask: "255.255.255.0", gateway: "192.168.0.1" },
    router: { dhcp: true },
  };
  for (const [id, patch] of Object.entries(cfgPatch)) Object.assign(state.cfg[id], patch);
}
const full = [["notebook", "switch"], ["pc", "switch"], ["switch", "router"], ["router", "internet"], ["switch", "server"]];

// Caminho completo, ping, missões e modo livre com quatro testes.
setNetwork(full);
assert.equal(internet("notebook").ok, true);
assert.equal(internet("pc").ok, true);
assert.equal(server("notebook").ok, true);
assert.equal(server("pc").ok, true);
assert.equal(api.missions.find((m) => m.id === "free").checks.length, 4);

// Diagnóstico físico estruturado.
setNetwork([]);
let result = internet("notebook");
assert.equal(result.ok, false);
assert.match(result.stage, /Caminho físico/);
assert.ok(result.condition && result.review && result.investigate);

// DHCP desligado e DNS ausente são causas distintas.
setNetwork(full, { router: { dhcp: false } });
assert.match(internet("notebook").title, /DHCP/);
setNetwork(full, { pc: { dns: "none" } });
result = internet("pc");
assert.match(result.stage, /DNS/);
assert.equal(server("pc").ok, true, "servidor por IP não depende de DNS");

// IP manual correto funciona; sub-rede, máscara e gateway errados falham com causa própria.
setNetwork(full, { notebook: { ip: "manual", dns: "manual" } });
assert.equal(internet("notebook").ok, true);
setNetwork(full, { notebook: { ip: "manual", dns: "manual", ipAddr: "192.168.1.10" } });
assert.match(server("notebook").stage, /máscara/);
setNetwork(full, { notebook: { ip: "manual", dns: "manual", mask: "255.255.255.240" } });
assert.match(server("notebook").title, /outra sub-rede/);
setNetwork(full, { notebook: { ip: "manual", dns: "manual", gateway: "192.168.0.254" } });
assert.match(internet("notebook").stage, /Gateway/);
assert.equal(server("notebook").ok, true, "gateway errado não bloqueia servidor local");

// Equipamento final no meio do caminho não encaminha tráfego.
setNetwork([["notebook", "server"], ["server", "router"], ["router", "internet"]]);
assert.match(internet("notebook").stage, /Função/);

// Progressão: desafio bloqueado no início e três missões somam estrelas.
loadMission(0);
assert.equal(state.done.challenge, undefined);
state.done = { m1: true, m2: true, m3: true };
state.stars = { m1: 3, m2: 2, m3: 3, challenge: 3 };
assert.equal(api.totalStars(), 11);

// Certificado: código determinístico, dados e desenho em canvas.
const cert = api.certData("Isabelly Santos");
assert.match(cert.code, /^MSR-[A-Z0-9]{6}$/);
assert.equal(cert.code, api.certCode("Isabelly Santos", cert.date, cert.stars, cert.time));
const canvas = api.drawCertificate(cert);
assert.equal(canvas.width, 1200);
assert.equal(canvas.height, 850);

// Incidentes do desafio têm quatro verificações e configurações completas.
loadMission(3);
assert.equal(api.missions[3].checks.length, 4);
assert.ok(state.cfg.notebook.mask && state.cfg.pc.gateway);

// Fluxo jogável: missão 1, desafio final e diagnóstico do modo livre.
loadMission(0);
state.done = {}; state.stars = {};
api.tapDevice("switch"); api.tapDevice("router");
state.cfg.router.dhcp = true;
api.runTest();
await new Promise((resolve) => setTimeout(resolve, 250));
assert.equal(state.done.m1, true);
assert.equal(state.stars.m1, 3);

loadMission(3);
setNetwork(full);
api.runTest();
await new Promise((resolve) => setTimeout(resolve, 500));
assert.equal(state.done.challenge, true);
assert.ok(api.certData("Isabelly Santos").code.startsWith("MSR-"));

loadMission(4);
setNetwork([]);
api.runTest();
await new Promise((resolve) => setTimeout(resolve, 500));
assert.equal(state.checkResults.filter(Boolean).length, 0);
assert.match(byId.get("result").innerHTML, /Diagnóstico do modo livre/);
assert.match(byId.get("result").innerHTML, /Etapa/);

console.log("Monte sua rede: todos os testes passaram.");
process.exit(0); // encerra o relógio do desafio final iniciado no teste
