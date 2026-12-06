/* ==========================================================================
   Saigon Market — Interactive Behavior & Live Roanoke Hours (TS)
   2501 Williamson Rd NE, Roanoke, VA 24012 · (540) 562-8550
   ========================================================================== */

const SHOP_PHONE_E164 = "+15405628550";

type HoursRange = [number, number] | null;

const HOURS: Record<number, HoursRange> = {
  0: [10 * 60, 19 * 60], // Sun: 10:00 AM – 7:00 PM
  1: [10 * 60, 21 * 60], // Mon: 10:00 AM – 9:00 PM
  2: null,               // Tue: Closed
  3: [10 * 60, 21 * 60], // Wed: 10:00 AM – 9:00 PM
  4: [10 * 60, 21 * 60], // Thu: 10:00 AM – 9:00 PM
  5: [15 * 60, 22 * 60], // Fri: 3:00 PM – 10:00 PM (Fresh Restock)
  6: [10 * 60, 21 * 60], // Sat: 10:00 AM – 9:00 PM
};

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function initSite(): void {
  function formatMinutes(totalMins: number): string {
    const h24 = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function getRoanokeClock(): { day: number; mins: number } {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);

      const map: Record<string, string> = {};
      parts.forEach((p) => {
        map[p.type] = p.value;
      });
      const dayLookup: Record<string, number> = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
      };
      const day = dayLookup[map.weekday] ?? now.getDay();
      const hour = Number(map.hour) % 24;
      const minute = Number(map.minute);
      return { day, mins: hour * 60 + minute };
    } catch {
      const now = new Date();
      return { day: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
  }

  function findNextOpenLabel(currentDay: number): string {
    for (let offset = 1; offset <= 7; offset++) {
      const nextDay = (currentDay + offset) % 7;
      const range = HOURS[nextDay];
      if (range) {
        const when = offset === 1 ? "Tomorrow" : DAY_NAMES[nextDay];
        return `Opens ${when} at ${formatMinutes(range[0])}`;
      }
    }
    return "Call (540) 562-8550 for Hours";
  }

  function updateOpenStatus(): void {
    const { day, mins } = getRoanokeClock();
    const todayRange = HOURS[day];

    let isOpen = false;
    let label = "";

    if (todayRange) {
      const [openMins, closeMins] = todayRange;
      if (mins >= openMins && mins < closeMins) {
        isOpen = true;
        label = `Open Now · Closes ${formatMinutes(closeMins)}`;
      } else if (mins < openMins) {
        isOpen = false;
        label = `Closed · Opens Today at ${formatMinutes(openMins)}`;
      } else {
        isOpen = false;
        label = `Closed · ${findNextOpenLabel(day)}`;
      }
    } else {
      isOpen = false;
      label = `Closed Tuesdays · ${findNextOpenLabel(day)}`;
    }

    document.querySelectorAll(".js-open-status").forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
      const txt = pill.querySelector(".js-status-text");
      if (txt) txt.textContent = label;
    });

    document.querySelectorAll<HTMLElement>("#hours-list .hours-row").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === day);
    });
  }

  // Sticky Header
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  const navToggle = document.getElementById("nav-toggle");

  function setDrawerOpen(open: boolean): void {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  navToggle?.addEventListener("click", () => {
    setDrawerOpen(!drawer?.classList.contains("is-open"));
  });

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  // Department / Aisle Filtering
  const deptTabs = document.querySelectorAll<HTMLButtonElement>("[data-dept-filter]");
  const deptCards = document.querySelectorAll<HTMLElement>("#departments-grid .dept-card");

  deptTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.deptFilter ?? "all";
      deptTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      deptCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Gallery Filtering & Lightbox
  const galleryFilters = document.querySelectorAll<HTMLButtonElement>("[data-gallery-filter]");
  const galleryItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#gallery-grid .gallery-item")
  );

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter ?? "all";
      galleryFilters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeGalleryIndex = 0;

  function visibleGalleryItems(): HTMLButtonElement[] {
    return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
  }

  function renderLightbox(index: number): void {
    const items = visibleGalleryItems();
    if (!items.length || !lbImg || !lbCaption) return;
    activeGalleryIndex = (index + items.length) % items.length;
    const item = items[activeGalleryIndex];
    lbImg.src = item.dataset.full || "";
    lbImg.alt = item.querySelector("img")?.alt || "";
    lbCaption.textContent = item.dataset.caption || "";
  }

  function openLightbox(item: HTMLButtonElement): void {
    const items = visibleGalleryItems();
    const idx = items.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox(): void {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  // Special Item / Stock Inquiry Modal
  const modal = document.getElementById("inquiry-modal");
  const inquiryForm = document.getElementById("inquiry-form") as HTMLFormElement | null;
  const formView = document.getElementById("inquiry-form-view");
  const confirmView = document.getElementById("inquiry-confirm-view");
  const confirmSummary = document.getElementById("confirm-summary");
  const smsLaunchBtn = document.getElementById("sms-launch-btn") as HTMLAnchorElement | null;
  const resetBtn = document.getElementById("inquiry-reset-btn");
  const errEl = document.getElementById("inquiry-error");
  const deptSelect = document.getElementById("inq-dept") as HTMLSelectElement | null;

  function openInquiryModal(preselectedDept?: string): void {
    if (!modal) return;
    if (preselectedDept && deptSelect) {
      deptSelect.value = preselectedDept;
    }
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
    if (errEl) errEl.textContent = "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeInquiryModal(): void {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll<HTMLElement>(".js-open-inquiry").forEach((btn) => {
    btn.addEventListener("click", () => openInquiryModal(btn.dataset.dept));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeInquiryModal);
  });

  resetBtn?.addEventListener("click", () => {
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
  });

  inquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(inquiryForm);
    const dept = String(data.get("department") || "");
    const item = String(data.get("item") || "").trim();
    const visit = String(data.get("visit") || "");
    const name = String(data.get("name") || "").trim();

    if (!item) {
      if (errEl) errEl.textContent = "Please tell us which ingredient, herb, or item you're looking for.";
      document.getElementById("inq-item")?.focus();
      return;
    }
    if (!name) {
      if (errEl) errEl.textContent = "Please enter your name so the team knows who is asking.";
      document.getElementById("inq-name")?.focus();
      return;
    }

    if (errEl) errEl.textContent = "";

    const smsBody = `Hi Saigon Market! This is ${name}. Checking availability in ${dept}: ${item}. Planning to visit: ${visit}.`;
    if (smsLaunchBtn) {
      smsLaunchBtn.href = `sms:${SHOP_PHONE_E164}?body=${encodeURIComponent(smsBody)}`;
    }

    if (confirmSummary) {
      confirmSummary.innerHTML = "";
      const rows: [string, string][] = [
        ["Shopper", name],
        ["Department", dept],
        ["Item / Request", item],
        ["Planned Visit", visit],
      ];
      rows.forEach(([label, val]) => {
        const div = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        div.appendChild(strong);
        div.appendChild(document.createTextNode(val));
        confirmSummary.appendChild(div);
      });
    }

    if (formView && confirmView) {
      formView.hidden = true;
      confirmView.hidden = false;
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (modal?.classList.contains("is-open")) closeInquiryModal();
      else if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Copyright Year & Live Open Status
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);
}
