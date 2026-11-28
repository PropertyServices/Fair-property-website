/* ==========================================================================
   Fair Property Services Ltd
   Pest Control Dropdown, Price Display & Contact Form
   ========================================================================== */

(function () {
  "use strict";

  var CONFIG = {
    contactEmail: "fairpropertyservices@gmail.com",
    formEndpoint: ""
  };

  var PEST_SERVICES = {
    "bedbug-inspection": {
      title: "Bedbug Inspection only",
      price: "£65.00",
      visits: "Single visit",
      treatment: "Inspection only",
      proofing: "Proofing: NA",
      note: "Single visit inspection for bedbugs.",
      formValue: "Pest control — Bedbug Inspection only (£65.00)"
    },
    "bedbug-single": {
      title: "Bedbug, Single Room",
      price: "£200.00",
      visits: "Up to 2 visits",
      treatment: "Chemical",
      proofing: "Proofing: NA",
      note: "Bedbug treatment for a single room (up to 2 visits, Chemical).",
      formValue: "Pest control — Bedbug, Single Room (£200.00)"
    },
    "bedbug-two": {
      title: "Bedbug, Two Bedrooms",
      price: "£300.00",
      visits: "Up to 2 visits",
      treatment: "Chemical",
      proofing: "Proofing: NA",
      note: "Bedbug treatment for two bedrooms (up to 2 visits, Chemical).",
      formValue: "Pest control — Bedbug, Two Bedrooms (£300.00)"
    },
    "bedbug-full": {
      title: "Bedbug, Full Property",
      price: "£380.00",
      visits: "Up to 2 visits",
      treatment: "Chemical",
      proofing: "Proofing: NA",
      note: "Bedbug treatment for a full property (up to 2 visits, Chemical).",
      formValue: "Pest control — Bedbug, Full Property (£380.00)"
    },
    "rat": {
      title: "Rat",
      price: "£190.00",
      visits: "Up to 2 visits",
      treatment: "Chemical",
      proofing: "Proofing: Assessment required",
      note: "Extra charges apply and will be subject to mutual agreement. The final cost will be determined following an assessment of the scope of the work required and the warranty period requested.",
      formValue: "Pest control — Rat (£190.00)"
    },
    "mouse": {
      title: "Mouse",
      price: "£180.00",
      visits: "Up to 2 visits",
      treatment: "Chemical",
      proofing: "Proofing: Assessment required",
      note: "Extra charges apply and will be subject to mutual agreement. The final cost will be determined following an assessment of the scope of the work required and the warranty period requested.",
      formValue: "Pest control — Mouse (£180.00)"
    },
    "wasp": {
      title: "Wasp",
      price: "£100.00",
      visits: "Single visit",
      treatment: "Chemical",
      proofing: "",
      note: "Single visit wasp treatment (Chemical).",
      formValue: "Pest control — Wasp (£100.00)"
    },
    "wasp-plus": {
      title: "Wasp treatment plus(Nest removal accessible ground floor or easy access)",
      price: "£140",
      visits: "Single Visit",
      treatment: "Nest removal (accessible ground floor or easy access)",
      proofing: "",
      note: "Single Visit wasp treatment plus including nest removal where ground floor or easy access applies.",
      formValue: "Pest control — Wasp treatment plus(Nest removal accessible ground floor or easy access) (£140)"
    },
    "cockroaches": {
      title: "Cockroaches",
      price: "£160.00",
      visits: "Up to 2 visits",
      treatment: "Chemical",
      proofing: "",
      note: "Cockroach treatment (up to 2 visits, Chemical).",
      formValue: "Pest control — Cockroaches (£160.00)"
    },
    "moth-single": {
      title: "Moth Single Room",
      price: "£110.00",
      visits: "Up to 2 visit",
      treatment: "Hybride",
      proofing: "",
      note: "Moth treatment for a single room (up to 2 visit, Hybride).",
      formValue: "Pest control — Moth Single Room (£110.00)"
    },
    "moth-full": {
      title: "Moth full property",
      price: "£210.00",
      visits: "Up to 2 visits",
      treatment: "Hybride",
      proofing: "",
      note: "Moth treatment for a full property (up to 2 visits, Hybride).",
      formValue: "Pest control — Moth full property (£210.00)"
    },
    "bird-dropping": {
      title: "Bird dropping removal",
      price: "£120.00",
      visits: "Single visit",
      treatment: "NA",
      proofing: "",
      note: "Single visit bird dropping removal.",
      formValue: "Pest control — Bird dropping removal (£120.00)"
    }
  };

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /* Footer year */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Header scroll border */
  var header = $(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-stuck", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile navigation */
  var toggle = $(".nav-toggle");
  var nav = $("#site-nav");

  function setNav(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });
  }

  /* Pest Dropdown & Price Display */
  var dropdownBtn = $("#pest-dropdown-toggle");
  var dropdownMenu = $("#pest-dropdown-menu");
  var optionButtons = $$(".pest-option");
  var selectedNameEl = $("#pest-selected-name");
  var selectedPriceEl = $("#pest-selected-price");
  var selectedMetaEl = $("#pest-selected-meta");
  var selectedNoteEl = $("#pest-selected-note");
  var bookBtn = $("#pest-book-btn");
  var estSelect = $("#est-pest");
  var estPriceEl = $("#est-price");
  var estNoteEl = $("#est-note");
  var estCta = $("#est-cta");

  var activePestKey = "";

  function setDropdownOpen(isOpen) {
    if (!dropdownBtn || !dropdownMenu) return;
    dropdownMenu.hidden = !isOpen;
    dropdownBtn.setAttribute("aria-expanded", String(isOpen));
  }

  function applyPestSelection(key, closeMenu) {
    var item = PEST_SERVICES[key];
    if (!item) return;

    activePestKey = key;

    if (dropdownBtn) {
      dropdownBtn.textContent = item.title + " ▾";
    }

    optionButtons.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-pest-key") === key);
    });

    if (selectedNameEl) selectedNameEl.textContent = item.title;
    if (selectedPriceEl) selectedPriceEl.textContent = item.price;
    if (selectedMetaEl) {
      var parts = [item.visits];
      if (item.treatment) parts.push(item.treatment);
      if (item.proofing) parts.push(item.proofing);
      selectedMetaEl.textContent = parts.join(" · ");
    }
    if (selectedNoteEl) selectedNoteEl.textContent = item.note;

    if (estSelect && estSelect.value !== key) estSelect.value = key;
    if (estPriceEl) estPriceEl.textContent = item.price;
    if (estNoteEl) estNoteEl.textContent = item.visits + (item.treatment ? " · " + item.treatment : "") + " — " + item.note;

    if (closeMenu) {
      setDropdownOpen(false);
    }
  }

  function prefillContactForm(key) {
    var item = PEST_SERVICES[key];
    if (!item) return;

    var contactService = $("#c-service");
    var message = $("#c-message");

    if (contactService) {
      contactService.value = item.formValue;
    }

    if (message) {
      var summaryLine = "Selected pest service: " + item.title + " (" + item.price + ", " + item.visits + ").";
      if (!message.value.trim()) {
        message.value = summaryLine + "\n\n";
      } else if (message.value.indexOf("Selected pest service:") === 0) {
        message.value = message.value.replace(/^Selected pest service:[^\n]*(\n\n)?/, summaryLine + "\n\n");
      } else {
        message.value = summaryLine + "\n\n" + message.value;
      }
    }
  }

  if (dropdownBtn && dropdownMenu) {
    dropdownBtn.addEventListener("click", function () {
      var expanded = dropdownBtn.getAttribute("aria-expanded") === "true";
      setDropdownOpen(!expanded);
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".pest-picker__controls")) {
        setDropdownOpen(false);
      }
    });
  }

  optionButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-pest-key");
      applyPestSelection(key, true);
      prefillContactForm(key);
    });
  });

  if (bookBtn) {
    bookBtn.addEventListener("click", function () {
      if (activePestKey) {
        prefillContactForm(activePestKey);
      }
    });
  }

  if (estSelect) {
    estSelect.addEventListener("change", function () {
      applyPestSelection(estSelect.value, false);
    });
    applyPestSelection(estSelect.value, false);
  }

  if (estCta && estSelect) {
    estCta.addEventListener("click", function () {
      prefillContactForm(estSelect.value);
    });
  }

  /* Contact form */
  var form = $("#contact-form");
  var status = $("#form-status");

  function setStatus(text, state) {
    if (!status) return;
    status.textContent = text;
    if (state) status.setAttribute("data-state", state);
    else status.removeAttribute("data-state");
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      setStatus("", null);

      if (!form.reportValidity()) {
        setStatus("Please complete the highlighted fields.", "error");
        return;
      }

      var data = new FormData(form);
      if (data.get("website")) return;

      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var phone = String(data.get("phone") || "").trim();
      var service = String(data.get("service") || "").trim();
      var message = String(data.get("message") || "").trim();

      var subject = "Pest control quote request: " + service;
      var body =
        message + "\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        (phone ? "Phone: " + phone + "\n" : "");

      window.location.href =
        "mailto:" + CONFIG.contactEmail +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      setStatus("Your email app should open with your pest control request ready.", "success");
    });
  }
})();