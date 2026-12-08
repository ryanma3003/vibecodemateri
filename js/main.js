/* ============================================================
   Vibe Coding Workshop — main.js
   Interaksi ringan: navigasi, progress, copy, checklist, reveal
   ============================================================ */

(function () {
  "use strict";

  /* ---------- tahun otomatis di footer ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- menu mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".nav-links");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- progress bar scroll ---------- */
  var bar = document.getElementById("progressBar");
  function updateProgress() {
    if (!bar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
    bar.style.width = pct + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var ro = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            ro.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- nav link aktif mengikuti section ---------- */
  var sections = document.querySelectorAll("section.materi[id]");
  var navAnchors = document.querySelectorAll(".nav-links a");
  if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
    var so = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            navAnchors.forEach(function (a) {
              a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach(function (s) { so.observe(s); });
  }

  /* ---------- tombol salin (copy to clipboard) ---------- */
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var block = btn.closest(".code-block");
      if (!block) return;
      var pre = block.querySelector("pre");
      var text = pre ? pre.innerText : "";
      var label = btn.querySelector(".cb-label");

      function success() {
        btn.classList.add("done");
        if (label) label.textContent = "Tersalin!";
        setTimeout(function () {
          btn.classList.remove("done");
          if (label) label.textContent = "Salin";
        }, 1800);
      }

      // Salin dengan jaminan umpan balik: bila API clipboard menggantung
      // (mis. iframe tanpa izin) atau tidak tersedia, pakai fallback lama.
      var settled = false;
      function viaFallback() {
        if (settled) return;
        settled = true;
        fallbackCopy(text);
        success();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          if (!settled) { settled = true; success(); }
        }).catch(viaFallback);
        setTimeout(viaFallback, 400);
      } else {
        viaFallback();
      }
    });
  });

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* abaikan */ }
    document.body.removeChild(ta);
  }

  /* ---------- checklist keamanan: tersimpan di localStorage ----------
     Sengaja memakai localStorage juga — materi ini "makan dogfood"
     dari konsep yang diajarkan di bagian praktik. Data hanya preferensi
     tampilan, tidak ada data sensitif. ---------- */
  var STORE_KEY = "vibeWorkshop.checklist.v1";

  function loadChecked() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveChecked(arr) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(arr));
    } catch (e) {
      /* penyimpanan penuh / diblokir: checklist tetap berfungsi tanpa persist */
    }
  }

  var boxes = document.querySelectorAll('.checklist input[type="checkbox"]');
  if (boxes.length) {
    var saved = loadChecked();
    boxes.forEach(function (box) {
      if (saved.indexOf(box.id) !== -1) {
        box.checked = true;
        var item = box.closest(".check-item");
        if (item) item.classList.add("done");
      }
      box.addEventListener("change", function () {
        var item = box.closest(".check-item");
        if (item) item.classList.toggle("done", box.checked);
        var now = Array.prototype.filter
          .call(boxes, function (b) { return b.checked; })
          .map(function (b) { return b.id; });
        saveChecked(now);
        updateCheckProgress();
      });
    });

    function updateCheckProgress() {
      var total = boxes.length;
      var done = Array.prototype.filter.call(boxes, function (b) { return b.checked; }).length;
      var out = document.getElementById("checkProgress");
      if (out) {
        out.textContent = "Progres checklist: " + done + " / " + total +
          (done === total ? " — siap deploy, semangat!" : " tercentang");
      }
    }
    updateCheckProgress();
  }
})();
