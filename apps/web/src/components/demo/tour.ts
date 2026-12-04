/**
 * Plays the platform tour: a cursor moves, clicks and types through the sample workspace while
 * the narration follows. Chapters can be picked, paused and stepped. Under reduced motion it never
 * plays on its own, and each chapter opens in its finished state.
 */
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

// Which screen and which sidebar item belong to each chapter.
const SCENE = [0, 1, 2, 3, 4, 5, 5, 9, 6, 7, 8];
const NAV = ["Overview", "Jobs", "Settings", "Intake", "CV bank", "CV bank", "CV bank", "CV bank", "Jobs", "Team", "Settings"];
const CRUMB = ["Overview", "Jobs / New job", "Settings", "Intake / Upload", "CV bank", "CV bank / Johanna Lund", "CV bank / Johanna Lund", "CV bank / Johanna Lund / Due diligence", "Jobs / Logistics Analyst", "Team", "Settings"];

class Stop extends Error {}

export function initTour(root: HTMLElement) {
  const chapters: string[][] = JSON.parse(root.dataset.chapters!);
  const dm = root.querySelector<HTMLElement>(".dm")!;
  const scaleBox = root.querySelector<HTMLElement>("[data-scale]")!;
  const viewport = root.querySelector<HTMLElement>("[data-viewport]")!;
  const cursor = root.querySelector<HTMLElement>("[data-cursor]")!;
  const say = root.querySelector<HTMLElement>("[data-say]")!;
  const title = root.querySelector<HTMLElement>("[data-title]")!;
  const count = root.querySelector<HTMLElement>("[data-count]")!;
  const end = root.querySelector<HTMLElement>("[data-end]")!;
  const toggleLabel = root.querySelector<HTMLElement>("[data-toggle-label]")!;
  const chButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-ch]")];
  const scenes = [...dm.querySelectorAll<HTMLElement>("[data-scene]")];
  const pristine = scenes.map((s) => s.innerHTML);
  const titles = chButtons.map((b) => b.querySelector(".tour__t")!.textContent!);

  let ch = 0, playing = false, run = 0, instant = false, gate: (() => void) | null = null, s = 1;

  // Fit the fixed-size mock into whatever width the page gives it.
  // On narrow screens the mock stays readable and the view follows the cursor instead.
  let panX = 0;
  const fit = () => { s = Math.min(1, Math.max(0.6, viewport.clientWidth / 1100)); viewport.style.setProperty("--s", String(s)); pan(panX); };
  function pan(x: number) {
    panX = x;
    const vw = viewport.clientWidth, full = 1100 * s;
    const off = full <= vw ? 0 : Math.max(0, Math.min(full - vw, x * s - vw * 0.5));
    scaleBox.style.transform = `translateX(${(-off).toFixed(0)}px) scale(${s})`;
  }
  new ResizeObserver(fit).observe(viewport);
  fit();

  const scene = () => scenes[SCENE[ch]];
  const $ = (t: string) => scene().querySelector<HTMLElement>(`[data-t="${t}"]`)!;

  // Waiting respects pause and cancels when the chapter changes.
  async function wait(ms: number, id: number) {
    if (instant) { if (id !== run) throw new Stop(); return; }
    let left = ms;
    while (left > 0) {
      if (id !== run) throw new Stop();
      if (!playing) { await new Promise<void>((r) => (gate = r)); continue; }
      const step = Math.min(left, 50);
      await new Promise((r) => setTimeout(r, step));
      left -= step;
    }
    if (id !== run) throw new Stop();
  }

  function point(el: Element) {
    const a = el.getBoundingClientRect(), b = dm.getBoundingClientRect();
    return [(a.left - b.left + Math.min(a.width * 0.5, 60)) / s, (a.top - b.top + a.height * 0.55) / s];
  }

  function makeOps(id: number) {
    const w = (ms: number) => wait(ms, id);
    return {
      w,
      say: async (i: number) => {
        say.textContent = chapters[ch][i];
        say.classList.remove("swap"); void say.offsetWidth; say.classList.add("swap");
        progress(i);
        await w(400);
      },
      move: async (el: Element) => {
        const [x, y] = point(el);
        pan(x);
        cursor.classList.remove("hide");
        cursor.style.transform = `translate(${x.toFixed(0)}px, ${y.toFixed(0)}px)`;
        await w(950);
      },
      click: async (el: HTMLElement) => {
        const [x, y] = point(el);
        pan(x);
        cursor.classList.remove("hide");
        cursor.style.transform = `translate(${x.toFixed(0)}px, ${y.toFixed(0)}px)`;
        await w(950);
        cursor.classList.remove("click"); void cursor.offsetWidth; cursor.classList.add("click");
        el.classList.add("press");
        await w(160);
        el.classList.remove("press");
        await w(200);
      },
      type: async (el: HTMLElement, text: string, speed = 55) => {
        dm.querySelectorAll(".focus").forEach((f) => f.classList.remove("focus"));
        el.classList.add("focus");
        if (instant) { el.textContent = text; el.classList.remove("focus"); return; }
        for (let i = 1; i <= text.length; i++) {
          el.textContent = text.slice(0, i);
          await w(text[i - 1] === " " ? speed * 1.6 : speed * (0.6 + Math.random() * 0.8));
        }
        await w(350);
        el.classList.remove("focus");
      },
      on: (el: Element, cls = "on") => el.classList.add(cls),
      off: (el: Element, cls = "on") => el.classList.remove(cls),
    };
  }
  type Ops = ReturnType<typeof makeOps>;

  const lineSet = (i: number, state: "checking" | "waiting" | "verified") => {
    const li = scene().querySelector<HTMLElement>(`[data-line="${i}"]`)!;
    const st = li.querySelector<HTMLElement>(".dm-st")!;
    st.className = "dm-st " + (state === "verified" ? "dm-st--ok" : "dm-st--warn");
    st.textContent = state === "verified" ? "Verified" : state === "checking" ? "Checking" : "Waiting for answer";
    li.classList.toggle("v", state === "verified");
    li.classList.add("flash"); setTimeout(() => li.classList.remove("flash"), 900);
    const n = scene().querySelectorAll(".dm-lines li.v").length;
    scene().querySelectorAll(".dm-meter i").forEach((m, k) => m.classList.toggle("on", k < n));
    $("vcount").textContent = `${n} of 5 lines verified`;
  };

  async function drag(o: Ops, card: HTMLElement, colName: string) {
    const col = scene().querySelector<HTMLElement>(`[data-col="${colName}"]`)!;
    await o.click(card);
    const a = card.getBoundingClientRect(), h5 = col.querySelector("h5")!.getBoundingClientRect();
    const last = col.querySelector(".dm-card2:last-of-type");
    const ty = last ? last.getBoundingClientRect().bottom + 8 : h5.bottom + 10;
    const dx = (h5.left - a.left) / s, dy = (ty - a.top) / s;
    card.classList.add("lift");
    col.classList.add("over");
    card.style.transform = `translate(${dx}px, ${dy}px) rotate(1.5deg)`;
    const [cx, cy] = point(card);
    cursor.style.transform = `translate(${(cx + dx).toFixed(0)}px, ${(cy + dy).toFixed(0)}px)`;
    await o.w(instant ? 0 : 1000);
    card.style.transition = "none"; card.style.transform = "";
    col.appendChild(card);
    void card.offsetWidth; card.style.transition = "";
    card.classList.remove("lift"); col.classList.remove("over");
    scene().querySelectorAll<HTMLElement>("[data-col]").forEach((c) => (c.querySelector("h5 small")!.textContent = String(c.querySelectorAll(".dm-card2").length)));
    await o.w(500);
  }

  // The chapters, in the order of the narration.
  const SCRIPTS: ((o: Ops) => Promise<void>)[] = [
    async (o) => {
      await o.say(0); await o.w(1800);
      await o.move($("job1")); o.on($("job1"), "hl"); await o.w(600);
      await o.say(1); o.on($("bars")); await o.w(4200);
    },
    async (o) => {
      await o.say(0);
      await o.click($("title")); await o.type($("title"), "Logistics Analyst");
      await o.click($("loc")); await o.type($("loc"), "Gothenburg");
      await o.click($("smin")); await o.type($("smin"), "38 000", 80);
      await o.click($("smax")); await o.type($("smax"), "46 000", 80);
      await o.click($("ad")); await o.type($("ad"), "You'll plan the flow of goods through our two warehouses and work closely with the site managers. You know your way around forecasting and enjoy finding the simpler route.", 22);
      await o.click($("save")); $("jobtitle-h").textContent = "Logistics Analyst";
      await o.say(1);
      await o.click($("publish")); $("jobstatus").textContent = "Published"; o.on($("jobstatus"), "dm-st--ok");
      await o.w(3000);
    },
    async (o) => {
      await o.say(0);
      await o.move($("ch1")); await o.w(500);
      await o.click($("ch2").querySelector("i")!); o.on($("ch2"), "dm-tg--on"); await o.w(500);
      await o.click($("ch3").querySelector("i")!); o.on($("ch3"), "dm-tg--on"); await o.w(400);
      o.on($("mail")); await o.w(1400);
      o.on($("env")); await o.w(1600);
      await o.say(1); await o.w(4200);
    },
    async (o) => {
      await o.say(0);
      await o.move($("drop")); o.on($("drop")); await o.w(500);
      o.on($("drop"), "done"); o.on($("files")); await o.w(3200);
      o.on($("files"), "gone"); o.on($("review")); await o.w(900);
      await o.say(1);
      await o.click($("fixmail")); $("fixmail").classList.remove("dm-miss");
      await o.type($("fixmail"), "peter.sandberg@example.com", 45);
      $("fixst").textContent = "Ready"; $("fixst").className = "dm-st dm-st--ok"; $("fix").classList.remove("warn");
      await o.say(2);
      await o.click($("confirm")); o.on($("toast1")); await o.w(4200);
    },
    async (o) => {
      await o.say(0); await o.w(800);
      await o.click($("q")); $("q").closest(".dm-search")!.classList.add("focus");
      await o.type($("q"), '"forklift licence" AND (Swedish OR Norwegian) NOT intern', 48);
      $("q").closest(".dm-search")!.classList.remove("focus");
      await o.say(1); o.on($("chips")); await o.w(1200);
      o.on($("count")); o.on($("res")); await o.w(900);
      await o.say(2); await o.move($("r1")); o.on($("r1"), "hl"); await o.w(4000);
    },
    async (o) => {
      await o.say(0); await o.move(scene().querySelector(".dm-lines")!); await o.w(3200);
      await o.say(1);
      const star = scene().querySelector<HTMLElement>('[data-star="4"]')!;
      await o.click(star); scene().querySelectorAll<HTMLElement>("[data-star]").forEach((st) => st.classList.toggle("on", Number(st.dataset.star) <= 4));
      await o.click($("tags")); await o.type($("newtag"), "forklift", 70);
      await o.click($("note")); await o.type($("note"), "Strong on planning. Ask about the second warehouse in the interview.", 30);
      await o.click($("addjob")); o.on($("toast2")); await o.w(3800);
    },
    async (o) => {
      await o.say(0); cursor.classList.add("hide");
      lineSet(0, "checking"); await o.w(500); lineSet(1, "checking"); await o.w(500); lineSet(2, "checking"); await o.w(500); lineSet(3, "checking"); await o.w(2200);
      await o.say(1);
      lineSet(0, "verified"); await o.w(1400); lineSet(2, "verified"); await o.w(1400); lineSet(1, "waiting"); await o.w(1200); lineSet(3, "verified"); await o.w(1400); lineSet(1, "verified"); await o.w(1800);
      await o.say(2); await o.w(5200);
    },
    async (o) => {
      await o.say(0);
      await o.click($("run")); $("run").style.display = "none"; o.on($("scan")); await o.w(3400);
      o.off($("scan")); o.on($("report")); o.on($("pdf")); await o.w(1200);
      await o.say(1);
      await o.move($("f0")); o.on($("f0"), "hl"); await o.w(1800); o.off($("f0"), "hl");
      await o.move($("f2")); o.on($("f2"), "hl"); await o.w(2400); o.off($("f2"), "hl");
      await o.move($("f4")); o.on($("f4"), "hl"); await o.w(1800); o.off($("f4"), "hl");
      await o.say(2); await o.move($("prof")); await o.w(5200);
      await o.say(3);
      let n = 0;
      for (const k of ["a0", "a1", "a3"]) { await o.click($(k)); $(k).textContent = "Accepted"; o.on($(k), "done"); $("rev").textContent = `${++n} of 5`; }
      await o.click($("pdf")); o.on($("toast3")); await o.w(4000);
    },
    async (o) => {
      await o.say(0); await o.w(2600);
      await o.say(1); await drag(o, $("mv"), "Interview"); await o.w(1200);
      await o.say(2); await o.click($("hire"));
      const dialog = $("hiredlg");
      o.on(dialog);
      await o.click($("start")); await o.type($("start"), "1 February 2027", 60);
      await o.click($("hireok")); o.off(dialog); await o.w(500);
      await drag(o, scene().querySelector<HTMLElement>('.dm-card2[data-t="hire"]')!, "Hired"); await o.w(3000);
    },
    async (o) => {
      await o.say(0);
      await o.click($("inv")); await o.type($("inv"), "jonas.lind@example.com", 45);
      await o.click($("role")); $("role").textContent = "Hiring manager"; await o.w(500);
      await o.click($("send")); o.on($("newrow")); await o.w(900);
      await o.say(1); await o.move($("newrow")); await o.w(5000);
    },
    async (o) => {
      await o.say(0);
      await o.click($("r24")); o.off($("r12")); o.on($("r24")); await o.w(3200);
      await o.say(1);
      await o.click($("ai1")); o.off($("ai0")); o.on($("ai1")); o.on(scene().querySelector(".dm-key")!); await o.w(400);
      await o.click($("key")); await o.type($("key"), "••••••••••••••••••••", 40);
      await o.click($("test")); await o.w(700); o.on($("tested")); await o.w(5000);
    },
  ];

  function progress(i: number) {
    const p = (i + 1) / chapters[ch].length;
    chButtons[ch].style.setProperty("--p", String(p));
  }

  function setPlaying(v: boolean) {
    playing = v;
    root.toggleAttribute("data-playing", v);
    toggleLabel.textContent = v ? root.dataset.pause! : root.dataset.play!;
    if (v && gate) { const g = gate; gate = null; g(); }
  }

  function show(i: number) {
    ch = i;
    const id = ++run;
    if (gate) { const g = gate; gate = null; g(); }
    end.hidden = true;
    pan(560);
    scenes.forEach((sc, k) => { if (k === SCENE[i]) sc.innerHTML = pristine[k]; sc.classList.toggle("on", k === SCENE[i]); });
    dm.querySelectorAll<HTMLElement>("[data-nav]").forEach((n) => n.classList.toggle("on", n.dataset.nav === NAV[i]));
    dm.querySelector("[data-crumb]")!.textContent = CRUMB[i];
    chButtons.forEach((b, k) => { b.toggleAttribute("aria-current", k === i); if (k === i) b.setAttribute("aria-current", "step"); b.style.setProperty("--p", k < i ? "1" : "0"); });
    const ol = chButtons[i].closest("ol")!, li = chButtons[i].parentElement!;
    if (ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: li.offsetLeft - ol.offsetLeft - 16, behavior: reduce.matches ? "auto" : "smooth" });
    title.textContent = titles[i];
    count.textContent = `${root.dataset.step} ${i + 1} ${root.dataset.of} ${chapters.length}`;
    say.textContent = chapters[i][0];
    return id;
  }

  async function play(from: number) {
    for (let i = from; i < chapters.length; i++) {
      const id = show(i);
      try {
        await wait(instant ? 0 : 700, id);
        await SCRIPTS[i](makeOps(id));
      } catch (e) {
        if (e instanceof Stop) return;
        throw e;
      }
      if (instant) return; // Reduced motion: one finished chapter at a time.
      if (i === chapters.length - 1) { end.hidden = false; cursor.classList.add("hide"); setPlaying(false); }
    }
  }

  function jump(i: number) {
    i = Math.max(0, Math.min(chapters.length - 1, i));
    instant = reduce.matches || !playing;
    if (instant) {
      // Paused or reduced motion: show the chapter's finished state, then wait for the reader.
      play(i).finally(() => { instant = false; say.textContent = chapters[i].join(" "); progress(chapters[i].length - 1); cursor.classList.add("hide"); });
    } else play(i);
  }

  root.querySelector("[data-toggle]")!.addEventListener("click", () => {
    if (playing) { setPlaying(false); return; }
    if (reduce.matches) { jump(ch + 1 < chapters.length ? ch + 1 : 0); return; }
    const suspended = !!gate && end.hidden;
    setPlaying(true);
    if (!end.hidden) play(0);
    else if (!suspended) play(ch);
  });
  root.querySelector("[data-next]")!.addEventListener("click", () => jump(ch + 1));
  root.querySelector("[data-prev]")!.addEventListener("click", () => jump(ch - 1));
  root.querySelector("[data-again]")!.addEventListener("click", () => { setPlaying(true); play(0); });
  chButtons.forEach((b, i) => b.addEventListener("click", () => jump(i)));
  root.addEventListener("keydown", (e) => {
    if ((e.target as HTMLElement).closest("a")) return;
    if (e.key === "ArrowRight") jump(ch + 1);
    if (e.key === "ArrowLeft") jump(ch - 1);
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden && playing) setPlaying(false); });

  // First view: start playing when the tour comes into view, unless motion is reduced.
  show(0);
  if (reduce.matches) { jump(0); return; }
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { io.disconnect(); if (run <= 1 && !playing) { setPlaying(true); play(0); } }
  }, { threshold: 0.45 });
  io.observe(viewport);
}
