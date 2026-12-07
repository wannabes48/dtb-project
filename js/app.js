/* Demo Bank — static front-end demo. No backend, no real data. */
(function () {
  "use strict";

  /* =========================================================
     Site chrome: dropdowns, mobile nav, footer accordions,
     reveal, back-to-top
     ========================================================= */

  // Dropdown menus (click/touch support in addition to :hover).
  function closeAllMenus() {
    document.querySelectorAll(".has-menu.open").forEach(function (o) {
      o.classList.remove("open");
      var b = o.querySelector(".nav-link");
      var d = o.querySelector(".dropdown");
      if (b) b.setAttribute("aria-expanded", "false");
      if (d) d.classList.remove("align-right");
    });
  }

  document.querySelectorAll(".has-menu > .nav-link").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var li = btn.parentElement;
      var open = li.classList.contains("open");
      closeAllMenus();
      if (!open) {
        li.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        var dropdown = li.querySelector(".dropdown");
        if (dropdown) {
          var rect = dropdown.getBoundingClientRect();
          if (rect.right > window.innerWidth - 16) {
            dropdown.classList.add("align-right");
          }
        }
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-menu")) {
      closeAllMenus();
    }
  });

  // Mobile nav panel & touch accordions.
  var mobileNav = document.getElementById("mobile-nav");
  var menuToggle = document.querySelector(".menu-toggle");
  var menuClose = document.querySelector(".menu-close");
  var overlay;

  if (mobileNav && menuToggle) {
    overlay = document.createElement("div");
    overlay.className = "nav-overlay";
    document.body.appendChild(overlay);

    function openNav() {
      mobileNav.classList.add("open");
      mobileNav.setAttribute("aria-hidden", "false");
      overlay.classList.add("show");
      menuToggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-locked");
      if (menuClose) menuClose.focus();
    }

    function closeNav(restoreFocus) {
      if (!mobileNav.classList.contains("open")) return;
      mobileNav.classList.remove("open");
      mobileNav.setAttribute("aria-hidden", "true");
      overlay.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-locked");
      if (restoreFocus) menuToggle.focus();
    }

    menuToggle.addEventListener("click", openNav);
    if (menuClose) menuClose.addEventListener("click", function () { closeNav(true); });
    overlay.addEventListener("click", function () { closeNav(false); });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { closeNav(false); });
    });

    // Touch-friendly accordion submenus inside mobile nav.
    mobileNav.querySelectorAll(".mobile-acc-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".mobile-acc");
        if (!item) return;
        var isOpen = item.classList.contains("open");
        mobileNav.querySelectorAll(".mobile-acc.open").forEach(function (other) {
          other.classList.remove("open");
          var ob = other.querySelector(".mobile-acc-btn");
          if (ob) ob.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    // Close drawer cleanly if viewport widens past mobile breakpoint.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) closeNav(false);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllMenus();
      if (mobileNav && mobileNav.classList.contains("open")) {
        mobileNav.classList.remove("open");
        mobileNav.setAttribute("aria-hidden", "true");
        if (overlay) overlay.classList.remove("show");
        if (menuToggle) {
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.focus();
        }
        document.body.classList.remove("nav-locked");
      }
    }
  });

  // Expandable footer columns on mobile (<= 600px).
  var footerToggles = document.querySelectorAll(".footer-toggle");
  function syncFooterToggles() {
    var isMobileFooter = window.innerWidth <= 600;
    footerToggles.forEach(function (btn) {
      btn.tabIndex = isMobileFooter ? 0 : -1;
      if (!isMobileFooter) {
        var col = btn.closest(".footer-col");
        if (col) col.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }
  if (footerToggles.length) {
    syncFooterToggles();
    window.addEventListener("resize", syncFooterToggles);
    footerToggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (window.innerWidth > 600) return;
        var col = btn.closest(".footer-col");
        if (!col) return;
        var isOpen = col.classList.toggle("open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });
  }

  // Scroll reveal.
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  // Back to top.
  var toTop = document.getElementById("to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 500) toTop.classList.add("show");
      else toTop.classList.remove("show");
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* =========================================================
     Auth (hardcoded demo credentials, client-side only)
     ========================================================= */
  var DEMO_USER = "fatema@dtb.com";
  var DEMO_PASS = "Iqbal255";
  var SESSION_KEY = "demobank_demo_session";

  var loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var user = document.getElementById("username").value.trim();
      var pass = document.getElementById("password").value;
      var err = document.getElementById("login-error");
      if (user === DEMO_USER && pass === DEMO_PASS) {
        try { sessionStorage.setItem(SESSION_KEY, "1"); } catch (_) {}
        window.location.href = "dashboard.html";
      } else {
        err.hidden = false;
        err.textContent = "Incorrect username or password.";
      }
    });
  }

  /* =========================================================
     Dashboard
     ========================================================= */
  var appBody = document.querySelector(".app-body");
  if (appBody) {
    var hasSession = false;
    try { hasSession = sessionStorage.getItem(SESSION_KEY) === "1"; } catch (_) {}
    if (!hasSession) { window.location.replace("login.html"); return; }

    var logout = document.getElementById("logout");
    if (logout) logout.addEventListener("click", function () {
      try { sessionStorage.removeItem(SESSION_KEY); } catch (_) {}
    });

    var toast = document.getElementById("toast");
    var toastTimer;
    function showToast(msg, kind) {
      if (!toast) return;
      toast.textContent = msg;
      toast.className = "toast " + (kind || "");
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.hidden = true; }, 3400);
    }

    var alertModal = document.getElementById("alert-modal");
    var alertModalTitle = document.getElementById("alert-modal-title");
    var alertModalMsg = document.getElementById("alert-modal-msg");
    var alertModalMeta = document.getElementById("alert-modal-meta");
    var alertModalOk = document.getElementById("alert-modal-ok");
    var alertModalClose = document.getElementById("alert-modal-close");
    var lastFocusedEl = null;

    function closeAlertModal() {
      if (!alertModal || alertModal.hidden) return;
      alertModal.hidden = true;
      document.body.classList.remove("nav-locked");
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
      lastFocusedEl = null;
    }

    function showAlertModal(title, msg, metaText) {
      if (!alertModal) {
        showToast(msg, "error");
        return;
      }
      lastFocusedEl = document.activeElement;
      if (alertModalTitle) alertModalTitle.textContent = title;
      if (alertModalMsg) alertModalMsg.textContent = msg;
      if (alertModalMeta) {
        if (metaText) {
          alertModalMeta.textContent = metaText;
          alertModalMeta.hidden = false;
        } else {
          alertModalMeta.textContent = "";
          alertModalMeta.hidden = true;
        }
      }
      alertModal.hidden = false;
      document.body.classList.add("nav-locked");
      if (alertModalOk) alertModalOk.focus();
    }

    if (alertModal) {
      if (alertModalOk) alertModalOk.addEventListener("click", closeAlertModal);
      if (alertModalClose) alertModalClose.addEventListener("click", closeAlertModal);
      alertModal.addEventListener("click", function (e) {
        if (e.target === alertModal) closeAlertModal();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !alertModal.hidden) {
          closeAlertModal();
        }
      });
    }

    var tabs = document.querySelectorAll(".tab");
    var submitBtn = document.getElementById("transfer-submit");
    var mode = "send";
    function setMode(next) {
      mode = next;
      tabs.forEach(function (t) {
        var active = t.getAttribute("data-tab") === next;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (submitBtn) submitBtn.textContent = next === "send" ? "Review & send" : "Send request";
    }
    tabs.forEach(function (t) { t.addEventListener("click", function () { setMode(t.getAttribute("data-tab")); }); });
    document.querySelectorAll("[data-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setMode(btn.getAttribute("data-action"));
        var form = document.getElementById("transfer-form");
        if (form) form.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    var transferForm = document.getElementById("transfer-form");
    if (transferForm) {
      transferForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var data = new FormData(transferForm);
        var recipient = (data.get("recipient") || "recipient").toString().trim();
        var amount = parseFloat(data.get("amount")) || 0;

        var amountStr = "$" + amount.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        });

        var metaSummary = "Recipient: " + recipient + " · Amount: " + amountStr;

        if (mode === "send") {
          showAlertModal(
            "Transfer Declined",
            "Transfer declined! Your transaction could not be processed due to a pending tax verification issue. Please contact support.",
            metaSummary
          );
        } else {
          showAlertModal(
            "Withdrawal Failed",
            "Withdrawal failed! Your withdrawal request could not be completed due to a tax verification error. Please contact support.",
            metaSummary
          );
        }

        transferForm.reset();
      });
    }

    function prependTxn(dir, title, sub, amt) {
      var list = document.getElementById("txn-list");
      if (!list) return;
      var li = document.createElement("li");
      li.className = "txn";
      var cls = dir === "in" ? "pos" : "neg";
      var sym = dir === "in" ? "i-arrow-down" : "i-arrow-up";
      li.innerHTML =
        '<span class="txn-ico ' + dir + '"><svg class="icon"><use href="#' + sym + '"/></svg></span>' +
        '<div class="txn-body"><strong>' + esc(title) + '</strong><small>' + esc(sub) + ' · just now (demo)</small></div>' +
        '<span class="txn-amt ' + cls + '">' + esc(amt) + '</span>';
      list.insertBefore(li, list.firstChild);
    }
    function esc(s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }
  }
})();
