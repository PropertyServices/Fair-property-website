/* ==========================================================================
   Fair Property Services Ltd
   Header Services Dropdown, Full Pest Price Table & Email Link Form
   ========================================================================== */

(function () {
  "use strict";

  var CONFIG = {
    contactEmail: "fairpropertyservices@gmail.com"
  };

  var PEST_SERVICES = {
    "bedbug-inspection": {
      title: "Bedbug Inspection only",
      price: "£65.00",
      visits: "Single visit",
      treatment: "",
      proofing: "NA",
      note: "Single visit inspection for bedbugs.",
      formValue: "Pest control — Bedbug Inspection only (£65.00)"
    },
    "bedbug-single": {
      title: "Bedbug, Single Room",
      price: "£200.00",
      visits: "Up to 2 visits",
      treatment: "Chemical",
      proofing: "NA",
      note: "Bedbug treatment for a single room (Up to 2 visits, Chemical).",
      formValue: "Pest control — Bedbug, Single Room (£200.00)"
    },
    "bedbug-two": {
      title: "Bedbug, Two Bedrooms",
      price: "£300.00",
      visits: "Up to 2 visits",
      treatment: "Chemical",
      proofing: "NA",
      note: "Bedbug treatment for two bedrooms (Up to 2 visits, Chemical).",
      formValue: "Pest control — Bedbug, Two Bedrooms (£300.00)"
    },
    "bedbug-full": {
      title: "Bedbug, Full Property",
      price: "£360.00",
      visits: "Up to 3 visits",
      treatment: "Chemical",
      proofing: "NA",
      note: "Bedbug treatment for a full property (Up to 3 visits, Chemical).",
      formValue: "Pest control — Bedbug, Full Property (£360.00)"
    },
    "rat": {
      title: "Rat",
      price: "£180.00",
      visits: "Up to 2 visits",
      treatment: "Chemical",
      proofing: "Extra charges apply and will be subject to mutual agreement. The final cost will be determined following an assessment of the scope of the work required and the warranty period requested.",
      note: "Extra charges apply and will be subject to mutual agreement. The final cost will be determined following an assessment of the scope of the work required and the warranty period requested.",
      formValue: "Pest control — Rat (£180.00)"
    },
    "mouse": {
      title: "Mouse",
      price: "£160.00",
      visits: "Up to 2 visits",
      treatment: "Chemical",
      proofing: "Extra charges apply and will be subject to mutual agreement. The final cost will be determined following an assessment of the scope of the work required and the warranty period requested.",
      note: "Extra charges apply and will be subject to mutual agreement. The final cost will be determined following an assessment of the scope of the work required and the warranty period requested.",
      formValue: "Pest control — Mouse (£160.00)"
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
    "cockroaches": {
      title: "Cockroaches",
      price: "£160.00",
      visits: "Up to 2 visits",
      treatment: "Chemical",
      proofing: "",
      note: "Cockroach treatment (Up to 2 visits, Chemical).",
      formValue: "Pest control — Cockroaches (£160.00)"
    },
    "moth-single": {
      title: "Moth Single Room",
      price: "£120.00",
      visits: "Single visit",
      treatment: "Hybride",
      proofing: "",
      note: "Moth treatment for a single room (Single visit, Hybride).",
      formValue: "Pest control — Moth Single Room (£120.00)"
    },
    "moth-two": {
      title: "Moth Two Room",
      price: "£180.00",
      visits: "Single visit",
      treatment: "Hybride",
      proofing: "",
      note: "Moth treatment for two rooms (Single visit, Hybride).",
      formValue: "Pest control — Moth Two Room (£180.00)"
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

  /* Header Services Dropdown -> Open Full Price Table */
  var navServicesBtn = $("#nav-services-btn");
  var navServicesMenu = $("#nav-services-menu");
  var pestItems = $$(".pest-service-item");
  var servicesSection = $("#services");
  var selectedHeading = $("#selected-pest-heading");
  var selectedSummary = $("#selected-pest-summary");
  var tableRows = $$("#pest-price-table tbody tr");
  var selectBtns = $$(".row-select-btn");
  var estSelect = $("#est-pest");
  var estPriceEl = $("#est-price");
  var estNoteEl = $("#est-note");
  var estCta = $("#est-cta");

  function setServicesDropdownOpen(open) {
    if (!navServicesBtn || !navServicesMenu) return;
    if (open) {
      navServicesMenu.removeAttribute("hidden");
      navServicesMenu.hidden = false;
    } else {
      navServicesMenu.setAttribute("hidden", "");
      navServicesMenu.hidden = true;
    }
    navServicesBtn.setAttribute("aria-expanded", String(open));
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
      var line = "Selected pest service: " + item.title + " — " + item.price + " (" + item.visits + ").";
      if (!message.value.trim()) {
        message.value = line + "\n\n";
      } else if (message.value.indexOf("Selected pest service:") === 0) {
        message.value = message.value.replace(/^Selected pest service:[^\n]*(\n\n)?/, line + "\n\n");
      } else {
        message.value = line + "\n\n" + message.value;
      }
    }
  }

  function openPriceTableForPest(key, collapseDropdown, scrollToTable) {
    var item = PEST_SERVICES[key];
    if (!item) return;

    if (servicesSection) {
      servicesSection.removeAttribute("hidden");
      servicesSection.hidden = false;
    }

    if (selectedHeading) {
      selectedHeading.textContent = item.title + " (" + item.price + ") — Full Price List";
    }

    if (selectedSummary) {
      selectedSummary.textContent = "Showing full pest control prices with " + item.title + " (" + item.price + ", " + item.visits + ") highlighted.";
    }

    pestItems.forEach(function (btn) {
      btn.classList.toggle("is-selected", btn.getAttribute("data-pest-key") === key);
    });

    tableRows.forEach(function (row) {
      row.classList.toggle("is-highlighted", row.getAttribute("data-pest-key") === key);
    });

    if (estSelect && estSelect.value !== key) estSelect.value = key;
    if (estPriceEl) estPriceEl.textContent = item.price;
    if (estNoteEl) estNoteEl.textContent = item.visits + (item.treatment ? " · " + item.treatment : "") + " — " + item.note;

    prefillContactForm(key);

    if (collapseDropdown) {
      setServicesDropdownOpen(false);
    }

    if (scrollToTable && servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  if (navServicesBtn && navServicesMenu) {
    navServicesBtn.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      var isOpen = navServicesBtn.getAttribute("aria-expanded") === "true";
      setServicesDropdownOpen(!isOpen);
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".nav-dropdown")) {
        setServicesDropdownOpen(false);
      }
    });
  }

  pestItems.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-pest-key");
      openPriceTableForPest(key, true, true);
      setNav(false);
    });
  });

  selectBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-pest-key");
      openPriceTableForPest(key, false, false);
      var contactSection = $("#contact");
      if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (estSelect) {
    estSelect.addEventListener("change", function () {
      var item = PEST_SERVICES[estSelect.value];
      if (!item) return;
      if (estPriceEl) estPriceEl.textContent = item.price;
      if (estNoteEl) estNoteEl.textContent = item.visits + (item.treatment ? " · " + item.treatment : "") + " — " + item.note;
    });

    var initialItem = PEST_SERVICES[estSelect.value];
    if (initialItem) {
      if (estPriceEl) estPriceEl.textContent = initialItem.price;
      if (estNoteEl) estNoteEl.textContent = initialItem.visits + (initialItem.treatment ? " · " + initialItem.treatment : "") + " — " + initialItem.note;
    }
  }

  if (estCta && estSelect) {
    estCta.addEventListener("click", function () {
      prefillContactForm(estSelect.value);
    });
  }

  /* Contact form — opens user's email app addressed to fairpropertyservices@gmail.com */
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