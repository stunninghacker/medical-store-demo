(() => {
  const I18N = {
    both: {
      navHome: "होम / Home",
      navLicence: "लाइसेंस / Licence",
      navStock: "दवा स्टॉक / Stock",
      navQr: "QR पोस्टर / QR",
      ribbonLabel: "साप्ताहिक स्टॉक अपडेट / Last Updated:",
      btnCall: "कॉल करें / Call",
      btnWhatsApp: "व्हाट्सऐप / WhatsApp",
      btnMap: "मैप / Directions",
      kpiTotal: "कुल सूचीबद्ध / Listed",
      kpiInStock: "उपलब्ध / In Stock",
      kpiLow: "कम स्टॉक / Low",
      kpiInSub: "काउंटर पर उपलब्ध / Available",
      kpiLowSub: "कॉल करके कन्फ़र्म करें",
      kpiPharm: "फार्मासिस्ट / Pharmacist",
      homeLicTitle: "लाइसेंस एवं फार्मासिस्ट / Licence Snapshot",
      homeLicSub: "सार्वजनिक सत्यापन हेतु प्रमुख विवरण",
      viewAll: "पूरा देखें →",
      homeStockTitle: "प्रमुख दवाएं / Quick Stock Check",
      homeStockSub: "पूरी सूची खोजने के लिए स्टॉक टैब खोलें",
      viewFullStock: "सभी दवाएं →",
      contactTitle: "संपर्क और काउंटर QR / Contact & QR",
      contactSub: "बिलिंग काउंटर पर लगाने के लिए प्रिंट-रेडी QR पोस्टर तैयार है",
      openQrBtn: "QR पोस्टर देखें / Print QR",
      licHeading: "ड्रग लाइसेंस विवरण / Drug Licence Details",
      licSub: "फॉर्म 20 एवं फॉर्म 21 — सार्वजनिक सूचना",
      pharmHeading: "पंजीकृत फार्मासिस्ट / Registered Pharmacist",
      pharmSub: "UP Pharmacy Council पंजीकरण विवरण",
      consentNote: "फार्मासिस्ट की फोटो और पंजीकरण विवरण केवल लिखित सहमति से प्रकाशित किए जाते हैं।",
      holderHeading: "लाइसेंसधारक एवं परिसर / Licensee & Premises",
      exportCsv: "CSV डाउनलोड",
      hospNoteTitle: "हॉस्पिटल मूल्य सूची / Hospital Price Transparency:",
      hospNoteBody: "प्रत्येक दवा के लिए निर्माता (Manufacturer), जेनेरिक/साल्ट, खरीद मूल्य (PTR) और रोगी बिक्री मूल्य (PTC) दिखाया गया है।",
      chipAll: "सभी / All",
      chipIn: "उपलब्ध / In Stock",
      chipLow: "कम स्टॉक / Low",
      chipOut: "अनुपलब्ध / Out",
      noMatch: "कोई दवा नहीं मिली। कृपया दूसरा नाम या फ़िल्टर आज़माएं। / No medicines matched.",
      qrCtrlTitle: "काउंटर QR पोस्टर सेटिंग्स",
      qrCtrlSub: "बिलिंग काउंटर के लिए A4 या A5 प्रिंट-रेडी स्टैंडी",
      qrUrlLabel: "वेबसाइट लिंक (QR में खुलेगा) / Target URL",
      qrSizeLabel: "पेपर साइज़ / Poster Size",
      printBtn: "प्रिंट / PDF सेव करें (Print QR)",
      qrTip: "प्रिंट के बाद 2–3 अलग फ़ोन से QR स्कैन करके टेस्ट करें और लैमिनेट कराकर कैश काउंटर पर लगाएं।",
      posterCta: "लाइसेंस, फार्मासिस्ट और साप्ताहिक स्टॉक देखने के लिए स्कैन करें",
      discTitle: "डिस्क्लेमर / Disclaimer:",
      discText: "यह वेबसाइट केवल सार्वजनिक सूचना (लाइसेंस, फार्मासिस्ट व साप्ताहिक स्टॉक) के लिए है। यहाँ कोई ऑनलाइन दवा बिक्री, प्रिस्क्रिप्शन अपलोड या मरीज़ डेटा संग्रह नहीं किया जाता। स्टॉक व मूल्य की सटीकता स्टोर संचालक की ज़िम्मेदारी है। / Information-only portal. No online sale, prescription handling, or patient data collection. Accuracy is the store owner's responsibility."
    },
    hi: {
      navHome: "होम",
      navLicence: "लाइसेंस व फार्मासिस्ट",
      navStock: "दवा स्टॉक",
      navQr: "काउंटर QR पोस्टर",
      ribbonLabel: "अंतिम स्टॉक अपडेट:",
      btnCall: "कॉल करें",
      btnWhatsApp: "व्हाट्सऐप",
      btnMap: "मैप देखें",
      kpiTotal: "कुल सूचीबद्ध दवाएं",
      kpiInStock: "उपलब्ध दवाएं",
      kpiLow: "कम स्टॉक",
      kpiInSub: "काउंटर पर उपलब्ध",
      kpiLowSub: "कॉल कर कन्फ़र्म करें",
      kpiPharm: "पंजीकृत फार्मासिस्ट",
      homeLicTitle: "लाइसेंस एवं फार्मासिस्ट",
      homeLicSub: "सार्वजनिक सत्यापन हेतु विवरण",
      viewAll: "पूरा देखें →",
      homeStockTitle: "प्रमुख दवाएं (नमूना)",
      homeStockSub: "पूरी सूची खोजने के लिए स्टॉक खोलें",
      viewFullStock: "सभी दवाएं →",
      contactTitle: "संपर्क और काउंटर QR",
      contactSub: "बिलिंग काउंटर पर लगाने के लिए प्रिंट-रेडी QR पोस्टर",
      openQrBtn: "QR पोस्टर प्रिंट करें",
      licHeading: "ड्रग लाइसेंस विवरण",
      licSub: "फॉर्म 20 एवं फॉर्म 21 — सार्वजनिक सूचना",
      pharmHeading: "योग्य पंजीकृत फार्मासिस्ट",
      pharmSub: "उत्तर प्रदेश फार्मेसी काउंसिल पंजीकरण",
      consentNote: "फार्मासिस्ट की फोटो और पंजीकरण विवरण लिखित सहमति से प्रकाशित हैं।",
      holderHeading: "लाइसेंसधारक एवं परिसर विवरण",
      exportCsv: "CSV डाउनलोड",
      hospNoteTitle: "हॉस्पिटल मूल्य सूची:",
      hospNoteBody: "प्रत्येक दवा का निर्माता, जेनेरिक/साल्ट, खरीद मूल्य (PTR) और रोगी बिक्री मूल्य (PTC) दिखाया गया है।",
      chipAll: "सभी",
      chipIn: "उपलब्ध",
      chipLow: "कम स्टॉक",
      chipOut: "अनुपलब्ध",
      noMatch: "कोई दवा नहीं मिली। दूसरा नाम या फ़िल्टर आज़माएं।",
      qrCtrlTitle: "काउंटर QR पोस्टर सेटिंग्स",
      qrCtrlSub: "कैश काउंटर के लिए A4 या A5 प्रिंट-रेडी स्टैंडी",
      qrUrlLabel: "वेबसाइट लिंक (QR में खुलेगा)",
      qrSizeLabel: "पेपर साइज़",
      printBtn: "प्रिंट / PDF सेव करें",
      qrTip: "प्रिंट के बाद 2–3 फ़ोन से QR स्कैन करके टेस्ट करें और लैमिनेट कराकर काउंटर पर लगाएं।",
      posterCta: "लाइसेंस, फार्मासिस्ट और साप्ताहिक स्टॉक देखने के लिए स्कैन करें",
      discTitle: "डिस्क्लेमर:",
      discText: "यह वेबसाइट केवल सार्वजनिक सूचना (लाइसेंस, फार्मासिस्ट व साप्ताहिक स्टॉक) के लिए है। यहाँ ऑनलाइन दवा बिक्री, प्रिस्क्रिप्शन अपलोड या मरीज़ डेटा संग्रह नहीं होता। स्टॉक व मूल्य की सटीकता स्टोर संचालक की ज़िम्मेदारी है।"
    },
    en: {
      navHome: "Home",
      navLicence: "Licence & Pharmacist",
      navStock: "Medicine Stock",
      navQr: "Counter QR Poster",
      ribbonLabel: "Weekly Stock Last Updated:",
      btnCall: "Call Store",
      btnWhatsApp: "WhatsApp",
      btnMap: "Directions",
      kpiTotal: "Total Listed",
      kpiInStock: "In Stock",
      kpiLow: "Low Stock",
      kpiInSub: "Available at counter",
      kpiLowSub: "Please confirm on call",
      kpiPharm: "Registered Pharmacist",
      homeLicTitle: "Licence & Pharmacist Snapshot",
      homeLicSub: "Key details for public verification",
      viewAll: "View full details →",
      homeStockTitle: "Quick Stock Check",
      homeStockSub: "Open the Stock tab to search all items",
      viewFullStock: "All medicines →",
      contactTitle: "Contact & Counter QR",
      contactSub: "Print-ready A4/A5 QR standee for the billing counter",
      openQrBtn: "Open QR Poster",
      licHeading: "Drug Licence Details",
      licSub: "Form 20 & Form 21 public disclosure",
      pharmHeading: "Qualified Registered Pharmacist",
      pharmSub: "UP State Pharmacy Council registration",
      consentNote: "Pharmacist photo and registration details are published with written consent.",
      holderHeading: "Licensee & Premises Details",
      exportCsv: "Export CSV",
      hospNoteTitle: "Hospital Price Transparency:",
      hospNoteBody: "Displays Manufacturer, Generic/Salt, PTR (procurement price) and PTC (patient selling price) for each listed medicine.",
      chipAll: "All",
      chipIn: "In Stock",
      chipLow: "Low Stock",
      chipOut: "Out of Stock",
      noMatch: "No medicines matched your search or filter.",
      qrCtrlTitle: "Counter QR Poster Settings",
      qrCtrlSub: "Print-ready A4 or A5 standee for the billing counter",
      qrUrlLabel: "Target Website URL",
      qrSizeLabel: "Poster Size",
      printBtn: "Print / Save as PDF",
      qrTip: "After printing, test-scan with 2–3 phones, laminate, and display prominently at the billing counter.",
      posterCta: "Scan to view Licence, Pharmacist & Weekly Stock",
      discTitle: "Disclaimer:",
      discText: "This is an information-only portal displaying licence, pharmacist, and weekly stock details. No online medicine sale, prescription handling, or patient data collection occurs here. Stock and price accuracy is the store owner's responsibility."
    }
  };

  let state = {
    mode: "retail",
    lang: "both",
    tab: "home",
    statusFilter: "all",
    categoryFilter: "all",
    search: "",
    posterSize: "a4",
    customUrl: ""
  };

  const $ = (id) => document.getElementById(id);
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const fmtINR = (n) => "₹" + Number(n).toFixed(2);

  function profile() {
    return window.STORE_PROFILES[state.mode];
  }

  function pick(hi, en) {
    if (state.lang === "hi") return hi;
    if (state.lang === "en") return en;
    return `${hi} / ${en}`;
  }

  function statusBadge(status) {
    if (status === "in_stock") {
      const label = state.lang === "hi" ? "उपलब्ध" : state.lang === "en" ? "In Stock" : "उपलब्ध / In Stock";
      return `<span class="status-chip ok">● ${label}</span>`;
    }
    if (status === "low_stock") {
      const label = state.lang === "hi" ? "कम स्टॉक" : state.lang === "en" ? "Low Stock" : "कम / Low";
      return `<span class="status-chip warn">● ${label}</span>`;
    }
    const label = state.lang === "hi" ? "अनुपलब्ध" : state.lang === "en" ? "Out of Stock" : "नहीं / Out";
    return `<span class="status-chip danger">● ${label}</span>`;
  }

  function applyStaticI18n() {
    const dict = I18N[state.lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
  }

  function renderHeaderAndHero() {
    const p = profile();
    document.title = `${p.storeNameEn} — Public Disclosure Portal`;
    $("headerTitle").textContent = state.lang === "hi" ? p.storeNameHi : p.storeNameEn;
    $("headerSub").textContent = state.lang === "hi" ? p.taglineHi : p.storeNameHi;

    $("lastUpdatedBadge").textContent =
      state.lang === "hi"
        ? p.stockMeta.lastUpdatedHi
        : state.lang === "en"
          ? p.stockMeta.lastUpdatedEn
          : `${p.stockMeta.lastUpdatedHi} | ${p.stockMeta.lastUpdatedEn}`;

    $("planChip").textContent = state.mode === "hospital"
      ? (state.lang === "hi" ? "● हॉस्पिटल फार्मेसी (PTR/PTC)" : "● Hospital Plan (PTR/PTC)")
      : (state.lang === "hi" ? "● रिटेल स्टोर (बेसिक/डोमेन)" : "● Retail Store Plan");
    $("planChip").className = state.mode === "hospital" ? "status-chip info" : "status-chip ok";

    $("heroDemoBadge").style.display = p.isDemo ? "inline-block" : "none";
    $("heroStoreName").textContent = state.lang === "hi" ? p.storeNameHi : p.storeNameEn;
    $("heroStoreHi").textContent = state.lang === "hi" ? p.storeNameEn : p.storeNameHi;
    $("heroAddress").textContent = state.lang === "hi" ? p.addressHi : p.addressEn;
    $("heroHours").textContent = pick(p.hoursHi, p.hoursEn);
    $("heroLicenceLine").textContent = `Drug Licence: ${p.licences[0].number} • Valid till ${p.licences[0].validTill}`;

    $("callBtn").href = `tel:${p.phone.replace(/\s+/g, "")}`;
    const waText = encodeURIComponent(`Namaste, I saw ${p.storeNameEn}'s website and want to check medicine availability.`);
    $("waBtn").href = `https://wa.me/${p.whatsapp}?text=${waText}`;
    $("mapBtn").href = p.mapUrl;

    // KPIs
    const inCount = p.stock.filter((i) => i.status === "in_stock").length;
    const lowCount = p.stock.filter((i) => i.status === "low_stock").length;
    $("kpiTotalVal").textContent = p.stock.length;
    $("kpiTotalSub").textContent = `${pick("अपडेट", "Updated")}: ${state.lang === "hi" ? p.stockMeta.updateScheduleHi : p.stockMeta.updateScheduleEn}`;
    $("kpiInVal").textContent = inCount;
    $("kpiLowVal").textContent = lowCount;
    $("kpiPharmReg").textContent = p.pharmacist.regNo;
    $("kpiPharmName").textContent = state.lang === "hi" ? p.pharmacist.nameHi : p.pharmacist.nameEn;

    // Footer
    $("footerStore").textContent = `© 2026 ${p.storeNameEn}${p.isDemo ? " (Demo Data)" : ""}`;
  }

  function infoRow(key, val) {
    return `<div class="info-row"><span class="info-key">${esc(key)}</span><span class="info-val">${esc(val)}</span></div>`;
  }

  function renderHomeCards() {
    const p = profile();
    $("homeLicenceSnapshot").innerHTML = [
      infoRow(pick("लाइसेंसधारक", "Licensee"), state.lang === "hi" ? p.licenseeNameHi : p.licenseeNameEn),
      infoRow("Form 20 (Retail Licence)", p.licences[0].number),
      infoRow("Form 21 (Biologicals)", p.licences[1].number),
      infoRow(pick("फार्मासिस्ट", "Pharmacist"), `${state.lang === "hi" ? p.pharmacist.nameHi : p.pharmacist.nameEn} (${p.pharmacist.regNo})`)
    ].join("");

    const preview = p.stock.slice(0, 4);
    $("homeStockPreview").innerHTML = preview.map((item) => `
      <div class="info-row" style="flex-direction:row; justify-content:space-between; align-items:center; gap:8px;">
        <div style="min-width:0">
          <div class="med-name" style="font-size:13.5px">${esc(item.name)}</div>
          <div class="med-generic">${esc(item.generic)} • MRP ${fmtINR(item.mrp)}${state.mode === "hospital" ? ` • PTC ${fmtINR(item.ptc)}` : ""}</div>
        </div>
        ${statusBadge(item.status)}
      </div>
    `).join("");

    $("contactLeft").innerHTML = [
      infoRow(pick("पता", "Address"), state.lang === "hi" ? p.addressHi : p.addressEn),
      infoRow(pick("खुलने का समय", "Opening Hours"), state.lang === "hi" ? p.hoursHi : p.hoursEn)
    ].join("");
    $("contactRight").innerHTML = [
      infoRow(pick("फ़ोन / व्हाट्सऐप", "Phone / WhatsApp"), p.phone),
      infoRow(pick("अगला स्टॉक अपडेट", "Next Scheduled Stock Update"), state.lang === "hi" ? p.stockMeta.nextUpdateHi : p.stockMeta.nextUpdateEn)
    ].join("");
  }

  function renderLicenceTab() {
    const p = profile();
    $("licencesContainer").innerHTML = p.licences.map((lic) => `
      <div class="licence-card">
        <div style="font-size:12px; font-weight:700; color:var(--text-muted)">${esc(pick(lic.formHi, lic.form))}</div>
        <div class="licence-num">${esc(lic.number)}</div>
        <div style="font-size:12.5px; color:var(--text-muted)">
          <strong>${esc(pick("वैधता", "Valid Till"))}:</strong> ${esc(lic.validTill)}<br/>
          <strong>${esc(pick("जारीकर्ता", "Issuing Authority"))}:</strong> ${esc(lic.authority)}
        </div>
      </div>
    `).join("");

    const ph = p.pharmacist;
    const avatarHtml = ph.photoUrl
      ? `<img src="${esc(ph.photoUrl)}" alt="${esc(ph.nameEn)}" />`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`;

    $("pharmacistBox").innerHTML = `
      <div class="pharmacist-photo">${avatarHtml}</div>
      <div class="pharmacist-details">
        <div class="info-list">
          ${infoRow(pick("नाम", "Name"), state.lang === "hi" ? ph.nameHi : ph.nameEn)}
          ${infoRow(pick("पंजीकरण संख्या", "Registration No."), ph.regNo)}
          ${infoRow(pick("योग्यता", "Qualification"), ph.qualification)}
          ${infoRow(pick("काउंसिल", "Council"), state.lang === "hi" ? ph.councilHi : ph.councilEn)}
          ${infoRow(pick("ड्यूटी समय", "Duty Hours"), state.lang === "hi" ? ph.dutyHoursHi : ph.dutyHoursEn)}
        </div>
      </div>
    `;

    $("licenseeInfo").innerHTML = [
      infoRow(pick("लाइसेंसधारक का नाम", "Licensee Name"), state.lang === "hi" ? p.licenseeNameHi : p.licenseeNameEn),
      infoRow(pick("पता", "Licensee Address"), state.lang === "hi" ? p.licenseeAddressHi : p.licenseeAddressEn)
    ].join("");

    $("premisesInfo").innerHTML = [
      infoRow(pick("स्टोर परिसर", "Premises Address"), state.lang === "hi" ? p.addressHi : p.addressEn),
      infoRow(pick("क्षेत्रफल / सुविधा", "Premises Area"), p.premisesArea)
    ].join("");
  }

  function getFilteredStock() {
    const p = profile();
    const q = state.search.trim().toLowerCase();
    return p.stock.filter((item) => {
      if (state.statusFilter !== "all" && item.status !== state.statusFilter) return false;
      if (state.categoryFilter !== "all" && item.category !== state.categoryFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.generic.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q)
      );
    });
  }

  function renderStockTab() {
    const p = profile();
    const isHosp = state.mode === "hospital";
    const items = getFilteredStock();

    $("hospitalPriceNote").style.display = isHosp ? "block" : "none";
    $("stockSectionTitle").textContent = isHosp
      ? pick("अस्पताल दवा स्टॉक व मूल्य सूची", "Hospital Stock & PTR/PTC Price List")
      : pick("साप्ताहिक दवा स्टॉक सूची", "Weekly Medicine Stock List");
    $("stockSectionSub").textContent = `${pick("अंतिम अपडेट", "Last Updated")}: ${state.lang === "hi" ? p.stockMeta.lastUpdatedHi : p.stockMeta.lastUpdatedEn} • ${pick("अगला अपडेट", "Next")}: ${state.lang === "hi" ? p.stockMeta.nextUpdateHi : p.stockMeta.nextUpdateEn}`;
    $("stockCountLabel").textContent = `${items.length} / ${p.stock.length} items`;

    $("stockFootnote").textContent = state.lang === "hi"
      ? "Schedule X / प्रतिबंधित दवाएं इस सूची में प्रदर्शित नहीं हैं। कृपया लेने से पहले काउंटर पर बैच, एक्सपायरी और अंतिम मूल्य की पुष्टि करें।"
      : "No Schedule X or restricted narcotic medicines are listed. Please confirm batch, expiry, and final price at the store counter.";

    const head = isHosp
      ? `<tr>
          <th>${esc(pick("दवा व साल्ट", "Medicine & Generic"))}</th>
          <th>${esc(pick("निर्माता", "Manufacturer"))}</th>
          <th>${esc(pick("स्टॉक", "Qty / Status"))}</th>
          <th>MRP</th>
          <th>${esc(pick("खरीद (PTR)", "PTR"))}</th>
          <th>${esc(pick("बिक्री (PTC)", "PTC"))}</th>
        </tr>`
      : `<tr>
          <th>${esc(pick("दवा व जेनेरिक", "Medicine & Generic"))}</th>
          <th>${esc(pick("श्रेणी / पैक", "Category / Pack"))}</th>
          <th>${esc(pick("उपलब्धता", "Status"))}</th>
          <th>${esc(pick("मात्रा", "Qty"))}</th>
          <th>MRP</th>
        </tr>`;
    $("stockTableHead").innerHTML = head;

    if (!items.length) {
      $("stockTableBody").innerHTML = "";
      $("mobileStockList").innerHTML = "";
      $("stockEmpty").style.display = "block";
      return;
    }
    $("stockEmpty").style.display = "none";

    $("stockTableBody").innerHTML = items.map((it) => {
      if (isHosp) {
        const savePct = it.mrp > it.ptc ? Math.round(((it.mrp - it.ptc) / it.mrp) * 100) : 0;
        return `<tr>
          <td>
            <div class="med-name">${esc(it.name)}</div>
            <div class="med-generic">${esc(it.generic)} • <span class="med-pack">${esc(it.pack)}</span></div>
          </td>
          <td>${esc(it.manufacturer)}</td>
          <td>
            ${statusBadge(it.status)}
            <div class="med-pack" style="margin-top:4px">Qty: ${it.qty}</div>
          </td>
          <td class="price-cell">${fmtINR(it.mrp)}</td>
          <td class="price-cell">${fmtINR(it.ptr)}</td>
          <td class="price-cell">${fmtINR(it.ptc)}${savePct > 0 ? `<span class="price-sub">${savePct}% below MRP</span>` : ""}</td>
        </tr>`;
      }
      return `<tr>
        <td>
          <div class="med-name">${esc(it.name)}</div>
          <div class="med-generic">${esc(it.generic)}</div>
        </td>
        <td>
          <div style="font-weight:600">${esc(it.category)}</div>
          <div class="med-pack">${esc(it.pack)}</div>
        </td>
        <td>${statusBadge(it.status)}</td>
        <td style="font-weight:700">${it.qty}</td>
        <td class="price-cell">${fmtINR(it.mrp)}</td>
      </tr>`;
    }).join("");

    // Mobile Card List
    $("mobileStockList").innerHTML = items.map((it) => `
      <div class="stock-mobile-card">
        <div class="stock-mobile-top">
          <div style="min-width:0">
            <div class="med-name">${esc(it.name)}</div>
            <div class="med-generic">${esc(it.generic)}</div>
            <div class="med-pack">${esc(it.pack)}${isHosp ? ` • ${esc(it.manufacturer)}` : ""}</div>
          </div>
          ${statusBadge(it.status)}
        </div>
        <div class="stock-mobile-meta">
          <div><span class="info-key">MRP:</span> <strong>${fmtINR(it.mrp)}</strong></div>
          <div><span class="info-key">Qty:</span> <strong>${it.qty}</strong></div>
          ${isHosp ? `
            <div><span class="info-key">PTR (Buy):</span> <strong>${fmtINR(it.ptr)}</strong></div>
            <div><span class="info-key">PTC (Sale):</span> <strong style="color:var(--brand-dark)">${fmtINR(it.ptc)}</strong></div>
          ` : ""}
        </div>
      </div>
    `).join("");
  }

  function exportCsv() {
    const p = profile();
    const isHosp = state.mode === "hospital";
    const items = getFilteredStock();
    const headers = isHosp
      ? ["Medicine Name", "Generic/Salt", "Manufacturer", "Category", "Pack", "Quantity", "Status", "MRP", "PTR", "PTC"]
      : ["Medicine Name", "Generic/Salt", "Category", "Pack", "Quantity", "Status", "MRP"];

    const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = items.map((it) => {
      const base = [it.name, it.generic];
      if (isHosp) base.push(it.manufacturer);
      base.push(it.category, it.pack, it.qty, it.status, it.mrp.toFixed(2));
      if (isHosp) base.push(it.ptr.toFixed(2), it.ptc.toFixed(2));
      return base.map(csvCell).join(",");
    });

    const csv = [headers.map(csvCell).join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${state.mode}-stock-demo.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function renderQrPoster() {
    const p = profile();
    const targetUrl = state.customUrl.trim() || p.demoUrl;
    if (!$("qrUrlInput").value) $("qrUrlInput").value = targetUrl;

    $("posterFrame").classList.toggle("size-a5", state.posterSize === "a5");
    $("posterStoreEn").textContent = p.storeNameEn;
    $("posterStoreHi").textContent = p.storeNameHi;
    $("posterAddr").textContent = state.lang === "hi" ? p.addressHi : p.addressEn;
    $("posterUrlDisplay").textContent = targetUrl;
    $("posterLicNo").textContent = p.licences[0].number;
    $("posterPharmReg").textContent = p.pharmacist.regNo;

    const box = $("qrCodeBox");
    box.innerHTML = "";
    if (typeof window.QRCode === "function") {
      new window.QRCode(box, {
        text: targetUrl,
        width: state.posterSize === "a5" ? 175 : 210,
        height: state.posterSize === "a5" ? 175 : 210,
        colorDark: "#074d37",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.M
      });
    } else {
      box.innerHTML = `
        <div class="qr-offline-fallback">
          <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="#0b6e4f" stroke-width="1.8" style="margin-bottom:8px">
            <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>
          </svg>
          <div><strong>Live QR Preview</strong><br/>Connect to internet to render scannable QR code for:<br/><code>${esc(targetUrl)}</code></div>
        </div>
      `;
    }
  }

  function renderAll() {
    applyStaticI18n();
    renderHeaderAndHero();
    renderHomeCards();
    renderLicenceTab();
    renderStockTab();
    renderQrPoster();
  }

  function switchTab(tab) {
    state.tab = tab;
    document.querySelectorAll(".tab-panel").forEach((el) => {
      el.classList.toggle("active", el.id === `tab-${tab}`);
    });
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tab);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (tab === "qr") renderQrPoster();
  }

  // Event bindings
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
  });

  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-goto")));
  });

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.getAttribute("data-mode");
      state.customUrl = "";
      $("qrUrlInput").value = profile().demoUrl;
      document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      renderAll();
    });
  });

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.getAttribute("data-lang");
      document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("active", b === btn));
      renderAll();
    });
  });

  $("hideDemoBtn").addEventListener("click", () => {
    $("demoBar").classList.add("hidden");
  });

  $("stockSearch").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderStockTab();
  });

  $("categoryFilter").addEventListener("change", (e) => {
    state.categoryFilter = e.target.value;
    renderStockTab();
  });

  document.querySelectorAll("#statusChips [data-status]").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.statusFilter = chip.getAttribute("data-status");
      document.querySelectorAll("#statusChips [data-status]").forEach((c) => c.classList.toggle("active", c === chip));
      renderStockTab();
    });
  });

  $("downloadCsvBtn").addEventListener("click", exportCsv);

  $("qrUrlInput").addEventListener("input", (e) => {
    state.customUrl = e.target.value;
    renderQrPoster();
  });

  document.querySelectorAll("[data-poster-size]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.posterSize = btn.getAttribute("data-poster-size");
      document.querySelectorAll("[data-poster-size]").forEach((b) => b.classList.toggle("active", b === btn));
      renderQrPoster();
    });
  });

  $("printPosterBtn").addEventListener("click", () => {
    window.print();
  });

  // Re-render QR once CDN script finishes loading
  window.addEventListener("load", () => {
    renderQrPoster();
  });

  renderAll();
})();
