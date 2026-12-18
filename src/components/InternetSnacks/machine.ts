// Internet Snacks — the vending machine's behavior. Loaded once by
// InternetSnacks.astro (Astro bundles it as a deferred module, so the page's
// HTML is all there when this runs).
//
// The machine moves through phases, kept in `data-phase` on .snack-machine
// so CSS can style each one (with `data-code` holding the selection):
//
//   idle ─(A/B key)→ entering ─(1/2/3 key)→ selected
//   idle ─(tap a pack)─────────────────────→ selected
//   selected ─700ms→ dropping ─650ms→ tray ─(take)→ revealed ─(back)→ idle
//
// With reduced motion, both timers are 0, so it goes straight to the tray.
// Timers rather than `animationend` events on purpose: with reduced motion
// the CSS animations never run, so those events would never fire.
//
// Each slot draws from its own pool of coupons with no repeats: a shuffled
// queue per slot, refilled (and reshuffled) once it runs out.
//
// Rare finds: each vend first rolls for one (odds from the rare tray packs'
// `data-odds`, i.e. src/data/snacks.ts). A rare drop shows its own pack in
// the tray and its own reveal (.snack-rare) instead of a coupon, and doesn't
// use up a coupon from the slot's pool. `data-rare` on .snack-machine holds
// the find while it's in play, so CSS can light the machine up for it.
//
// `export {}` makes this file a module, so its top-level names (machine,
// announcer…) stay private instead of clashing with browser globals.
export {};

type Phase =
  | "idle"
  | "entering"
  | "selected"
  | "dropping"
  | "tray"
  | "revealed";

// The design's timings, in ms.
const NUDGE_MS = 700; // pack wiggles on its coil
const DROP_MS = 650; // pack falls to the tray

// LED text per phase ("entering" shows the row letter plus a cursor).
const LED_TEXT: Record<Phase, string> = {
  idle: "SELECT",
  entering: "",
  selected: "",
  dropping: "VENDING",
  tray: "ENJOY!",
  revealed: "THANK YOU",
};

// ===== Elements =====
// The page always renders all of these; bail out quietly if one is missing
// rather than throwing halfway through setup.
const page = document.querySelector<HTMLElement>(".internet-snacks");
const machine = document.querySelector<HTMLElement>(".snack-machine");
const prizes = document.querySelector<HTMLElement>(".snack-prizes");
const how = document.querySelector<HTMLElement>(".internet-snacks__how");
const led = machine?.querySelector<HTMLElement>(".snack-machine__led");
const announcer = machine?.querySelector<HTMLElement>(".snack-machine__status");
const takeButton = machine?.querySelector<HTMLButtonElement>(
  ".snack-machine__take",
);
const trayEmpty = machine?.querySelector<HTMLElement>(
  ".snack-machine__tray-empty",
);
const unwrapHint = machine?.querySelector<HTMLElement>(
  ".snack-machine__unwrap-hint",
);
const placeholder = prizes?.querySelector<HTMLElement>(
  ".snack-prizes__placeholder",
);
const soundButton = how?.querySelector<HTMLButtonElement>(
  ".internet-snacks__sound",
);
const soundState = how?.querySelector<HTMLElement>(
  ".internet-snacks__sound-state",
);

