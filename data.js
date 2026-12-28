/**
 * Store Configuration File (data.js)
 * ----------------------------------
 * BUILD ONCE, REUSE FOREVER:
 * To launch a new medical store, just duplicate this folder and edit THIS file.
 * No HTML or CSS edits needed!
 *
 * IMPORTANT: Replace all DEMO values below with real owner-verified details
 * only after obtaining written agreement + pharmacist photo consent.
 */

window.STORE_PROFILES = {
  retail: {
    isDemo: true,
    mode: "retail",
    planLabelHi: "बेसिक / डोमेन प्लान (रिटेल मेडिकल स्टोर)",
    planLabelEn: "Basic / Domain Plan (Retail Medical Store)",
    storeNameEn: "Shri Ganesh Medical Store",
    storeNameHi: "श्री गणेश मेडिकल स्टोर",
    taglineEn: "Licensed Retail Chemist & Druggist — Disclosure Portal",
    taglineHi: "लाइसेंस प्राप्त रिटेल मेडिकल स्टोर — जन सूचना पोर्टल",
    demoUrl: "https://stunninghacker.github.io/medical-store-demo/",

    // Contact & Premises
    phone: "+91 98000 00000",
    whatsapp: "919800000000",
    email: "demo.store@example.com",
    addressEn: "Shop No. 12, Main Market, Sector-H, Aliganj, Lucknow, Uttar Pradesh - 226024",
    addressHi: "दुकान नं. 12, मुख्य बाज़ार, सेक्टर-एच, अलीगंज, लखनऊ, उत्तर प्रदेश - 226024",
    premisesArea: "240 sq. ft. (Ground Floor, Air-Conditioned)",
    mapUrl: "https://maps.google.com/?q=Aliganj+Lucknow+Uttar+Pradesh",
    hoursEn: "Mon – Sun: 9:00 AM – 10:00 PM",
    hoursHi: "सोमवार – रविवार: सुबह 9:00 – रात 10:00 बजे",

    // Drug Licence Details (fictional DEMO numbers)
    licenseeNameEn: "Mr. Rajesh Kumar Verma (Demo)",
    licenseeNameHi: "श्री राजेश कुमार वर्मा (डेमो)",
    licenseeAddressEn: "House No. 45, Vikas Nagar, Lucknow, UP - 226022",
    licenseeAddressHi: "मकान नं. 45, विकास नगर, लखनऊ, उ.प्र. - 226022",
    licences: [
      {
        form: "Form 20 (Retail)",
        formHi: "फॉर्म 20 (फुटकर बिक्री)",
        number: "DEMO-UP-LKO-20-001234",
        validTill: "31 Dec 2029",
        authority: "Assistant Commissioner (Drugs), Lucknow Division"
      },
      {
        form: "Form 21 (Biologicals)",
        formHi: "फॉर्म 21 (बायोलॉजिकल दवाएं)",
        number: "DEMO-UP-LKO-21-001235",
        validTill: "31 Dec 2029",
        authority: "Assistant Commissioner (Drugs), Lucknow Division"
      }
    ],

    // Qualified Registered Pharmacist Details (fictional DEMO)
    pharmacist: {
      nameEn: "Mr. Amit Sharma (Demo)",
      nameHi: "श्री अमित शर्मा (डेमो)",
      qualification: "D.Pharm (Diploma in Pharmacy)",
      regNo: "DEMO-UPPC-84219",
      councilEn: "Uttar Pradesh Pharmacy Council",
      councilHi: "उत्तर प्रदेश फार्मेसी काउंसिल",
      dutyHoursEn: "Mon – Sat: 9:30 AM – 8:30 PM",
      dutyHoursHi: "सोम – शनि: सुबह 9:30 – रात 8:30 बजे",
      photoUrl: "" // Put real photo path like "./assets/pharmacist.jpg" (with written consent)
    },

    // Weekly Stock Metadata
    stockMeta: {
      lastUpdatedEn: "28 Dec 2026 (Monday, 10:30 AM)",
      lastUpdatedHi: "28 दिसंबर 2026 (सोमवार, सुबह 10:30 बजे)",
      updateScheduleEn: "Every Monday",
      updateScheduleHi: "हर सोमवार",
      nextUpdateEn: "04 Jan 2027",
      nextUpdateHi: "04 जनवरी 2027"
    },

    // Sample Medicines (No Schedule X / narcotics listed)
    stock: [
      { name: "Dolo 650 Tablet", generic: "Paracetamol 650mg", manufacturer: "Micro Labs Ltd.", category: "Tablet", pack: "Strip of 15", qty: 84, status: "in_stock", mrp: 34.00, ptr: 24.50, ptc: 34.00 },
      { name: "Pan 40 Tablet", generic: "Pantoprazole 40mg", manufacturer: "Alkem Laboratories", category: "Tablet", pack: "Strip of 15", qty: 46, status: "in_stock", mrp: 165.00, ptr: 112.00, ptc: 165.00 },
      { name: "Augmentin 625 Duo", generic: "Amoxycillin 500mg + Clavulanic Acid 125mg", manufacturer: "GSK Pharma", category: "Tablet", pack: "Strip of 10", qty: 18, status: "in_stock", mrp: 223.50, ptr: 168.00, ptc: 223.50 },
      { name: "Azithral 500 Tablet", generic: "Azithromycin 500mg", manufacturer: "Alembic Pharma", category: "Tablet", pack: "Strip of 5", qty: 22, status: "in_stock", mrp: 132.00, ptr: 92.40, ptc: 132.00 },
      { name: "Glycomet 500 SR", generic: "Metformin 500mg SR", manufacturer: "USV Pvt. Ltd.", category: "Tablet", pack: "Strip of 20", qty: 35, status: "in_stock", mrp: 48.00, ptr: 33.60, ptc: 48.00 },
      { name: "Allegra 120 Tablet", generic: "Fexofenadine 120mg", manufacturer: "Sanofi India", category: "Tablet", pack: "Strip of 10", qty: 6, status: "low_stock", mrp: 215.00, ptr: 154.00, ptc: 215.00 },
      { name: "Electral Powder ORS", generic: "Oral Rehydration Salts (WHO)", manufacturer: "FDC Limited", category: "General", pack: "21.8g Sachet", qty: 110, status: "in_stock", mrp: 23.00, ptr: 15.80, ptc: 23.00 },
      { name: "Benadryl Cough Syrup", generic: "Diphenhydramine + Ammonium Chloride", manufacturer: "Johnson & Johnson", category: "Syrup", pack: "150ml Bottle", qty: 14, status: "in_stock", mrp: 149.00, ptr: 108.00, ptc: 149.00 },
      { name: "Atorva 10 Tablet", generic: "Atorvastatin 10mg", manufacturer: "Zydus Cadila", category: "Tablet", pack: "Strip of 15", qty: 28, status: "in_stock", mrp: 112.00, ptr: 78.00, ptc: 112.00 },
      { name: "Shelcal 500 Tablet", generic: "Calcium Carbonate + Vitamin D3", manufacturer: "Torrent Pharma", category: "Tablet", pack: "Strip of 15", qty: 5, status: "low_stock", mrp: 144.00, ptr: 101.00, ptc: 144.00 },
      { name: "Omez 20 Capsule", generic: "Omeprazole 20mg", manufacturer: "Dr. Reddy's Labs", category: "Tablet", pack: "Strip of 20", qty: 40, status: "in_stock", mrp: 64.00, ptr: 44.80, ptc: 64.00 },
      { name: "Betadine Solution 10%", generic: "Povidone-Iodine 10%", manufacturer: "Win-Medicare", category: "General", pack: "100ml Bottle", qty: 0, status: "out_of_stock", mrp: 128.00, ptr: 92.00, ptc: 128.00 },
      { name: "Zincovit Syrup", generic: "Multivitamin + Multimineral", manufacturer: "Apex Laboratories", category: "Syrup", pack: "200ml Bottle", qty: 19, status: "in_stock", mrp: 162.00, ptr: 115.00, ptc: 162.00 },
      { name: "Combiflam Tablet", generic: "Ibuprofen 400mg + Paracetamol 325mg", manufacturer: "Sanofi India", category: "Tablet", pack: "Strip of 20", qty: 52, status: "in_stock", mrp: 45.00, ptr: 31.50, ptc: 45.00 },
      { name: "Cetzine 10 Tablet", generic: "Cetirizine 10mg", manufacturer: "GSK Pharma", category: "Tablet", pack: "Strip of 10", qty: 64, status: "in_stock", mrp: 22.00, ptr: 14.00, ptc: 22.00 }
    ]
  },

  hospital: {
    isDemo: true,
    mode: "hospital",
    planLabelHi: "हॉस्पिटल प्लान (इन-पेशेंट फार्मेसी — PTR / PTC रेट सहित)",
    planLabelEn: "Hospital Plan (In-Patient Pharmacy — with PTR / PTC Prices)",
    storeNameEn: "Arogya Care Hospital Pharmacy",
    storeNameHi: "आरोग्य केयर हॉस्पिटल फार्मेसी",
    taglineEn: "In-Patient Pharmacy — Transparent Manufacturer, Generic, PTR & PTC Disclosure",
    taglineHi: "अस्पताल फार्मेसी — निर्माता, जेनेरिक, खरीद मूल्य (PTR) व बिक्री मूल्य (PTC) सूची",
    demoUrl: "https://stunninghacker.github.io/medical-store-demo/",

    phone: "+91 98000 11111",
    whatsapp: "919800011111",
    email: "hospital.pharmacy.demo@example.com",
    addressEn: "Ground Floor, Arogya Care Hospital Campus, Indira Nagar, Lucknow, UP - 226016",
    addressHi: "भूतल, आरोग्य केयर हॉस्पिटल परिसर, इंदिरा नगर, लखनऊ, उत्तर प्रदेश - 226016",
    premisesArea: "680 sq. ft. (Cold Chain & In-Patient Dispensing Unit)",
    mapUrl: "https://maps.google.com/?q=Indira+Nagar+Lucknow+Uttar+Pradesh",
    hoursEn: "Open 24 Hours (All Days)",
    hoursHi: "24 घंटे खुला (सभी दिन)",

    licenseeNameEn: "Arogya Care Medical Trust (Demo)",
    licenseeNameHi: "आरोग्य केयर मेडिकल ट्रस्ट (डेमो)",
    licenseeAddressEn: "Block B, Sector 14, Indira Nagar, Lucknow, UP - 226016",
    licenseeAddressHi: "ब्लॉक बी, सेक्टर 14, इंदिरा नगर, लखनऊ, उ.प्र. - 226016",
    licences: [
      {
        form: "Form 20 (Retail / Hospital)",
        formHi: "फॉर्म 20 (हॉस्पिटल रिटेल)",
        number: "DEMO-UP-LKO-20-009876",
        validTill: "30 Jun 2030",
        authority: "Assistant Commissioner (Drugs), Lucknow Division"
      },
      {
        form: "Form 21 (Biologicals & Cold Chain)",
        formHi: "फॉर्म 21 (बायोलॉजिकल एवं कोल्ड चेन)",
        number: "DEMO-UP-LKO-21-009877",
        validTill: "30 Jun 2030",
        authority: "Assistant Commissioner (Drugs), Lucknow Division"
      }
    ],

    pharmacist: {
      nameEn: "Ms. Neha Tiwari (Demo)",
      nameHi: "सुश्री नेहा तिवारी (डेमो)",
      qualification: "B.Pharm (Bachelor of Pharmacy)",
      regNo: "DEMO-UPPC-91452",
      councilEn: "Uttar Pradesh Pharmacy Council",
      councilHi: "उत्तर प्रदेश फार्मेसी काउंसिल",
      dutyHoursEn: "Rotating 24×7 Duty (Lead: 8:00 AM – 4:00 PM)",
      dutyHoursHi: "24×7 शिफ्ट ड्यूटी (प्रमुख: सुबह 8:00 – शाम 4:00 बजे)",
      photoUrl: ""
    },

    stockMeta: {
      lastUpdatedEn: "28 Dec 2026 (Monday, 09:00 AM)",
      lastUpdatedHi: "28 दिसंबर 2026 (सोमवार, सुबह 09:00 बजे)",
      updateScheduleEn: "Every Monday",
      updateScheduleHi: "हर सोमवार",
      nextUpdateEn: "04 Jan 2027",
      nextUpdateHi: "04 जनवरी 2027"
    },

    stock: [
      { name: "Monocef 1g Injection", generic: "Ceftriaxone 1g", manufacturer: "Aristo Pharmaceuticals", category: "Injection", pack: "1 Vial + WFI", qty: 120, status: "in_stock", mrp: 68.40, ptr: 24.10, ptc: 58.00 },
      { name: "Pantocid IV 40mg", generic: "Pantoprazole 40mg IV", manufacturer: "Sun Pharma", category: "Injection", pack: "1 Vial", qty: 95, status: "in_stock", mrp: 54.00, ptr: 19.50, ptc: 48.00 },
      { name: "RL 500ml IV Fluid", generic: "Ringer's Lactate Solution", manufacturer: "Otsuka Pharma", category: "Injection", pack: "500ml Bottle", qty: 240, status: "in_stock", mrp: 42.00, ptr: 17.80, ptc: 36.00 },
      { name: "NS 500ml IV Fluid", generic: "Sodium Chloride 0.9%", manufacturer: "Fresenius Kabi", category: "Injection", pack: "500ml Bottle", qty: 310, status: "in_stock", mrp: 36.00, ptr: 15.20, ptc: 30.00 },
      { name: "Pipzo 4.5g Injection", generic: "Piperacillin + Tazobactam 4.5g", manufacturer: "Alkem Laboratories", category: "Injection", pack: "1 Vial", qty: 14, status: "low_stock", mrp: 432.00, ptr: 138.00, ptc: 295.00 },
      { name: "Human Actrapid 40 IU", generic: "Human Regular Insulin", manufacturer: "Novo Nordisk", category: "Injection", pack: "10ml Vial (2-8°C)", qty: 18, status: "in_stock", mrp: 178.00, ptr: 128.50, ptc: 165.00 },
      { name: "Dolo 650 Tablet", generic: "Paracetamol 650mg", manufacturer: "Micro Labs Ltd.", category: "Tablet", pack: "Strip of 15", qty: 210, status: "in_stock", mrp: 34.00, ptr: 21.00, ptc: 30.00 },
      { name: "Augmentin 625 Duo", generic: "Amoxycillin + Clavulanic Acid", manufacturer: "GSK Pharma", category: "Tablet", pack: "Strip of 10", qty: 65, status: "in_stock", mrp: 223.50, ptr: 155.00, ptc: 205.00 },
      { name: "Ondem 4mg Injection", generic: "Ondansetron 4mg/2ml", manufacturer: "Alkem Laboratories", category: "Injection", pack: "2ml Ampoule", qty: 160, status: "in_stock", mrp: 14.50, ptr: 5.40, ptc: 12.00 },
      { name: "Meronem 1g Injection", generic: "Meropenem 1g", manufacturer: "AstraZeneca", category: "Injection", pack: "1 Vial", qty: 0, status: "out_of_stock", mrp: 1890.00, ptr: 640.00, ptc: 1250.00 },
      { name: "Electral Powder ORS", generic: "Oral Rehydration Salts", manufacturer: "FDC Limited", category: "General", pack: "21.8g Sachet", qty: 180, status: "in_stock", mrp: 23.00, ptr: 14.90, ptc: 21.00 },
      { name: "Azithral 500 Tablet", generic: "Azithromycin 500mg", manufacturer: "Alembic Pharma", category: "Tablet", pack: "Strip of 5", qty: 48, status: "in_stock", mrp: 132.00, ptr: 86.00, ptc: 118.00 }
    ]
  }
};
