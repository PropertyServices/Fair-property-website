<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Privacy &amp; data protection | Fair Property Services Ltd</title>
  <meta name="description" content="How Fair Property Services Ltd handles personal information and data protection for pest control enquiries in London.">
  <meta name="theme-color" content="#f5f7f4">

  <link rel="icon" href="favicon.svg" type="image/svg+xml">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600&display=swap">
  <link rel="stylesheet" href="styles.css">

  <script>document.documentElement.classList.add('js');</script>
</head>
<body id="top">
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="wrap site-header__inner">
      <a class="brand" href="index.html#top" aria-label="Fair Property Services Ltd, home">
        <img src="logo.png" alt="Fair Property Services Ltd logo" class="brand__mark">
        <div class="brand__text">
          <span class="brand__name">Fair Property Services Ltd</span>
          <span class="brand__slogan">Expertise You Can Trust</span>
        </div>
      </a>

      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>

      <nav class="nav" id="site-nav" aria-label="Main navigation">
        <ul class="nav__list">
          <li><a href="index.html#top">Home</a></li>
          <li class="nav-dropdown">
            <button type="button" class="nav-dropdown__btn" id="nav-services-btn" aria-expanded="false" aria-controls="nav-services-menu">
              Services ▾
            </button>
            <ul class="nav-dropdown__menu" id="nav-services-menu" role="menu" hidden>
              <li><button type="button" class="pest-service-item" role="menuitem" data-pest-key="bedbug-inspection">Bedbug Inspection only</button></li>
              <li><button type="button" class="pest-service-item" role="menuitem" data-pest-key="bedbug-single">Bedbug, Single Room</button></li>
              <li><button type="button" class="pest-service-item" role="menuitem" data-pest-key="bedbug-two">Bedbug, Two Bedrooms</button></li>
              <li><button type="button" class="pest-service-item" role="menuitem" data-pest-key="bedbug-full">Bedbug, Full Property</button></li>
              <li><button type="button" class="pest-service-item" role="menuitem" data-pest-key="rat">Rat</button></li>
              <li><button type="button" class="pest-service-item" role="menuitem" data-pest-key="mouse">Mouse</button></li>
              <li><button type="button" class="pest-service-item" role="menuitem" data-pest-key="wasp">Wasp</button></li>
              <li><button type="button" class="pest-service-item" role="menuitem" data-pest-key="cockroaches">Cockroaches</button></li>
              <li><button type="button" class="pest-service-item" role="menuitem" data-pest-key="moth-single">Moth Single Room</button></li>
              <li><button type="button" class="pest-service-item" role="menuitem" data-pest-key="moth-two">Moth Two Room</button></li>
              <li><button type="button" class="pest-service-item" role="menuitem" data-pest-key="bird-dropping">Bird dropping removal</button></li>
            </ul>
          </li>
          <li><a href="index.html#process">How it works</a></li>
          <li><a href="index.html#estimate">Estimate</a></li>
          <li><a href="index.html#questions">Questions</a></li>
          <li><a href="index.html#contact">Contact Us</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <a href="tel:+447578550165" class="btn btn--small btn--ghost">Call Us 24/7</a>
        <a href="index.html#contact" class="btn btn--small btn--primary">Get a quote</a>
      </div>
    </div>
  </header>

  <main id="main">

    <!-- Full Pest Control Price Table (opens when a pest is clicked in Services dropdown) -->
    <section class="section" id="services" aria-labelledby="services-title" hidden>
      <div class="wrap">
        <div class="section__head">
          <h2 id="services-title">Services — Pest Control Price Table</h2>
          <p id="selected-pest-summary">Select a service row or click <strong>Select</strong> to go to the quote form.</p>
        </div>

        <div class="price-table-panel" id="pest-price-table-panel">
          <div class="price-table-panel__bar">
            <div>
              <p class="price-table-panel__eyebrow">Pest Control Price List</p>
              <h3 id="selected-pest-heading">All Pest Control Prices</h3>
            </div>
            <a href="index.html#contact" class="btn btn--small btn--primary" id="table-quote-btn">Get quote for selected</a>
          </div>

          <div class="table-scroll">
            <table class="price-table" id="pest-price-table">
              <thead>
                <tr>
                  <th scope="col">Pest</th>
                  <th scope="col">No of visit</th>
                  <th scope="col">Price (£)</th>
                  <th scope="col">Treatment</th>
                  <th scope="col">Proofing</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr data-pest-key="bedbug-inspection">
                  <td><strong>Bedbug Inspection only</strong></td>
                  <td>Single visit</td>
                  <td>65.00</td>
                  <td></td>
                  <td>NA</td>
                  <td><button type="button" class="btn btn--small btn--ghost row-select-btn" data-pest-key="bedbug-inspection">Select</button></td>
                </tr>
                <tr data-pest-key="bedbug-single">
                  <td><strong>Bedbug, Single Room</strong></td>
                  <td>Up to 2 visits</td>
                  <td>200.00</td>
                  <td>Chemical</td>
                  <td>NA</td>
                  <td><button type="button" class="btn btn--small btn--ghost row-select-btn" data-pest-key="bedbug-single">Select</button></td>
                </tr>
                <tr data-pest-key="bedbug-two">
                  <td><strong>Bedbug, Two Bedrooms</strong></td>
                  <td>Up to 2 visits</td>
                  <td>300.00</td>
                  <td>Chemical</td>
                  <td>NA</td>
                  <td><button type="button" class="btn btn--small btn--ghost row-select-btn" data-pest-key="bedbug-two">Select</button></td>
                </tr>
                <tr data-pest-key="bedbug-full">
                  <td><strong>Bedbug, Full Property</strong></td>
                  <td>Up to 2 visits</td>
                  <td>380.00</td>
                  <td>Chemical</td>
                  <td>NA</td>
                  <td><button type="button" class="btn btn--small btn--ghost row-select-btn" data-pest-key="bedbug-full">Select</button></td>
                </tr>
                <tr data-pest-key="rat">
                  <td><strong>Rat</strong></td>
                  <td>Up to 2 visits</td>
                  <td>190.00</td>
                  <td>Chemical</td>
                  <td>Extra charges apply and will be subject to mutual agreement. The final cost will be determined following an assessment of the scope of the work required and the warranty period requested.</td>
                  <td><button type="button" class="btn btn--small btn--ghost row-select-btn" data-pest-key="rat">Select</button></td>
                </tr>
                <tr data-pest-key="mouse">
                  <td><strong>Mouse</strong></td>
                  <td>Up to 2 visits</td>
                  <td>180.00</td>
                  <td>Chemical</td>
                  <td>Extra charges apply and will be subject to mutual agreement. The final cost will be determined following an assessment of the scope of the work required and the warranty period requested.</td>
                  <td><button type="button" class="btn btn--small btn--ghost row-select-btn" data-pest-key="mouse">Select</button></td>
                </tr>
                <tr data-pest-key="wasp">
                  <td><strong>Wasp</strong></td>
                  <td>Single visit</td>
                  <td>100.00</td>
                  <td>Chemical</td>
                  <td></td>
                  <td><button type="button" class="btn btn--small btn--ghost row-select-btn" data-pest-key="wasp">Select</button></td>
                </tr>
                <tr data-pest-key="cockroaches">
                  <td><strong>Cockroaches</strong></td>
                  <td>Up to 2 visits</td>
                  <td>160.00</td>
                  <td>Chemical</td>
                  <td></td>
                  <td><button type="button" class="btn btn--small btn--ghost row-select-btn" data-pest-key="cockroaches">Select</button></td>
                </tr>
                <tr data-pest-key="moth-single">
                  <td><strong>Moth Single Room</strong></td>
                  <td>Single visit</td>
                  <td>120.00</td>
                  <td>Hybride</td>
                  <td></td>
                  <td><button type="button" class="btn btn--small btn--ghost row-select-btn" data-pest-key="moth-single">Select</button></td>
                </tr>
                <tr data-pest-key="moth-two">
                  <td><strong>Moth Two Room</strong></td>
                  <td>Single visit</td>
                  <td>180.00</td>
                  <td>Hybride</td>
                  <td></td>
                  <td><button type="button" class="btn btn--small btn--ghost row-select-btn" data-pest-key="moth-two">Select</button></td>
                </tr>
                <tr data-pest-key="bird-dropping">
                  <td><strong>Bird dropping removal</strong></td>
                  <td>Single visit</td>
                  <td>120.00</td>
                  <td>NA</td>
                  <td></td>
                  <td><button type="button" class="btn btn--small btn--ghost row-select-btn" data-pest-key="bird-dropping">Select</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h1>Privacy &amp; data protection</h1>
        <p>Last updated: 22 September 2026</p>
        <p><strong>Template notice:</strong> this page is a general-purpose privacy notice, written to reflect UK GDPR and the Data Protection Act 2018. It is not legal advice. Have it checked by a solicitor before you rely on it, and update it whenever what you collect, or who you share it with, changes — for example if you add website analytics, a live chat tool, or a third-party form service.</p>

        <h2>Who we are</h2>
        <p>Fair Property Services Ltd ("we", "us", "our") provides pest control services to customers in London and the surrounding area.</p>
        <p>If you have questions about this notice or how we handle your personal information, email <a href="mailto:fairpropertyservices@gmail.com">fairpropertyservices@gmail.com</a> or call <a href="tel:+447578550165">(+44) (0)7578550165</a>.</p>

        <h2>What we collect</h2>
        <p>When you contact us by email, phone, or through the quote form on our website, we may collect:</p>
        <ul>
          <li><strong>Contact details:</strong> your name, email address, and phone number.</li>
          <li><strong>Property and pest details:</strong> the address or postcode where pest control work is needed, property type, and details about the pest issue or service selected.</li>
          <li><strong>Enquiry and job records:</strong> messages you send us, quotes, visit records, and invoices.</li>
        </ul>

        <h2>Why we use it and our lawful basis</h2>
        <p>Under UK data protection law, we only use your personal information when we have a lawful basis to do so:</p>
        <ul>
          <li><strong>To respond to enquiries and provide pest control services:</strong> taking steps at your request before entering a contract, and performing a contract with you (for example, providing a quote, arranging visits, and carrying out agreed pest control work).</li>
          <li><strong>To run the business safely and fairly:</strong> our legitimate interests in answering questions, keeping accurate records of work done, and protecting people and property.</li>
          <li><strong>To meet legal obligations:</strong> keeping accounting, tax, and compliance records where the law requires it.</li>
        </ul>

        <h2>Who we share it with</h2>
        <p>We do not sell your personal information. We only share it where needed to run the service or follow the law, for example with:</p>
        <ul>
          <li>Our email, phone, and website hosting providers (such as GitHub and Vercel).</li>
          <li>Vetted pest control technicians or subcontractors where needed to carry out your booking.</li>
          <li>Our accountant or legal advisers, or public authorities if we are legally required to disclose information.</li>
        </ul>

        <h2>How long we keep it</h2>
        <p>We keep enquiry and customer records only for as long as needed for the purpose they were collected—typically up to six years for tax and accounting records after a job or transaction ends, or a shorter period for general enquiries that do not go ahead.</p>

        <h2>Your rights</h2>
        <p>Under UK data protection law, you have rights over your personal information, including the right to ask for access to it, to have inaccuracies corrected, to ask for deletion in certain circumstances, to restrict or object to certain uses, and to complain to the Information Commissioner's Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener">ico.org.uk</a>.</p>
        <p>To exercise any of these rights, email <a href="mailto:fairpropertyservices@gmail.com">fairpropertyservices@gmail.com</a>.</p>

        <h2>Changes to this notice</h2>
        <p>We may update this page from time to time. The date at the top shows when it was last revised.</p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap site-footer__inner">
      <p class="site-footer__brand">Fair Property Services Ltd</p>
      <p>&copy; <span id="year">2026</span> Fair Property Services Ltd. All rights reserved.</p>
      <p>
        <a href="privacy.html">Privacy &amp; data protection</a> &middot;
        <a href="index.html#top" class="footer-top-link">Home</a>
      </p>
    </div>
  </footer>

  <a href="#top" class="back-to-top" aria-label="Back to top">↑</a>

  <script src="script.js" defer></script>
</body>
</html>