if (
  page &&
  machine &&
  prizes &&
  how &&
  led &&
  announcer &&
  takeButton &&
  trayEmpty &&
  unwrapHint &&
  placeholder &&
  soundButton &&
  soundState
) {
  // ===== State =====
  let phase: Phase = "idle";
  let code = ""; // "", "A", or a full code like "A2"
  let coupon: HTMLElement | null = null; // the last coupon vended
  let rare = ""; // "", or the rare find vended this round ("coal"…)
  let prize: HTMLElement | null = null; // what this round reveals
  let soundOn = false;
  let timer: number | undefined;

  const slots = Array.from(
    machine.querySelectorAll<HTMLElement>(".snack-machine__slot"),
  );
  const categories = Array.from(
    prizes.querySelectorAll<HTMLElement>(".snack-prizes__category"),
  );
  const allCoupons = Array.from(
    prizes.querySelectorAll<HTMLElement>(".snack-coupon"),
  );
  const rareReveals = Array.from(
    prizes.querySelectorAll<HTMLElement>(".snack-rare"),
  );
  const rarePacks = Array.from(
    takeButton.querySelectorAll<HTMLElement>(".snack-machine__tray-pack"),
  ).filter((pack) => pack.dataset.rare);

  const slotFor = (c: string) => slots.find((s) => s.dataset.code === c);
  const shelfFor = (c: string) => slotFor(c)?.dataset.shelf ?? c;
  const reducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ===== No-repeat pools =====
  const queues = new Map<string, HTMLElement[]>();

  // Fisher–Yates shuffle (a copy, so the source list keeps its order).
  const shuffled = <T>(items: T[]): T[] => {
    const out = [...items];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };

  const nextCoupon = (c: string): HTMLElement | null => {
    const pool = allCoupons.filter((el) => el.dataset.code === c);
    if (pool.length === 0) return null;
    let queue = queues.get(c) ?? [];
    if (queue.length === 0) {
      queue = shuffled(pool);
      // Don't let a fresh round start with the coupon that ended the last one.
      if (queue.length > 1 && queue[0] === coupon) {
        const first = queue.shift();
        if (first) queue.push(first);
      }
    }
    const next = queue.shift() ?? null;
    queues.set(c, queue);
    return next;
  };

  // ===== Rare finds =====
  // One roll per vend: each find gets its own 1-in-N slice of [0, 1), in
  // order, so with 25 and 30 it's coal 4%, fortune 3.3%, a snack otherwise.
  const rollRare = (): string => {
    const roll = Math.random();
    let chance = 0;
    for (const pack of rarePacks) {
      const odds = Number(pack.dataset.odds);
      if (odds > 0) chance += 1 / odds;
      if (roll < chance) return pack.dataset.rare ?? "";
    }
    return "";
  };

  const rareName = (kind: string) =>
    rarePacks.find((pack) => pack.dataset.rare === kind)?.dataset.name ?? kind;

  // ===== Sound: tiny square-wave blips, off by default =====
  let audio: AudioContext | undefined;
  const blip = (frequency: number, seconds = 0.06) => {
    if (!soundOn) return;
    try {
      audio ??= new AudioContext();
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = "square";
      osc.frequency.value = frequency;
      gain.gain.value = 0.04;
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audio.currentTime + seconds,
      );
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start();
      osc.stop(audio.currentTime + seconds);
    } catch {
      // No Web Audio (or it's blocked): the machine works fine silently.
    }
  };

  // ===== Rendering =====
  // Screen reader announcements. Cleared first so the same message twice in
  // a row (e.g. two "Selection cleared") is still read.
  const announce = (message: string) => {
    announcer.textContent = "";
    window.setTimeout(() => {
      announcer.textContent = message;
    }, 50);
  };

  const render = () => {
    machine.dataset.phase = phase;
    machine.dataset.code = code;
    machine.dataset.rare = rare;
    // Mirrored on the page root so the layout can react too: on narrow
    // screens the coupon replaces the machine once it's "revealed".
    page.dataset.phase = phase;

    led.textContent =
      phase === "entering"
        ? `${code}_`
        : phase === "selected"
          ? code
          : phase === "tray" && rare
            ? "RARE!"
            : LED_TEXT[phase];

    // Light up the keys that spell the current code while it's in play.
    const live = phase !== "idle" && phase !== "revealed";
    machine
      .querySelectorAll<HTMLElement>(".snack-machine__key")
      .forEach((key) => {
        const k = key.dataset.key ?? "";
        key.classList.toggle(
          "snack-machine__key--lit",
          live && k !== "CLR" && code.includes(k),
        );
      });

    // The slot being vended from, so CSS can animate its pack (nudge in
    // "selected", fall in "dropping", gone while it sits in the tray).
    slots.forEach((slot) => {
      slot.classList.toggle(
        "snack-machine__slot--active",
        live && phase !== "entering" && slot.dataset.code === code,
      );
    });

    // Tray: the vended pack and its "take" button, only in the tray phase.
    const inTray = phase === "tray";
    takeButton.hidden = !inTray;
    unwrapHint.hidden = !inTray;
    trayEmpty.hidden = inTray;
    takeButton
      .querySelectorAll<HTMLElement>(".snack-machine__tray-pack")
      .forEach((pack) => {
        // Shelf packs have a data-code, rare packs a data-rare.
        pack.hidden = rare
          ? pack.dataset.rare !== rare
          : pack.dataset.code !== code;
      });
    if (inTray) {
      takeButton.setAttribute(
        "aria-label",
        `Take your ${rare ? rareName(rare) : shelfFor(code)} from the tray and unwrap it`,
      );
      unwrapHint.textContent = rare ? "RARE FIND! TAP IT" : "TAP TO UNWRAP";
    }

    // Coupon area: the placeholder until something's unwrapped, then only
    // that coupon (and its category, so its h2 stays in the outline), or
    // the rare find's reveal (which has its own h2).
    const showing = phase === "revealed" ? prize : null;
    placeholder.hidden = showing !== null;
    categories.forEach((category) => {
      category.hidden = !showing || !!rare || category.dataset.code !== code;
    });
    allCoupons.forEach((el) => {
      el.hidden = el !== showing;
    });
    rareReveals.forEach((el) => {
      el.hidden = el !== showing;
    });
  };

  // ===== Actions =====
  const clearTimer = () => window.clearTimeout(timer);

  const vend = (c: string) => {
    if (phase !== "idle" && phase !== "entering") return;
    const rm = reducedMotion();
    code = c;
    const rolled = rollRare();
    const rareReveal = rareReveals.find((el) => el.dataset.rare === rolled);
    if (rareReveal) {
      rare = rolled;
      prize = rareReveal;
    } else {
      rare = "";
      coupon = nextCoupon(c);
      prize = coupon;
    }
    phase = "selected";
    render();
    blip(880);
    announce(`${c}, ${shelfFor(c)}: dispensing.`);

    timer = window.setTimeout(
      () => {
        phase = "dropping";
        render();
        blip(180, 0.2);
        timer = window.setTimeout(
          () => {
            phase = "tray";
            render();
            blip(120, 0.08);
            announce(
              rare
                ? `Rare find! A ${rareName(rare)} is in the tray.`
                : "Your snack is in the tray.",
            );
            // Keyboard users land right on the next step.
            takeButton.focus();
          },
          rm ? 0 : DROP_MS,
        );
      },
      rm ? 0 : NUDGE_MS,
    );
  };

  const take = () => {
    if (phase !== "tray" || !prize) return;
    blip(520, 0.12);
    // The old "in the tray" message is done; don't leave it lying around
    // in the status line for a screen reader to find later.
    announcer.textContent = "";
    phase = "revealed";
    render();
    // The take button just disappeared; move focus to what replaced it.
    prize
      .querySelector<HTMLElement>(".snack-coupon__title, .snack-rare__title")
      ?.focus();
  };

  // Back to an empty, idle machine. `returnFocus` is for "Back to the
  // machine": focus goes back to the slot that was picked.
  const reset = (returnFocus: boolean) => {
    clearTimer();
    announcer.textContent = "";
    const picked = code;
    phase = "idle";
    code = "";
    rare = "";
    prize = null;
    render();
    if (returnFocus) {
      slotFor(picked)
        ?.querySelector<HTMLButtonElement>(".snack-machine__pick")
        ?.focus();
    }
  };

  const pressKey = (k: string) => {
    // Once a snack is in the tray or unwrapped, only CLR does anything.
    if (phase === "tray" || phase === "revealed") {
      if (k === "CLR") {
        reset(false);
        announce("Selection cleared.");
      }
      return;
    }
    if (phase !== "idle" && phase !== "entering") return;
    blip(440);
    if (k === "CLR") {
      reset(false);
      announce("Selection cleared.");
    } else if (k === "A" || k === "B") {
      phase = "entering";
      code = k;
      render();
      announce(`Row ${k}. Now press 1, 2 or 3.`);
    } else if (code.length === 1) {
      vend(code + k);
    } else {
      announce("Press A or B first.");
    }
  };

  // ===== Wiring =====
  // One click listener per area (event delegation), matched by class.
  machine.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    const pick = target.closest<HTMLElement>(".snack-machine__pick");
    const key = target.closest<HTMLElement>(".snack-machine__key");
    if (pick) {
      const c = pick.closest<HTMLElement>(".snack-machine__slot")?.dataset.code;
      if (c) vend(c);
    } else if (key) {
      pressKey(key.dataset.key ?? "");
    } else if (target.closest(".snack-machine__take")) {
      take();
    }
  });

  prizes.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    if (target.closest(".snack-coupon__back, .snack-rare__back")) reset(true);
  });

  soundButton.addEventListener("click", () => {
    soundOn = !soundOn;
    soundButton.setAttribute("aria-pressed", String(soundOn));
    soundState.textContent = soundOn ? "· On" : "· Off";
    blip(660);
  });

  // ===== Switch the page into machine mode =====
  // Reveal the JS-only parts, then hide the plain coupon list.
  machine.hidden = false;
  how.hidden = false;
  prizes.classList.add("snack-prizes--js");
  prizes
    .querySelectorAll<HTMLElement>(".snack-prizes__keepsake")
    .forEach((keepsake) => {
      keepsake.hidden = false;
    });
  prizes
    .querySelectorAll<HTMLElement>(".snack-coupon__back")
    .forEach((button) => {
      button.hidden = false;
    });
  render();
}
