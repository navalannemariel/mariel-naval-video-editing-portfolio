/* ===== EDIT YOUR CONTENT HERE ===== */
const EMAIL = "mariel.04naval@gmail.com";

// VIDEOS: set `src` to any of these:
//   "videos/skincare-ad.mp4"                  -> a file inside the /videos folder
//   "https://example.com/clip.mp4"            -> a direct .mp4 link
//   "https://youtu.be/XXXXXXXXXXX"            -> YouTube (unlisted works too)
//   "https://vimeo.com/123456789"             -> Vimeo
//   "https://drive.google.com/file/d/ID/view" -> Google Drive (set sharing to "Anyone with the link")
// Optional per clip: poster:"videos/thumb.jpg" (cover image) and ratio:"9:16" | "16:9" | "1:1".
// Leave src:"" to keep the animated placeholder.
const clips = [
  // kind (filter): "ad" | "ugc" | "long"   ·   type: the label shown on the badge   ·   ratio: "9:16" | "16:9" | "1:1"
  { id:"01", title:"Matsui Hair Scissors Ad", kind:"ad", type:"Product ad", ratio:"9:16", len:18, c:["#d9b8a0","#a9b8a0"], src:"videos/matsui-scissors.mp4", poster:"videos/matsui-scissors.jpg", note:"Macro shots cut to a steady rhythm so every detail of the shears shows. Clean text and a “tap to shop” ending turn views into sales." },
  { id:"02", title:"Vice Co. · Dew It All Lip Gloss", kind:"ad", type:"Product demo ad", ratio:"9:16", len:21, c:["#e3c9a0","#c98f6b"], src:"videos/vice-co-dew-it-all.mp4", poster:"videos/vice-co-dew-it-all.jpg", note:"Close-ups and skin swatches matched shade by shade, with true-to-product color. Tight, tidy cuts let the product do the selling." },
  { id:"03", title:"Puffi Air Diffuser Ad", kind:"ad", type:"Motion graphics ad", ratio:"9:16", len:24, c:["#b7c4d6","#8fa3a0"], src:"videos/puffi-air.mp4", poster:"videos/puffi-air.jpg", note:"Quick visual beats with word-by-word captions that carry the message, even with the sound off. The pacing builds to a clear Black Friday offer." },
  { id:"04", title:"Tree Myths Busted", kind:"ugc", type:"Talking head · educational", ratio:"9:16", len:26, c:["#c9bfd9","#9db596"], src:"videos/tree-myth-busted.mp4", poster:"videos/tree-myth-busted.jpg", note:"An animated title hooks the viewer, then dead air is cut so the expert’s talk stays tight. Highlighted keywords in the captions make it easy to follow." },
  { id:"05", title:"Hugz · Social Growth Tips", kind:"ugc", type:"Talking head · social tips", ratio:"9:16", len:67, c:["#a9b8a0","#6f8b7a"], src:"videos/hugz.mp4", poster:"videos/hugz.jpg", note:"Jump cuts with no dead air, bold captions with highlighted keywords, and b-roll that backs each tip. Built around a hook and ends on a clear call to action." },
  { id:"06", title:"NAD+ Supplement UGC Ad", kind:"ugc", type:"UGC-style ad", ratio:"9:16", len:90, c:["#d6c4a8","#8a9aa8"], src:"videos/sample-vid.mp4", poster:"videos/sample-vid.jpg", note:"A story that moves from problem to solution, with captions that highlight the key claims and b-roll that backs them. It ends on a product reveal and sale urgency to close." },
  { id:"07", title:"Minecraft Test Edit", kind:"long", type:"YouTube gaming edit", ratio:"16:9", len:58, c:["#b9c9a8","#7f9a86"], src:"videos/minecraft-test-edit.mp4", poster:"videos/minecraft-test-edit.jpg", note:"Fast, energetic pacing that blends game assets and cinematic clips. Overlays and an animated subscribe button add the polish YouTube viewers expect." },
  { id:"08", title:"Brazilian Jiu-Jitsu Explainer", kind:"long", type:"Animated explainer", ratio:"16:9", len:73, c:["#c9bfa8","#9aa8a0"], src:"videos/brazilian-jujitsu.mp4", poster:"videos/brazilian-jujitsu.jpg", note:"Turns a complex argument into a clear story, one point at a time. Doodle visuals, annotations and on-screen text appear as each idea lands." }
];
const skills = [
  "Adobe Premiere Pro", "CapCut",
  "Short-form editing (Reels, Shorts, TikTok)", "Talking head & UGC editing",
  "Social media ad editing", "Motion graphics & basic visual effects",
  "Color correction & audio synchronization", "Captions"
];
const tools = ["Premiere Pro","CapCut","Higgsfield AI","Kling","Suno AI","ElevenLabs","ChatGPT"];
const flow = [
  ["Brief & footage","I start from the goal and the raw footage: who it's for, what it should make them do, and how the first seconds will hook them."],
  ["Cut & pace","Clean cuts, strong pacing and B-roll, with the rhythm set for Reels, Shorts, TikTok or long-form."],
  ["Captions & motion","Captions, text animation, motion graphics and basic visual effects that support the message."],
  ["Color & sound","Color correction and synchronized audio so everything feels polished and consistent."],
  ["AI assist · when needed","Higgsfield AI, Kling, Suno AI and ElevenLabs for clips, music or voiceover as a project calls for them, blended with real footage."],
  ["Deliver","Clean exports for each platform, organised files and revisions on deadline."]
];
const modes = [
  ["Punchy","Fast cuts, bold captions and strong hooks for scroll-stopping ads."],
  ["Calm","Slower pacing, soft transitions and room to breathe for wellness and lifestyle."],
  ["Cinematic","Moody colour, deliberate shots and layered sound for brand stories."],
  ["Playful","Bouncy motion, expressive text and humour for younger audiences."]
];
const exp = [
  { yr:"2020 – 2024", title:"Freelance Video Editor", bullets:[
    "Edited different styles of short-form videos including talking-head content, social media reels, and advertisements for various clients.",
    "Created engaging long-form video edits using pacing, clean cuts, B-rolls, captions, visual effects, color correction, and synchronized audio.",
    "Managed projects from raw footage through final delivery while following client requirements and deadlines."] },
  { yr:"2024 – 2026", title:"STS — Video Editor / AI-Assisted Content Production", bullets:[
    "Edited video content as part of agency production workflows, including short-form social media content and promotional material.",
    "Used Higgsfield AI, Suno AI, and ElevenLabs as directed by the agency to create video clips, music, and voiceover assets for content production.",
    "Combined AI-generated assets with video editing to support the agency’s creative requirements and final deliverables."] }
];
const edu = [
  { yr:"2023 – 2024", title:"Bachelor of Science in Information Technology, Specialization in Web and Mobile Application", sub:"FEU Institute of Technology", bullets:[
    "Foundational knowledge of C++ programming and software development concepts, and markup and scripting languages like HTML, CSS, and JavaScript.",
    "Gained hands-on experience developing web applications, applying front-end and back-end fundamentals through academic projects."] },
  { yr:"2024 – Present", title:"Bachelor of Science in Information Technology, Specialization in Mobile and Web Application", sub:"National University of Manila", bullets:[
    "Developed mobile applications using Java, applying object-oriented programming principles and mobile development fundamentals.",
    "Built full-stack applications using the MERN stack (MongoDB, Express.js, React, and Node.js), focusing on responsive interfaces and functional web solutions."] }
];
/* ================================== */

