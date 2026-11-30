(() => {
  "use strict";

  const PALETTE_KEY = "darlyn_portfolio_palette_v1";

  /* --------------------------------------------------------------------------
     Data for System Cards, Code Notebook & Research Documentation Blueprint
     -------------------------------------------------------------------------- */
  const SYSTEMS = {
    sumakwelan: {
      kicker: "CULTURAL & TOURISM WEB SYSTEM · HAMTIC, ANTIQUE",
      title: "Sumakwelan",
      image: "assets/sumakwelan.jpg",
      type: "Cultural Heritage & Festival Web Portal",
      summary:
        "A dedicated cultural website celebrating The Sumakwelan Festival (January 16–20) in Hamtic, Antique — honoring Datu Sumakwel and the Ten Bornean Datus who landed on Malandog Beach. Built as a local web system showcasing history, local tourism, gallery highlights, and a live countdown to the festival.",
      bullets: [
        "Designed an expressive editorial hero layout pairing gold & navy heritage accents with high-readability festival typography.",
        "Built a live countdown card tracking Days, Hours, Minutes, and Seconds until the annual January 16–20 celebration.",
        "Structured clear multi-page navigation covering Home, About, Tourism, Gallery, and Contact sections.",
        "Currently preserved as a local system preview card ahead of future web deployment."
      ],
      tags: ["Web Designing", "PHP", "HTML & CSS", "JavaScript", "Cultural Portal"]
    },
    airis: {
      kicker: "AI-POWERED INSTITUTIONAL RESEARCH REPOSITORY",
      title: "AIRIS",
      image: "assets/airis.jpg",
      type: "Academic Research Archive & Portal",
      summary:
        "AIRIS (AI-Powered Institutional Research Repository) is a structured institutional platform crafted to store, organize, and simplify access to academic research papers. Features a clean glassmorphic authentication interface for students/researchers alongside a dedicated Admin Portal for managing institutional records.",
      bullets: [
        "Designed a calm, modern dark-glass login card over an atmospheric academic library backdrop with custom brand emblem.",
        "Separated standard Researcher Sign-in from a dedicated Admin Portal pathway for repository curation and moderation.",
        "Combines basic Python/PHP logic with structured research documentation workflows for cataloging theses and papers.",
        "Showcased as an interactive local system preview card while preparing for deployment."
      ],
      tags: ["Python", "PHP", "UI Designing", "Research Documentation", "Admin Portal"]
    }
  };

  const CODE_SAMPLES = {
    java: {
      file: "ResearchRecord.java",
      code: `public class ResearchRecord {
    private String title;
    private String author;
    private int year;

    public ResearchRecord(String title, String author, int year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }

    public void printSummary() {
        System.out.println("[AIRIS Archive] " + title);
        System.out.println("Author: " + author + " (" + year + ")");
    }

    public static void main(String[] args) {
        ResearchRecord doc = new ResearchRecord(
            "AIRIS: Institutional Research Repository",
            "Darlyn M. Estrellado", 2026
        );
        doc.printSummary();
    }
}`,
      output: `> javac ResearchRecord.java && java ResearchRecord\n[AIRIS Archive] AIRIS: Institutional Research Repository\nAuthor: Darlyn M. Estrellado (2026)\nStatus: Indexed & Ready for Review ✓`
    },
    python: {
      file: "airis_search.py",
      code: `papers = [
    {"title": "AIRIS Research Repository", "tag": "AI & Archive"},
    {"title": "Sumakwelan Heritage Portal", "tag": "Cultural Tourism"},
    {"title": "UI Accessibility in Campus Portals", "tag": "Designing"},
]

def search_repository(keyword):
    matches = [p for p in papers if keyword.lower() in p["title"].lower()
               or keyword.lower() in p["tag"].lower()]
    return matches

results = search_repository("research")
for item in results:
    print(f"Found: {item['title']}  [{item['tag']}]")`,
      output: `> python airis_search.py\nFound: AIRIS Research Repository  [AI & Archive]\n1 matching study returned in 0.002s ✓`
    },
    php: {
      file: "sumakwelan_event.php",
      code: `<?php
$festival = [
    "name"     => "The Sumakwelan Festival",
    "location" => "Hamtic Town Plaza & Malandog Beach, Antique",
    "dates"    => "January 16 - 20, 2027",
    "status"   => "Local Preview System"
];

echo "=== " . $festival["name"] . " ===\\n";
echo "Venue: " . $festival["location"] . "\\n";
echo "Schedule: " . $festival["dates"] . "\\n";
echo "Build: " . $festival["status"] . "\\n";
?>`,
      output: `> php sumakwelan_event.php\n=== The Sumakwelan Festival ===\nVenue: Hamtic Town Plaza & Malandog Beach, Antique\nSchedule: January 16 - 20, 2027\nBuild: Local Preview System ✓`
    }
  };

  const DOC_CHAPTERS = [
    {
      num: "CHAPTER 01",
      title: "Introduction & Problem Statement",
      desc: "Clarifying the real-world need behind a system — why Sumakwelan preserves local Antique heritage online, or why AIRIS simplifies campus research retrieval.",
      items: [
        "Background of the Study & Institutional Context",
        "Clear Statement of the Problem & Specific Objectives",
        "Scope, Delimitation, and Significance of the Study",
        "Definition of Technical & Domain Terms"
      ]
    },
    {
      num: "CHAPTER 02",
      title: "Review of Related Literature (RRL)",
      desc: "Synthesizing credible journals, existing web portals, and academic frameworks with clean citations and structured comparisons.",
      items: [
        "Local & Foreign Literature Synthesis",
        "Comparison Matrix of Existing Systems",
        "Proper APA Citation & Reference Hygiene",
        "Gap Analysis Connecting Theory to System Design"
      ]
    },
    {
      num: "CHAPTER 03",
      title: "Methodology & System Design",
      desc: "Translating user needs into readable diagrams, clean UI wireframes, and organized software architecture.",
      items: [
        "Software Development Life Cycle (SDLC) Workflow",
        "Use-Case, Flowchart & Entity-Relationship Diagrams",
        "UI Wireframes & Palette Specification (#0D0D0D / #F7A6C1)",
        "Hardware & Software Requirements Matrix"
      ]
    },
    {
      num: "CHAPTER 04",
      title: "Testing, User Manual & Final Polish",
      desc: "Verifying every screen and delivering clear step-by-step documentation that both panelists and end users can follow effortlessly.",
      items: [
        "Functional Testing & Usability Checklist",
        "Annotated Screenshots & Interface Walkthroughs",
        "Conclusions & Actionable Future Recommendations",
        "Clean Manuscript Formatting & Appendices"
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     Toast & Clipboard Utilities
     -------------------------------------------------------------------------- */
  function showToast(msg) {
    const stack = document.getElementById("toastStack");
    if (!stack) return;
    const toast = document.createElement("div");
    toast.className = "toast mono";
    toast.textContent = msg;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 0.25s, transform 0.25s";
      setTimeout(() => toast.remove(), 260);
    }, 2500);
  }

  async function copyHex(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(`Copied ${text}`);
    } catch (_) {
      showToast(`Value: ${text}`);
    }
  }

  /* --------------------------------------------------------------------------
     Dual-Palette Switcher (#0D0D0D+#F7A6C1 <-> #2B0D1E+#8A8FA3)
     -------------------------------------------------------------------------- */
  function applyPalette(palette, announce = false) {
    const valid = palette === "velvet-plum" ? "velvet-plum" : "noir-blush";
    document.documentElement.setAttribute("data-palette", valid);
    const label = document.getElementById("paletteLabel");
    if (label) {
      label.textContent = valid === "noir-blush" ? "Noir Blush" : "Velvet Plum";
    }
    try {
      localStorage.setItem(PALETTE_KEY, valid);
    } catch (_) {}
    if (announce) {
      showToast(
        valid === "noir-blush"
          ? "Palette 1: Noir Blush (#0D0D0D + #F7A6C1)"
          : "Palette 2: Velvet Plum (#2B0D1E + #8A8FA3)"
      );
    }
  }

  function initPalette() {
    let saved = "noir-blush";
    try {
      saved = localStorage.getItem(PALETTE_KEY) || "noir-blush";
    } catch (_) {}
    applyPalette(saved, false);

    document.getElementById("paletteToggle")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-palette");
      applyPalette(current === "noir-blush" ? "velvet-plum" : "noir-blush", true);
    });

    document.querySelectorAll("[data-set-palette]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyPalette(btn.getAttribute("data-set-palette"), true);
      });
    });

    document.querySelectorAll(".color-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        const hex = tile.getAttribute("data-hex");
        if (hex) copyHex(hex);
      });
    });
  }

  /* --------------------------------------------------------------------------
     Interactive Starlight & Blush Constellation Canvas in Hero
     -------------------------------------------------------------------------- */
  function initHeroCanvas() {
    const canvas = document.getElementById("starlightCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const heroEl = document.getElementById("top");

    let w = 0;
    let h = 0;
    const particles = [];
    const bursts = [];
    const pointer = { x: -9999, y: -9999, active: false };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;
      const count = Math.min(64, Math.max(28, Math.floor((w * h) / 18500)));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.1 + Math.random() * 2,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.36,
          pink: Math.random() > 0.4,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    heroEl?.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });
    heroEl?.addEventListener("pointerleave", () => {
      pointer.active = false;
    });
    heroEl?.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      const rect = canvas.getBoundingClientRect();
      bursts.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 6,
        alpha: 0.65
      });
    });

    resize();
    window.addEventListener("resize", resize);

    let tick = 0;
    function draw() {
      tick += 0.025;
      ctx.clearRect(0, 0, w, h);

      // Click blush ripple rings
      for (let b = bursts.length - 1; b >= 0; b--) {
        const ring = bursts[b];
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(247, 166, 193, ${ring.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ring.r += 3.8;
        ring.alpha *= 0.94;
        if (ring.alpha < 0.02) bursts.splice(b, 1);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduced) {
          p.x = (p.x + p.vx + w) % w;
          p.y = (p.y + p.vy + h) % h;

          // Subtle magnetic drift toward pointer
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 160 && dist > 10) {
              p.x += (dx / dist) * 0.25;
              p.y += (dy / dist) * 0.25;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = `rgba(247, 166, 193, ${(1 - dist / 160) * 0.34})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }

        const twinkle = 0.55 + Math.sin(tick + p.phase) * 0.35;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.pink
          ? `rgba(247, 166, 193, ${(0.52 * twinkle).toFixed(2)})`
          : `rgba(138, 143, 163, ${(0.45 * twinkle).toFixed(2)})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(247, 166, 193, ${(1 - d / 130) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      if (!reduced) requestAnimationFrame(draw);
    }

    draw();
  }

  /* --------------------------------------------------------------------------
     System Project Lightbox Modal (Sumakwelan & AIRIS)
     -------------------------------------------------------------------------- */
  function initSystemModals() {
    const modal = document.getElementById("systemModal");
    const closeBtn = document.getElementById("closeSystemModal");

    function openSystem(key) {
      const sys = SYSTEMS[key];
      if (!sys || !modal) return;
      document.getElementById("modalSystemKicker").textContent = sys.kicker;
      document.getElementById("modalSystemTitle").textContent = sys.title;
      document.getElementById("modalSystemSummary").textContent = sys.summary;
      document.getElementById("modalSystemType").textContent = sys.type;

      const img = document.getElementById("modalSystemImg");
      img.src = sys.image;
      img.alt = `${sys.title} interface preview`;

      document.getElementById("modalSystemBullets").innerHTML = sys.bullets
        .map((b) => `<li>${b}</li>`)
        .join("");

      document.getElementById("modalSystemTags").innerHTML = sys.tags
        .map((t) => `<span class="tag">${t}</span>`)
        .join("");

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    }

    function closeSystem() {
      if (!modal) return;
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".system-card").forEach((card) => {
      const key = card.getAttribute("data-system");
      card.addEventListener("click", () => openSystem(key));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openSystem(key);
        }
      });
    });

    closeBtn?.addEventListener("click", closeSystem);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeSystem();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) closeSystem();
    });
  }

  /* --------------------------------------------------------------------------
     Interactive Craft Studio (Tabs, Code Notebook, Research Docs)
     -------------------------------------------------------------------------- */
  function initCraftStudio() {
    // Tabs
    const tabs = document.querySelectorAll(".studio-tab");
    const panels = document.querySelectorAll(".studio-panel");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-tab");
        tabs.forEach((t) => {
          const on = t === tab;
          t.classList.toggle("active", on);
          t.setAttribute("aria-selected", String(on));
        });
        panels.forEach((p) => {
          const on = p.id === `panel-${target}`;
          p.hidden = !on;
          p.classList.toggle("active", on);
        });
      });
    });

    // Code Notebook (Java / Python / PHP)
    let activeLang = "java";
    const codeDisplay = document.getElementById("codeDisplay");
    const codeOutput = document.getElementById("codeOutput");
    const fileLabel = document.getElementById("codeFileLabel");

    function renderLang(lang) {
      activeLang = lang;
      const sample = CODE_SAMPLES[lang];
      if (!sample) return;
      codeDisplay.textContent = sample.code;
      fileLabel.textContent = sample.file;
      codeOutput.textContent = 'Click "▶ Run Preview" to see sample output...';
      document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
      });
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderLang(btn.getAttribute("data-lang")));
    });

    let typeTimer = null;
    document.getElementById("runSnippetBtn")?.addEventListener("click", () => {
      const sample = CODE_SAMPLES[activeLang];
      if (!sample || !codeOutput) return;
      clearInterval(typeTimer);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        codeOutput.textContent = sample.output;
      } else {
        codeOutput.textContent = "";
        let idx = 0;
        typeTimer = setInterval(() => {
          idx += 3;
          codeOutput.textContent = sample.output.slice(0, idx);
          if (idx >= sample.output.length) {
            codeOutput.textContent = sample.output;
            clearInterval(typeTimer);
          }
        }, 14);
      }
      showToast(`Ran ${sample.file} preview`);
    });

    document.getElementById("copySnippetBtn")?.addEventListener("click", () => {
      const sample = CODE_SAMPLES[activeLang];
      if (sample) copyHex(sample.code);
    });

    renderLang("java");

    // Research Documentation Chapters
    const chaptersWrap = document.getElementById("docsChapters");
    const detailCard = document.getElementById("docsDetailCard");

    function renderDocChapter(idx) {
      const ch = DOC_CHAPTERS[idx];
      if (!ch || !chaptersWrap || !detailCard) return;

      chaptersWrap.innerHTML = DOC_CHAPTERS.map(
        (item, i) => `
        <button type="button" class="doc-chapter-btn ${i === idx ? "active" : ""}" role="tab" aria-selected="${i === idx}" data-doc-idx="${i}">
          <span class="mono">${item.num}</span>
          <strong>${item.title}</strong>
        </button>`
      ).join("");

      detailCard.innerHTML = `
        <span class="mono section-eyebrow">${ch.num} · DOCUMENTATION STANDARD</span>
        <h3>${ch.title}</h3>
        <p>${ch.desc}</p>
        <ul class="docs-checklist">
          ${ch.items.map((it) => `<li>${it}</li>`).join("")}
        </ul>
      `;

      detailCard.classList.remove("doc-swap");
      void detailCard.offsetWidth;
      detailCard.classList.add("doc-swap");

      chaptersWrap.querySelectorAll(".doc-chapter-btn").forEach((btn) => {
        btn.addEventListener("click", () => renderDocChapter(Number(btn.getAttribute("data-doc-idx"))));
      });
    }

    renderDocChapter(0);
  }

  /* --------------------------------------------------------------------------
     Navigation, Scroll Progress & Contact Form
     -------------------------------------------------------------------------- */
  function initNavigationAndForm() {
    const scrollLine = document.getElementById("scrollLine");
    const links = Array.from(document.querySelectorAll(".nav-link"));
    const sections = links.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);

    function onScroll() {
      const top = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollLine) {
        scrollLine.style.width = `${total > 0 ? Math.min(100, (top / total) * 100) : 0}%`;
      }
      let current = "";
      sections.forEach((sec) => {
        if (top >= sec.offsetTop - 160) current = sec.id;
      });
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${current}`));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    const mobileBtn = document.getElementById("mobileToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    mobileBtn?.addEventListener("click", () => {
      const open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileDrawer.hidden = true;
        mobileBtn?.setAttribute("aria-expanded", "false");
      });
    });

    // Contact form
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("visitorName").value.trim();
      const email = document.getElementById("visitorEmail").value.trim();
      const msg = document.getElementById("visitorMsg").value.trim();
      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !msg) {
        status.textContent = "Please complete your name, a valid email, and message.";
        return;
      }
      status.textContent = `Thank you, ${name}! Your note for Darlyn M. Estrellado has been recorded.`;
      showToast("Message sent to Darlyn!");
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     Scroll-Triggered Staggered Reveals & Stat Counters
     -------------------------------------------------------------------------- */
  function initScrollReveals() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("has-motion");

    const groups = [
      ".section-header",
      ".about-grid > div",
      ".stat-box",
      ".system-card",
      ".research-card",
      ".skill-card",
      ".code-studio",
      ".color-tile",
      ".palette-switcher-bar",
      ".edu-card",
      ".doc-sheet",
      ".social-card",
      ".contact-card"
    ];

    const targets = [];
    groups.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        el.classList.add("reveal");
        el.style.setProperty("--reveal-delay", `${Math.min(idx * 90, 360)}ms`);
        targets.push(el);
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));

    // Animated stat count-up
    const statEls = document.querySelectorAll(".stat-box strong");
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          statObserver.unobserve(el);
          const raw = el.textContent.trim();
          const suffix = raw.replace(/[0-9]/g, "");
          const endVal = parseInt(raw, 10);
          if (isNaN(endVal)) return;

          const duration = 900;
          const start = performance.now();
          function frame(now) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = `${Math.max(1, Math.round(eased * endVal))}${suffix}`;
            if (progress < 1) requestAnimationFrame(frame);
            else el.textContent = raw;
          }
          requestAnimationFrame(frame);
        });
      },
      { threshold: 0.5 }
    );
    statEls.forEach((el) => statObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     Interactive Card Spotlight Sheen, 3D Tilt & Magnetic CTA
     -------------------------------------------------------------------------- */
  function initInteractiveMotion() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // Cursor spotlight glow across cards
    document.querySelectorAll(".system-card, .research-card, .skill-card, .edu-card, .social-card, .stat-box").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });

    // Subtle 3D perspective tilt on portrait frame & system cards
    const tiltTargets = [
      { sel: ".portrait-frame", max: 7 },
      { sel: ".system-card", max: 4.5 }
    ];
    tiltTargets.forEach(({ sel, max }) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.addEventListener("pointermove", (e) => {
          const rect = el.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          const rx = (-py * max * 2).toFixed(2);
          const ry = (px * max * 2).toFixed(2);
          el.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        });
        el.addEventListener("pointerleave", () => {
          el.style.transform = "";
        });
      });
    });

    // Subtle magnetic hover pull on primary buttons
    document.querySelectorAll(".btn-primary").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${(y - 2).toFixed(1)}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* --------------------------------------------------------------------------
     Resume & Application Letter Tabs
     -------------------------------------------------------------------------- */
  function initDocumentTabs() {
    const tabs = document.querySelectorAll(".doc-tab");
    const panels = document.querySelectorAll(".doc-panel");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-doc-tab");
        tabs.forEach((t) => {
          const on = t === tab;
          t.classList.toggle("active", on);
          t.setAttribute("aria-selected", String(on));
        });
        panels.forEach((p) => {
          const on = p.id === `doc-panel-${target}`;
          p.hidden = !on;
          p.classList.toggle("active", on);
          if (on) p.querySelector(".doc-sheet")?.classList.add("is-visible");
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Built-in PDF Viewer Modal & Research Cover-Page-Only Previews
     -------------------------------------------------------------------------- */
  const RESEARCH_COVER_SHEETS = {
    im: {
      title: "A Web-Based Appointment Scheduling and Patient Record Management System for San Angel Health Units in San Jose, Antique",
      subtitle: "A Software Requirements Document<br />Presented to the Faculty of the Information Technology Department<br />St. Anthony's College<br /><br />In Partial Fulfillment of the Requirements for the Course<br />Information Management (IM)",
      author: "Estrellado, Darlyn M.",
      date: "April 2026"
    },
    sia102: {
      title: "A Web-Based AICS Beneficiary Profiling and Guarantee Letter Management System for the Province of Antique",
      subtitle: "A Software Requirements Document<br />Presented to the Faculty of the Information Technology Department<br />St. Anthony's College<br /><br />In Partial Fulfillment of the Requirements for the Course<br />Systems Integration and Architecture (SIA 102)",
      author: "Estrellado, Darlyn M.",
      date: "April 2026"
    }
  };

  function initPdfModal() {
    const modal = document.getElementById("pdfModal");
    const closeBtn = document.getElementById("closePdfModal");
    const titleEl = document.getElementById("pdfModalTitle");
    const statusEl = document.getElementById("pdfStatus");
    const pagesEl = document.getElementById("pdfPages");
    const zoomInBtn = document.getElementById("pdfZoomIn");
    const zoomOutBtn = document.getElementById("pdfZoomOut");
    const zoomLabel = document.getElementById("pdfZoomLabel");
    const downloadLink = document.getElementById("pdfDownloadLink");
    const coverOnlyBadge = document.getElementById("pdfCoverOnlyBadge");

    if (!modal || !pagesEl || !statusEl) return;

    let currentImgUrl = null;
    let currentImgAlt = "";
    let currentSheetKey = null;
    let currentZoom = 100;

    function renderView() {
      if (zoomLabel) zoomLabel.textContent = `${currentZoom}%`;
      const scaleFactor = currentZoom / 100;

      if (currentSheetKey) {
        const sheet = RESEARCH_COVER_SHEETS[currentSheetKey];
        if (!sheet) return;
        pagesEl.innerHTML = `
          <div class="paper-cover-sheet-lg" style="transform: scale(${scaleFactor.toFixed(2)})">
            <div class="paper-cover-top">
              <strong>St. Anthony's College</strong>
              <span>Information Technology Department</span>
              <span>San Jose, Antique</span>
            </div>
            <div class="paper-cover-title">${sheet.title}</div>
            <div class="paper-cover-sub">${sheet.subtitle}</div>
            <div class="paper-cover-bottom">
              <span>By<br /><strong>${sheet.author}</strong></span>
              <span>${sheet.date}</span>
            </div>
          </div>`;
        statusEl.hidden = true;
        return;
      }

      if (currentImgUrl) {
        const targetWidth = Math.round(740 * scaleFactor);
        const maxRule = currentZoom > 100 ? "none" : "100%";
        pagesEl.innerHTML = `<img class="pdf-page-img" src="${currentImgUrl}" alt="${currentImgAlt}" style="width: ${targetWidth}px; max-width: ${maxRule};" />`;
        statusEl.hidden = true;
      }
    }

    function openImageDocument(imgUrl, title, pdfUrl, filename, { coverOnly = false } = {}) {
      if (titleEl) titleEl.textContent = title || "PDF DOCUMENT VIEWER";
      if (downloadLink) {
        downloadLink.hidden = coverOnly || !pdfUrl;
        if (pdfUrl) {
          downloadLink.href = pdfUrl;
          downloadLink.setAttribute("download", filename || "document.pdf");
        }
      }
      if (coverOnlyBadge) coverOnlyBadge.hidden = !coverOnly;

      currentImgUrl = imgUrl;
      currentImgAlt = title || "Document page preview";
      currentSheetKey = null;
      currentZoom = 100;

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
      renderView();
    }

    function openCoverSheet(key, title) {
      if (!RESEARCH_COVER_SHEETS[key]) return;
      if (titleEl) titleEl.textContent = title || "COVER PAGE PREVIEW";
      if (downloadLink) downloadLink.hidden = true;
      if (coverOnlyBadge) coverOnlyBadge.hidden = false;

      currentImgUrl = null;
      currentSheetKey = key;
      currentZoom = 100;

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
      renderView();
    }

    function closePdf() {
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    // Resume & Application Letter PDF preview buttons (local high-res PNG + real PDF download)
    document.querySelectorAll("[data-open-doc-img]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openImageDocument(
          btn.getAttribute("data-open-doc-img"),
          btn.getAttribute("data-pdf-title"),
          btn.getAttribute("data-doc-pdf"),
          btn.getAttribute("data-pdf-filename"),
          { coverOnly: false }
        );
      });
    });

    // Research Documentation cards — STRICTLY Cover Page Only!
    document.querySelectorAll(".research-card").forEach((card) => {
      const openCard = () => {
        const imgUrl = card.getAttribute("data-research-img");
        const sheetKey = card.getAttribute("data-research-sheet");
        const title = card.getAttribute("data-research-title");
        if (imgUrl) {
          openImageDocument(imgUrl, title, "", "", { coverOnly: true });
        } else if (sheetKey) {
          openCoverSheet(sheetKey, title);
        }
      };
      card.addEventListener("click", openCard);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCard();
        }
      });
    });

    zoomInBtn?.addEventListener("click", () => {
      if (!currentImgUrl && !currentSheetKey) return;
      currentZoom = Math.min(180, currentZoom + 15);
      renderView();
    });

    zoomOutBtn?.addEventListener("click", () => {
      if (!currentImgUrl && !currentSheetKey) return;
      currentZoom = Math.max(60, currentZoom - 15);
      renderView();
    });

    closeBtn?.addEventListener("click", closePdf);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closePdf();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closePdf();
    });
  }

  /* --------------------------------------------------------------------------
     Init
     -------------------------------------------------------------------------- */
  function init() {
    initPalette();
    initHeroCanvas();
    initSystemModals();
    initCraftStudio();
    initDocumentTabs();
    initPdfModal();
    initNavigationAndForm();
    initScrollReveals();
    initInteractiveMotion();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