const $ = (id) => document.getElementById(id);
const tc = (s) => `00:${String(Math.floor(s)).padStart(2,"0")}:${String(Math.floor((s%1)*24)).padStart(2,"0")}`;
const state = { filter:"all", list:[...clips], idx:0, t:0, playing:false, raf:0 };

/* ---------- theme ---------- */
const root = document.documentElement;
function setTheme(mode) {
  root.setAttribute("data-bs-theme", mode);
  $("themeKnob").textContent = mode === "dark" ? "☾" : "☀";
  try { localStorage.setItem("theme", mode); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("themeToggle").onclick = () => setTheme(root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark");

/* ---------- work / monitor ---------- */
/* ---------- real video helpers ---------- */
function embedUrl(src) {
  let m;
  if ((m = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/))) return `https://www.youtube.com/embed/${m[1]}?rel=0&playsinline=1`;
  if ((m = src.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return `https://player.vimeo.com/video/${m[1]}`;
  if ((m = src.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) return `https://drive.google.com/file/d/${m[1]}/preview`;
  return null;
}
$("realVideo").addEventListener("loadedmetadata", () => {
  const v = $("realVideo"), c = state.list[state.idx];
  if (!c || !c.src || !isFinite(v.duration)) return;
  c.len = Math.max(1, Math.round(v.duration));
  const b = document.querySelectorAll(".clip-block")[state.idx];
  if (b) b.style.flex = c.len;
  $("clipMeta").textContent = `${state.idx+1} / ${state.list.length} · ${c.len}s`;
  paint();
});
$("realVideo").addEventListener("timeupdate", () => { state.t = $("realVideo").currentTime; paint(); });


function renderFilters() {
  $("filters").innerHTML = [["all","All"],["ad","Ads & promos"],["ugc","Talking head & UGC"],["long","Long-form"]]
    .map(([k,l]) => `<button class="chip ${state.filter===k?"active":""}" data-k="${k}">${l}</button>`).join("");
  $("filters").querySelectorAll("button").forEach((b) => b.onclick = () => {
    state.filter = b.dataset.k;
    state.list = clips.filter((c) => state.filter === "all" || c.kind === state.filter);
    renderFilters(); renderClips(); select(0, false);
  });
}
function renderClips() {
  $("clips").innerHTML = state.list.map((c,i) =>
    `<button class="clip-block" data-i="${i}" style="flex:${c.len};background:linear-gradient(90deg,${c.c[0]},${c.c[1]})">${c.title}</button>`).join("");
  $("clips").querySelectorAll("button").forEach((b) => b.onclick = () => select(+b.dataset.i, true));
}
function select(i, autoplay) {
  const n = state.list.length;
  state.idx = (i + n) % n; state.t = 0; state.playing = autoplay;
  const c = state.list[state.idx], ratio = c.ratio || (c.kind === "long" ? "16:9" : "9:16");
  const m = $("monitor");
  m.className = "monitor " + ({ "9:16":"vertical", "1:1":"square" }[ratio] || "wide");
  m.style.background = `linear-gradient(150deg,${c.c[0]},${c.c[1]})`;
  $("clipBadge").textContent = (c.type || ({ ad:"Ad", ugc:"Talking head & UGC", long:"Long-form" }[c.kind] || "Video")) + " · " + ratio;
  $("clipTitle").textContent = c.title;
  $("clipNote").textContent = c.note;
  $("clipMeta").textContent = `${state.idx+1} / ${n} · ${c.len}s`;
  document.querySelectorAll(".clip-block").forEach((b,k) => b.classList.toggle("active", k === state.idx));
  const v = $("realVideo"), f = $("embedVideo"), emb = c.src ? embedUrl(c.src) : null, placeholder = !c.src;
  v.pause();
  v.classList.toggle("d-none", placeholder || !!emb);
  f.classList.toggle("d-none", !emb);
  ["playBtn","timecode","progress"].forEach((id) => $(id).classList.toggle("d-none", !placeholder));
  if (emb) f.src = emb + (autoplay ? (emb.includes("?") ? "&" : "?") + "autoplay=1" : "");
  else f.removeAttribute("src");
  if (c.src && !emb) { v.poster = c.poster || ""; v.src = c.src; if (autoplay) v.play().catch(() => {}); }
  else { v.removeAttribute("src"); v.removeAttribute("poster"); v.load(); }
  paint(); loop();
}
function paint() {
  const c = state.list[state.idx];
  const total = state.list.reduce((a,x) => a + x.len, 0);
  const before = state.list.slice(0, state.idx).reduce((a,x) => a + x.len, 0);
  $("timecode").textContent = `${tc(state.t)} / ${tc(c.len)}`;
  $("progress").style.width = (state.t / c.len * 100) + "%";
  $("playBtn").textContent = state.playing ? "❚❚" : "▶";
  const pct = (before + state.t) / total;
  $("playhead").style.left = `calc(8px + (100% - 16px) * ${pct})`;
}
function loop() {
  cancelAnimationFrame(state.raf);
  if (!state.playing || state.list[state.idx].src) return;
  let last = performance.now();
  const tick = (now) => {
    state.t += (now - last) / 1000; last = now;
    if (state.t >= state.list[state.idx].len) state.t = 0;
    paint(); state.raf = requestAnimationFrame(tick);
  };
  state.raf = requestAnimationFrame(tick);
}
$("playBtn").onclick = () => { state.playing = !state.playing; paint(); loop(); };
$("prevBtn").onclick = () => select(state.idx - 1, true);
$("nextBtn").onclick = () => select(state.idx + 1, true);

/* ---------- AI process ---------- */
function renderSteps(active) {
  $("steps").innerHTML = flow.map(([n],i) => `<button class="chip alt ${i===active?"active":""}" data-i="${i}">${i+1}. ${n}</button>`).join("");
  $("stepTitle").textContent = flow[active][0];
  $("stepText").textContent = flow[active][1];
  $("steps").querySelectorAll("button").forEach((b) => b.onclick = () => renderSteps(+b.dataset.i));
}

/* ---------- skills / tools / modes / experience ---------- */
$("skillList").innerHTML = skills.map((n) => `<div class="col-md-6"><div class="skill-item">${n}</div></div>`).join("");
$("toolList").innerHTML = tools.map((t) => `<span class="chip tool">${t}</span>`).join("");
function renderModes(active) {
  $("modes").innerHTML = modes.map(([n],i) => `<button class="chip ${i===active?"active":""}" data-i="${i}">${n}</button>`).join("");
  $("modeText").textContent = modes[active][1];
  $("modes").querySelectorAll("button").forEach((b) => b.onclick = () => renderModes(+b.dataset.i));
}
const rows = (list) => list.map((r) =>
  `<div class="exp-row"><span class="yr">${r.yr}</span><div><h3 class="d h4">${r.title}</h3>${r.sub ? `<p class="muted mb-2">${r.sub}</p>` : ""}<ul class="muted mb-0 ps-3 col-md-10">${r.bullets.map((b) => `<li class="mb-1">${b}</li>`).join("")}</ul></div></div>`).join("");
$("expList").innerHTML = rows(exp);
$("eduList").innerHTML = rows(edu);

/* ---------- contact ---------- */
$("gmailBtn").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent("Let's work together")}`;
$("copyBtn").onclick = () => {
  navigator.clipboard && navigator.clipboard.writeText(EMAIL);
  $("copyBtn").textContent = "Copied ✓";
  setTimeout(() => $("copyBtn").textContent = EMAIL, 1800);
};
$("yr").textContent = new Date().getFullYear();

/* ---------- init ---------- */
renderFilters(); renderClips(); select(0, false); renderSteps(0); renderModes(0);
