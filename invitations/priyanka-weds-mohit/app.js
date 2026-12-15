/* =========================================================
   KAMAL — INTERACTIVE WEDDING INVITATION ENGINE
   Tap-the-water boat drift, gold scratch-off cards,
   scroll-blooming lotuses, bilingual EN/HI, countdown,
   .ics calendar export, Web Audio chime & WhatsApp RSVP
   ========================================================= */

(function () {
  "use strict";

  // Prevent browser from restoring bottom/footer scroll while gate is locked
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  window.scrollTo(0, 0);
  window.addEventListener("pageshow", () => {
    if (document.body.classList.contains("gate-locked")) {
      window.scrollTo(0, 0);
    }
  });

  // ---------------------------------------------------------
  // 1. BILINGUAL DICTIONARY (English & Devanagari Hindi)
  // ---------------------------------------------------------
  const I18N = {
    en: {
      "gate.invited": "You're invited",
      "gate.sub": "TO A WEDDING<br>IN INDORE, MADHYA PRADESH",
      "gate.tap": "Tap the water",
      "hero.welcome": "॥ Shri Bhadwa Bhairuji ॥ · ॥ Shri Ganeshaya Namah ॥<br>॥ Shri Magi Mataji ॥",
      "hero.city": "02 · 02 · 2027 · INDORE",
      "hero.scroll": "Scroll down",
      "couple.brideFirst": "Priyanka",
      "couple.groomFirst": "Mohit",
      "couple.brideFull": "Sau. Ka. Priyanka",
      "couple.groomFull": "Chi. Mohit",
      "date.title": "The Date",
      "date.scratchHint": "Scratch to reveal the date",
      "date.dayVal": "02",
      "date.monthVal": "February",
      "date.yearVal": "2027",
      "date.dayLabel": "DAY",
      "date.monthLabel": "MONTH",
      "date.yearLabel": "YEAR",
      "date.summaryTime": "Mangalwar (Tuesday), 10:00 am Shubh Lagn · 7:00 pm Aashirwad Samaroh",
      "date.summaryPlace": "Magh Krishna Ekadashi · Sajan Prabha Garden, Indore (M.P.)",
      "common.addToCalendar": "Add to calendar",
      "formal.invocation": "॥ श्री गणेशाय नमः ॥",
      "formal.lead": "Aatmiya Swajan,<br>Kuldevta Shri Bhadwa Bhairu Ji evam Kuldevi ki asim anukampa se hamare yahan shubh avsar aaya hai",
      "formal.brideGrandLabel": "SUPAUTRI",
      "formal.brideGrand": "Late Smt. Leela Ji – Late Shri Nanalalji Joshi",
      "formal.daughterOf": "SUPUTRI",
      "formal.brideParents": "Smt. Kamla Ji – Jagdish Joshi (Gram - Sakroda)",
      "formal.with": "sang",
      "formal.groomGrandLabel": "SUPAUTRA",
      "formal.groomGrand": "Late Smt. Dropati Ji – Mohanlal Ji Dave",
      "formal.sonOf": "SUPUTRA",
      "formal.groomParents": "Smt. Neeta Ji – Gopal Ji Dave (Gram - Brahman Tukda)",
      "formal.note": "ke parinay prasang ki sumadhur bela par padharkar navyugal ko aashirwad pradan kar hamein anugrahit karein.",
      "formal.vineet": "Vineet: Kishanlal Ji Joshi · Jagdish Joshi",
      "events.title": "The celebrations",
      "events.kshetrapalDay": "RAVIVAR, 31 JAN",
      "events.kshetrapalTime": "Pratah 10:00 am",
      "events.kshetrapalName": "Shri Kshetrapal Pujan",
      "events.kshetrapalPlace": "Nij Nivas – Jail Road",
      "events.sagaiDay": "SOMVAR, 01 FEB",
      "events.sagaiTime": "Pratah 9:00 am",
      "events.sagaiName": "Sagai",
      "events.sagaiPlace": "Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.)",
      "events.ganeshDay": "SOMVAR, 01 FEB",
      "events.ganeshTime": "Sayam 3:00 pm",
      "events.ganeshName": "Shri Ganesh Pujan &amp; Bada Kalash",
      "events.ganeshPlace": "Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.)",
      "events.mandapDay": "SOMVAR, 01 FEB",
      "events.mandapTime": "Sayam 5:00 pm",
      "events.mandapName": "Mandap",
      "events.mandapPlace": "Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.)",
      "events.lagnDay": "MANGALWAR, 02 FEB",
      "events.lagnTime": "Pratah 10:00 am",
      "events.lagnName": "Shubh Lagn",
      "events.lagnPlace": "Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.)",
      "events.weddingDay": "MANGALWAR, 02 FEB",
      "events.weddingTime": "Shaam 7:00 pm se aapke aagman tak",
      "events.weddingName": "Aashirwad Samaroh &amp; Swaruchibhoj",
      "events.weddingPlace": "Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.)",
      "events.samdhiTitle": "BARAAT AAGMAN",
      "events.samdhiText": "Byai Ji Sa. Shri Gopal Ji Dave (Brahman Tukda) walon ke yahan se di. 2 February 2027, Mangalwar ko pratah 9:30 baje Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.) par aavegi.",
      "countdown.title": "The celebration begins",
      "countdown.days": "Days",
      "countdown.hours": "Hours",
      "countdown.minutes": "Minutes",
      "countdown.seconds": "Seconds",
      "countdown.sub": "until Shri Kshetrapal Pujan, on Sunday, 31 January 2027",
      "location.title": "Shubhsthal",
      "location.city": "INDORE, MADHYA PRADESH",
      "location.venue": "Sajan Prabha Garden",
      "location.address": "Vijay Nagar Square, Indore (M.P.)",
      "location.showMap": "Show the map",
      "location.openMaps": "OPEN IN GOOGLE MAPS",
      "families.title": "Our Families",
      "families.vineetTitle": "VINEET",
      "families.vineetNames": "Kishanlal Ji Joshi<br>Jagdish Joshi",
      "families.darshanTitle": "DARSHANABHILASHI &amp; SNEHIJAN",
      "families.darshanNames": "Mukeshji, Lalitji, Shivprakashji Joshi<br>Smt. Sonu Late Devendra Ji Joshi<br>Abhishek – Sau. Rinku<br>Yudhishthir (Naveen) – Sau. Samiksha",
      "families.manuhaarTitle": "BAL MANUHAR",
      "families.manuhaarNames": "<strong>Aaryav</strong><br><em>\"Is patrika ko pratyaksh nimantran mankar sabhi karyakram mein avashya padharein\"</em>",
      "firms.title": "Pratishthan",
      "firms.firm1Name": "JAGDISH SWEETS",
      "firms.firm1Addr": "Jail Road",
      "firms.firm2Name": "MAHADEV RESTAURANT",
      "firms.firm2Addr": "Jail Road",
      "firms.shubhKicker": "SAMPARK / SHUBHSTHAL",
      "firms.shubhNames": "Naveen Joshi",
      "firms.shubhAddr": "Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.)",
      "rsvp.title": "Will you join us?",
      "rsvp.sub": "Please let us know how many of you are joining each celebration in Indore.",
      "rsvp.nameLabel": "YOUR NAME",
      "rsvp.namePlaceholder": "e.g. Rajesh Joshi",
      "rsvp.kshetrapalDate": "Sun, 31 Jan · 10:00 am",
      "rsvp.sagaiDate": "Mon, 01 Feb · 9:00 am",
      "rsvp.ganeshDate": "Mon, 01 Feb · 3:00 pm",
      "rsvp.mandapDate": "Mon, 01 Feb · 5:00 pm",
      "rsvp.lagnDate": "Tue, 02 Feb · 10:00 am",
      "rsvp.weddingDate": "Tue, 02 Feb · 7:00 pm onwards",
      "rsvp.sendBtn": "SEND ON WHATSAPP",
      "rsvp.helper": "This opens WhatsApp with your reply written out. Nothing is sent until you press send.",
      "footer.awaiting": "AWAITING YOUR GRACIOUS PRESENCE",
      "footer.host": "Kishanlal Ji Joshi &amp; Jagdish Joshi",
      "footer.couple": "Priyanka &amp; Mohit",
    },
    hi: {
      "gate.invited": "सादर आमंत्रण",
      "gate.sub": "इन्दौर, मध्य प्रदेश में<br>शुभ विवाह समारोह",
      "gate.tap": "जल को स्पर्श करें",
      "hero.welcome": "॥ श्री भादवा भैरूजी ॥ · ॥ श्री गणेशाय नमः ॥<br>॥ श्री मागी माताजी ॥",
      "hero.city": "०२ · ०२ · २०२७ · इन्दौर",
      "hero.scroll": "नीचे स्क्रॉल करें",
      "couple.brideFirst": "प्रियंका",
      "couple.groomFirst": "मोहित",
      "couple.brideFull": "सौ. कां. प्रियंका",
      "couple.groomFull": "चि. मोहित",
      "date.title": "शुभ तिथि",
      "date.scratchHint": "तिथि देखने के लिए स्क्रैच करें",
      "date.dayVal": "०२",
      "date.monthVal": "फरवरी",
      "date.yearVal": "२०२७",
      "date.dayLabel": "दिन",
      "date.monthLabel": "माह",
      "date.yearLabel": "वर्ष",
      "date.summaryTime": "मंगलवार, प्रातः १०:०० बजे शुभ लग्न · शाम ७:०० बजे आशीर्वाद समारोह",
      "date.summaryPlace": "माघ कृष्ण एकादशी · सजन प्रभा गार्डन, इन्दौर (म.प्र.)",
      "common.addToCalendar": "कैलेंडर में जोड़ें",
      "formal.invocation": "॥ श्री गणेशाय नमः ॥",
      "formal.lead": "आत्मीय स्वजन,<br>कुलदेवता श्री भादवा भैरू जी एवं कुलदेवी की असीम अनुकम्पा से हमारे यहाँ शुभ अवसर आया है",
      "formal.brideGrandLabel": "सुपौत्री",
      "formal.brideGrand": "स्मृतिशेष श्रीमती लीला जी – स्व. श्री नानलालजी जोशी",
      "formal.daughterOf": "सुपुत्री",
      "formal.brideParents": "श्रीमती कमला जी – जगदीश जोशी (ग्राम - साकरोदा)",
      "formal.with": "संग",
      "formal.groomGrandLabel": "सुपौत्र",
      "formal.groomGrand": "स्मृतिशेष द्रोपती जी – मोहनलाल जी दवे",
      "formal.sonOf": "सुपुत्र",
      "formal.groomParents": "श्रीमती नीता जी – गोपाल जी दवे (ग्राम - ब्राह्मण टुकड़ा)",
      "formal.note": "के परिणय प्रसंग की सुमधुर बेला पर पधारकर नवयुगल को आशीर्वाद प्रदान कर हमें अनुग्रहित करें।",
      "formal.vineet": "विनीत: किशनलाल जी जोशी · जगदीश जोशी",
      "events.title": "शगुन के मधुर पल",
      "events.kshetrapalDay": "रविवार, ३१ जनवरी",
      "events.kshetrapalTime": "प्रातः १०:०० बजे",
      "events.kshetrapalName": "श्री क्षेत्रपाल पूजन",
      "events.kshetrapalPlace": "निज निवास – जेल रोड़",
      "events.sagaiDay": "सोमवार, ०१ फरवरी",
      "events.sagaiTime": "प्रातः ९:०० बजे",
      "events.sagaiName": "सगाई",
      "events.sagaiPlace": "सजन प्रभा गार्डन, विजय नगर चौराहा, इन्दौर (म.प्र.)",
      "events.ganeshDay": "सोमवार, ०१ फरवरी",
      "events.ganeshTime": "सायं ३:०० बजे",
      "events.ganeshName": "श्री गणेश पूजन एवं बड़ा कलश",
      "events.ganeshPlace": "सजन प्रभा गार्डन, विजय नगर चौराहा, इन्दौर (म.प्र.)",
      "events.mandapDay": "सोमवार, ०१ फरवरी",
      "events.mandapTime": "सायं ५:०० बजे",
      "events.mandapName": "मण्डप",
      "events.mandapPlace": "सजन प्रभा गार्डन, विजय नगर चौराहा, इन्दौर (म.प्र.)",
      "events.lagnDay": "मंगलवार, ०२ फरवरी",
      "events.lagnTime": "प्रातः १०:०० बजे",
      "events.lagnName": "शुभ लग्न",
      "events.lagnPlace": "सजन प्रभा गार्डन, विजय नगर चौराहा, इन्दौर (म.प्र.)",
      "events.weddingDay": "मंगलवार, ०२ फरवरी",
      "events.weddingTime": "शाम ७:०० बजे से आपके आगमन तक",
      "events.weddingName": "आशीर्वाद समारोह एवं स्वरुचिभोज",
      "events.weddingPlace": "सजन प्रभा गार्डन, विजय नगर चौराहा, इन्दौर (म.प्र.)",
      "events.samdhiTitle": "बारात आगमन",
      "events.samdhiText": "ब्याई जी सा. श्री गोपाल जी दवे (ब्राह्मण टुकड़ा) वालों के यहाँ से दि. २ फरवरी २०२७, मंगलवार को प्रातः ९:३० बजे सजन प्रभा गार्डन, विजय नगर चौराहा, इन्दौर (म.प्र.) पर आवेगी।",
      "countdown.title": "उत्सव का शुभारंभ",
      "countdown.days": "दिन",
      "countdown.hours": "घंटे",
      "countdown.minutes": "मिनट",
      "countdown.seconds": "सेकंड",
      "countdown.sub": "श्री क्षेत्रपाल पूजन तक — रविवार, ३१ जनवरी २०२७",
      "location.title": "कार्यक्रम स्थल",
      "location.city": "इन्दौर, मध्य प्रदेश",
      "location.venue": "सजन प्रभा गार्डन",
      "location.address": "विजय नगर चौराहा, इन्दौर (म.प्र.)",
      "location.showMap": "मानचित्र देखें",
      "location.openMaps": "गूगल मैप्स में खोलें",
      "families.title": "हमारे परिवार",
      "families.vineetTitle": "विनीत",
      "families.vineetNames": "किशनलाल जी जोशी<br>जगदीश जोशी",
      "families.darshanTitle": "दर्शनाभिलाषी एवं स्नेहीजन",
      "families.darshanNames": "मुकेशजी, ललितजी, शिवप्रकाशजी जोशी<br>श्रीमती सोनु स्व. देवेन्द्र जी जोशी<br>अभिषेक – सौ. रिंकु<br>युधिष्ठीर (नवीन) – सौ. समीक्षा",
      "families.manuhaarTitle": "बाल मनुहार",
      "families.manuhaarNames": "<strong>आर्यव</strong><br><em>\"इस पत्रिका को प्रत्यक्ष निमंत्रण मानकर सभी कार्यक्रम में अवश्य पधारें\"</em>",
      "firms.title": "प्रतिष्ठान",
      "firms.firm1Name": "जगदीश स्वीट्स",
      "firms.firm1Addr": "जेल रोड़",
      "firms.firm2Name": "महादेव रेस्टोरेंट",
      "firms.firm2Addr": "जेल रोड़",
      "firms.shubhKicker": "सम्पर्क / शुभस्थल",
      "firms.shubhNames": "नवीन जोशी",
      "firms.shubhAddr": "सजन प्रभा गार्डन, विजय नगर चौराहा, इन्दौर (म.प्र.)",
      "rsvp.title": "क्या आप पधारेंगे?",
      "rsvp.sub": "कृपया बताएं कि इन्दौर में प्रत्येक समारोह में कितने सदस्य पधार रहे हैं।",
      "rsvp.nameLabel": "आपका नाम",
      "rsvp.namePlaceholder": "जैसे: राजेश जोशी",
      "rsvp.kshetrapalDate": "रविवार, ३१ जनवरी · प्रातः १०:०० बजे",
      "rsvp.sagaiDate": "सोमवार, ०१ फरवरी · प्रातः ९:०० बजे",
      "rsvp.ganeshDate": "सोमवार, ०१ फरवरी · सायं ३:०० बजे",
      "rsvp.mandapDate": "सोमवार, ०१ फरवरी · सायं ५:०० बजे",
      "rsvp.lagnDate": "मंगलवार, ०२ फरवरी · प्रातः १०:०० बजे",
      "rsvp.weddingDate": "मंगलवार, ०२ फरवरी · शाम ७:०० बजे से",
      "rsvp.sendBtn": "व्हाट्सएप पर भेजें",
      "rsvp.helper": "यह आपके संदेश के साथ व्हाट्सएप खोलेगा। जब तक आप सेंड न दबाएं, कुछ नहीं भेजा जाएगा।",
      "footer.awaiting": "आपके शुभ आगमन की प्रतीक्षा में",
      "footer.host": "किशनलाल जी जोशी एवं जगदीश जोशी",
      "footer.couple": "प्रियंका एवं मोहित",
    },
  };

  let currentLang = "en";

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang] || I18N.en;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.textContent = lang === "en" ? "हिं" : "En";
    }
  }

  // ---------------------------------------------------------
  // 2. ROYAL INDIAN WEDDING BACKGROUND MUSIC (Lush Santoor + Flute + Tanpura)
  //    Also auto-uses `assets/wedding-song.mp3` if present!
  // ---------------------------------------------------------
  const AmbientAudio = (function () {
    let ctx = null;
    let masterGain = null;
    let delayNode = null;
    let feedbackGain = null;
    let droneNodes = [];
    let playing = false;
    let timerId = null;
    let customAudio = null;
    let usingCustomFile = false;

    // Romantic Raag Yaman / Royal Udaipur Wedding Melody (Hz)
    // Scale: C4 D4 E4 F#4 G4 A4 B4 C5 D5 E5
    const MELODY = [
      { f: 329.63, d: 1.2, t: 900 },  // Ga
      { f: 369.99, d: 1.4, t: 900 },  // Ma#
      { f: 392.00, d: 1.8, t: 1100 }, // Pa
      { f: 493.88, d: 1.6, t: 950 },  // Ni
      { f: 440.00, d: 1.4, t: 850 },  // Dha
      { f: 392.00, d: 2.0, t: 1200 }, // Pa
      { f: 369.99, d: 1.3, t: 850 },  // Ma#
      { f: 329.63, d: 1.6, t: 950 },  // Ga
      { f: 293.66, d: 1.8, t: 1100 }, // Re
      { f: 329.63, d: 1.4, t: 900 },  // Ga
      { f: 392.00, d: 1.5, t: 900 },  // Pa
      { f: 523.25, d: 2.2, t: 1300 }, // Sa'
      { f: 493.88, d: 1.5, t: 900 },  // Ni
      { f: 440.00, d: 1.4, t: 850 },  // Dha
      { f: 392.00, d: 1.6, t: 950 },  // Pa
      { f: 329.63, d: 2.2, t: 1300 }, // Ga
    ];
    const CHORDS = [
      [130.81, 196.00, 261.63], // C5 / Sa-Pa-Sa
      [146.83, 220.00, 293.66], // D5
      [164.81, 246.94, 329.63], // Em
      [196.00, 246.94, 293.66], // G
    ];
    let step = 0;

    function initWebAudio() {
      if (ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      ctx = new AudioCtx();

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      // Warm concert-hall echo/reverb feedback loop
      delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = 0.36;
      feedbackGain = ctx.createGain();
      feedbackGain.gain.value = 0.34;
      const wetFilter = ctx.createBiquadFilter();
      wetFilter.type = "lowpass";
      wetFilter.frequency.value = 2100;

      delayNode.connect(wetFilter);
      wetFilter.connect(feedbackGain);
      feedbackGain.connect(delayNode);
      wetFilter.connect(masterGain);

      masterGain.connect(ctx.destination);
    }

    function startTanpuraDrone() {
      if (!ctx || droneNodes.length) return;
      // Soft continuous warm tanpura Sa (C3) + Pa (G3)
      [130.81, 196.0].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.value = freq;
        filter.type = "lowpass";
        filter.frequency.value = idx === 0 ? 340 : 480;
        gain.gain.value = idx === 0 ? 0.028 : 0.018;
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        osc.start();
        droneNodes.push({ osc, gain });
      });
    }

    function playSantoor(freq, duration = 2.4, vol = 0.11) {
      if (!ctx || !playing) return;
      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      // Santoor shimmering double-string detune
      osc1.type = "triangle";
      osc2.type = "sine";
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2.003, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(3200, now);
      filter.frequency.exponentialRampToValueAtTime(900, now + duration);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      gain.connect(delayNode);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.08);
      osc2.stop(now + duration + 0.08);
    }

    function playBansuriBreath(freq, duration = 1.9, vol = 0.06) {
      if (!ctx || !playing) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      // Gentle expressive bansuri vibrato
      lfo.frequency.value = 5.2;
      lfoGain.gain.value = 2.6;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.28);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(masterGain);
      gain.connect(delayNode);

      osc.start(now);
      lfo.start(now);
      osc.stop(now + duration + 0.08);
      lfo.stop(now + duration + 0.08);
    }

    function playWarmChord(notes) {
      if (!ctx || !playing) return;
      notes.forEach((f, idx) => {
        setTimeout(() => {
          if (playing) playSantoor(f, 3.2, 0.045);
        }, idx * 110);
      });
    }

    function startSynth() {
      initWebAudio();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      startTanpuraDrone();
      playing = true;
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.65, ctx.currentTime + 1.0);

      function tick() {
        if (!playing) return;
        const n = MELODY[step % MELODY.length];
        playSantoor(n.f, n.d + 1.1, 0.105);
        if (step % 2 === 0) {
          playBansuriBreath(n.f * 2, n.d + 0.7, 0.048);
        }
        if (step % 4 === 0) {
          const chord = CHORDS[Math.floor(step / 4) % CHORDS.length];
          playWarmChord(chord);
        }
        step++;
        timerId = setTimeout(tick, n.t);
      }
      if (!timerId) tick();
      updateAudioUI();
    }

    function start() {
      if (!customAudio) {
        const audio = new Audio("assets/wedding-song.mp3");
        audio.loop = true;
        audio.volume = 0.65;
        audio.preload = "auto";
        customAudio = audio;
      }
      usingCustomFile = true;
      playing = true;
      customAudio.play().catch(() => {
        usingCustomFile = false;
        startSynth();
      });
      updateAudioUI();
    }

    function pause() {
      playing = false;
      if (usingCustomFile && customAudio) {
        customAudio.pause();
      }
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
      if (ctx && masterGain) {
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
      }
      updateAudioUI();
    }

    function toggle() {
      if (playing) pause();
      else start();
    }

    function updateAudioUI() {
      const btn = document.getElementById("audioToggleBtn");
      if (!btn) return;
      const pauseIcon = btn.querySelector(".audio-icon-pause");
      const playIcon = btn.querySelector(".audio-icon-play");
      if (pauseIcon && playIcon) {
        pauseIcon.hidden = !playing;
        playIcon.hidden = playing;
      }
    }

    return { start, pause, toggle, isPlaying: () => playing };
  })();

  // ---------------------------------------------------------
  // 3. STAGE 0 -> STAGE 1: TAP THE WATER OPENING
  // ---------------------------------------------------------
  function initPondGate() {
    const hero = document.getElementById("pondHero");
    const rippleLayer = document.getElementById("rippleLayer");
    const heroReveal = document.getElementById("heroReveal");
    const floatingControls = document.getElementById("floatingControls");
    let opened = false;

    function spawnRipple(x, y) {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          const el = document.createElement("span");
          el.className = "water-ripple";
          el.style.left = `${x}px`;
          el.style.top = `${y}px`;
          rippleLayer.appendChild(el);
          setTimeout(() => el.remove(), 1750);
        }, i * 240);
      }
    }

    function openPond(clientX, clientY) {
      if (opened) return;
      opened = true;

      const rect = hero.getBoundingClientRect();
      const x = clientX ? clientX - rect.left : rect.width * 0.5;
      const y = clientY ? clientY - rect.top : rect.height * 0.62;
      spawnRipple(x, y);

      // Start boat drift & fade out gate greeting
      hero.classList.add("is-opening");
      AmbientAudio.start();

      // Gentle wake ripples along the boat's path
      setTimeout(() => spawnRipple(rect.width * 0.34, rect.height * 0.67), 700);
      setTimeout(() => spawnRipple(rect.width * 0.48, rect.height * 0.58), 1500);

      // Reveal couple names with staggered ks-wipe + unlock scrolling
      setTimeout(() => {
        hero.classList.add("is-opened");
        heroReveal.setAttribute("aria-hidden", "false");
        document.body.classList.remove("gate-locked");
        floatingControls.classList.add("is-visible");
        window.scrollTo(0, 0);
        window.dispatchEvent(new Event("scroll"));
      }, 1750);
    }

    hero.addEventListener("click", (e) => {
      if (!opened) {
        openPond(e.clientX, e.clientY);
      } else {
        // Subtle water ripple if tapping open water later
        const rect = hero.getBoundingClientRect();
        spawnRipple(e.clientX - rect.left, e.clientY - rect.top);
      }
    });
  }

  // ---------------------------------------------------------
  // 4. INTERACTIVE GOLD FOIL SCRATCH-OFF DATE CARDS
  // ---------------------------------------------------------
  function initScratchCards() {
    const cards = Array.from(document.querySelectorAll(".scratch-card"));
    const revealedNote = document.getElementById("dateRevealedNote");
    let clearedCount = 0;

    function paintGoldFoil(canvas) {
      const ctx = canvas.getContext("2d");
      const w = canvas.width;
      const h = canvas.height;

      // Diagonal metallic gold foil gradient
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0.0, "#9E7736");
      grad.addColorStop(0.24, "#D7B673");
      grad.addColorStop(0.45, "#F2DFB0");
      grad.addColorStop(0.68, "#B48A42");
      grad.addColorStop(0.86, "#DFC280");
      grad.addColorStop(1.0, "#8E682B");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Fine metallic speckles
      for (let i = 0; i < 650; i++) {
        const sx = Math.random() * w;
        const sy = Math.random() * h;
        const r = Math.random() * 1.4;
        ctx.fillStyle = Math.random() > 0.45 ? "rgba(255,250,235,0.45)" : "rgba(110,76,22,0.22)";
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Delicate rounded inner hairline border
      ctx.strokeStyle = "rgba(255, 248, 228, 0.72)";
      ctx.lineWidth = 2.4;
      const pad = 12;
      const rad = 16;
      ctx.beginPath();
      ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, rad);
      ctx.stroke();

      // Centered 4-point star ✦
      ctx.fillStyle = "rgba(255, 250, 236, 0.9)";
      const cx = w / 2;
      const cy = h / 2;
      const sr = 18;
      ctx.beginPath();
      ctx.moveTo(cx, cy - sr);
      ctx.quadraticCurveTo(cx + 3, cy - 3, cx + sr, cy);
      ctx.quadraticCurveTo(cx + 3, cy + 3, cx, cy + sr);
      ctx.quadraticCurveTo(cx - 3, cy + 3, cx - sr, cy);
      ctx.quadraticCurveTo(cx - 3, cy - 3, cx, cy - sr);
      ctx.closePath();
      ctx.fill();
    }

    cards.forEach((card) => {
      const canvas = card.querySelector(".scratch-canvas");
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      paintGoldFoil(canvas);

      let isDrawing = false;
      let isCleared = false;
      let strokes = 0;

      function getCoords(e) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        return {
          x: (e.clientX - rect.left) * scaleX,
          y: (e.clientY - rect.top) * scaleY,
        };
      }

      function scratchAt(x, y) {
        if (isCleared) return;
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 28, 0, Math.PI * 2);
        ctx.fill();
        strokes++;

        if (strokes % 6 === 0) checkProgress();
      }

      function checkProgress() {
        if (isCleared) return;
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let transparent = 0;
        const total = pixels.length / 4;
        for (let i = 3; i < pixels.length; i += 16) {
          if (pixels[i] < 128) transparent++;
        }
        const ratio = transparent / (total / 4);
        if (ratio > 0.36) {
          isCleared = true;
          card.classList.add("is-cleared");
          clearedCount++;
          if (clearedCount >= cards.length && revealedNote) {
            revealedNote.classList.add("is-visible");
          }
        }
      }

      canvas.addEventListener("pointerdown", (e) => {
        isDrawing = true;
        canvas.setPointerCapture(e.pointerId);
        const { x, y } = getCoords(e);
        scratchAt(x, y);
      });

      canvas.addEventListener("pointermove", (e) => {
        if (!isDrawing) return;
        const { x, y } = getCoords(e);
        scratchAt(x, y);
      });

      canvas.addEventListener("pointerup", () => {
        isDrawing = false;
        checkProgress();
      });

      // Double-click convenience to clear card immediately
      canvas.addEventListener("dblclick", () => {
        if (!isCleared) {
          isCleared = true;
          card.classList.add("is-cleared");
          clearedCount++;
          if (clearedCount >= cards.length && revealedNote) {
            revealedNote.classList.add("is-visible");
          }
        }
      });
    });
  }

  // ---------------------------------------------------------
  // 5. SCROLL-BLOOMING LOTUSES & DRIFTING LILY PADS
  // ---------------------------------------------------------
  function initScrollDecorations() {
    const lotusNodes = Array.from(document.querySelectorAll("[data-bloom-lotus]"));
    const stage = document.getElementById("celebrationsStage");
    const lilyTop = document.getElementById("lilyTopLeft");
    const lilyBottom = document.getElementById("lilyBottomRight");

    function update() {
      const vh = window.innerHeight || 800;

      // Scroll-blooming lotus markers (90% -> 45% viewport height)
      lotusNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const raw = (vh * 0.9 - centerY) / (vh * 0.45);
        const p = Math.max(0, Math.min(1, raw));

        const scale = 0.48 + p * 0.58;
        const rot = -20 + p * 20;
        const op = 0.65 + p * 0.35;
        node.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
        node.style.opacity = op.toFixed(2);
      });

      // Drifting lily pads horizontal parallax (±12%)
      if (stage && lilyTop && lilyBottom) {
        const sRect = stage.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (vh - sRect.top) / (vh + sRect.height)));
        const shift = (progress - 0.5) * 24; // -12% to +12%
        lilyTop.style.transform = `translateX(${shift.toFixed(1)}%) rotate(-6deg)`;
        lilyBottom.style.transform = `translateX(${(-shift).toFixed(1)}%) rotate(172deg)`;
      }
    }

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          update();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    update();
  }

  // ---------------------------------------------------------
  // 6. SCROLL REVEAL OBSERVER
  // ---------------------------------------------------------
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-inview"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  }

  // ---------------------------------------------------------
  // 7. LIVE COUNTDOWN (Target: 31 Jan 2027, 10:00 AM IST — Shri Kshetrapal Pujan)
  // ---------------------------------------------------------
  function initCountdown() {
    const targetMs = new Date("2027-01-31T10:00:00+05:30").getTime();
    const elD = document.getElementById("cdDays");
    const elH = document.getElementById("cdHours");
    const elM = document.getElementById("cdMins");
    const elS = document.getElementById("cdSecs");

    function pad(n) {
      return String(Math.max(0, n)).padStart(2, "0");
    }

    function tick() {
      const diff = Math.max(0, targetMs - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      if (elD) elD.textContent = pad(days);
      if (elH) elH.textContent = pad(hours);
      if (elM) elM.textContent = pad(mins);
      if (elS) elS.textContent = pad(secs);
    }

    tick();
    setInterval(tick, 1000);
  }

  // ---------------------------------------------------------
  // 8. ADD TO CALENDAR (.ics FILE DOWNLOAD)
  // ---------------------------------------------------------
  const CALENDAR_EVENTS = {
    kshetrapal: {
      title: "Priyanka & Mohit — Shri Kshetrapal Pujan",
      start: "20270131T043000Z", // 10:00 AM IST
      end: "20270131T073000Z",
      location: "Nij Nivas – Jail Road",
      desc: "Shri Kshetrapal Pujan (Magh Krishna Navami).",
    },
    sagai: {
      title: "Priyanka & Mohit — Sagai",
      start: "20270201T033000Z", // 9:00 AM IST
      end: "20270201T063000Z",
      location: "Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.)",
      desc: "Sagai Ceremony (Magh Krishna Dashami).",
    },
    ganesh: {
      title: "Priyanka & Mohit — Shri Ganesh Pujan & Bada Kalash",
      start: "20270201T093000Z", // 3:00 PM IST
      end: "20270201T113000Z",
      location: "Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.)",
      desc: "Shri Ganesh Pujan & Bada Kalash (Magh Krishna Dashami).",
    },
    mandap: {
      title: "Priyanka & Mohit — Mandap",
      start: "20270201T113000Z", // 5:00 PM IST
      end: "20270201T143000Z",
      location: "Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.)",
      desc: "Mandap Ceremony (Magh Krishna Dashami).",
    },
    lagn: {
      title: "Priyanka & Mohit — Shubh Lagn",
      start: "20270202T043000Z", // 10:00 AM IST
      end: "20270202T083000Z",
      location: "Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.)",
      desc: "Shubh Lagn (Magh Krishna Ekadashi).",
    },
    wedding: {
      title: "Priyanka & Mohit — Aashirwad Samaroh & Swaruchibhoj",
      start: "20270202T133000Z", // 7:00 PM IST
      end: "20270202T173000Z",
      location: "Sajan Prabha Garden, Vijay Nagar Square, Indore (M.P.)",
      desc: "Aashirwad Samaroh & Swaruchibhoj (Parinayotsav).",
    },
  };

  function downloadICS(key) {
    const ev = CALENDAR_EVENTS[key] || CALENDAR_EVENTS.wedding;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//InvCraft Media//Priyanka & Mohit Wedding//EN",
      "BEGIN:VEVENT",
      `DTSTART:${ev.start}`,
      `DTEND:${ev.end}`,
      `SUMMARY:${ev.title}`,
      `LOCATION:${ev.location}`,
      `DESCRIPTION:${ev.desc}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `priyanka-mohit-${key}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(currentLang === "hi" ? "कैलेंडर फ़ाइल डाउनलोड हो गई" : "Calendar invite downloaded");
  }

  // ---------------------------------------------------------
  // 9. INTERACTIVE MAP, SONG PLAYER & WHATSAPP RSVP
  // ---------------------------------------------------------
  function initMapAndSongAndRsvp() {
    // Stylized Map -> Live Interactive Map
    const showMapBtn = document.getElementById("showMapBtn");
    const stylizedMap = document.getElementById("stylizedMap");
    const liveMapEmbed = document.getElementById("liveMapEmbed");
    if (showMapBtn && stylizedMap && liveMapEmbed) {
      showMapBtn.addEventListener("click", () => {
        const iframe = liveMapEmbed.querySelector("iframe");
        if (iframe && iframe.dataset.src) {
          iframe.src = iframe.dataset.src;
        }
        stylizedMap.hidden = true;
        liveMapEmbed.hidden = false;
      });
    }

    // Our Song interactive player
    const songPlayBtn = document.getElementById("songPlayBtn");
    const songPrevBtn = document.getElementById("songPrevBtn");
    const songFill = document.getElementById("songProgressFill");
    const songScrubber = document.getElementById("songScrubber");
    let songPlaying = false;
    let songProgress = 36;
    let songInterval = null;

    function updateSongUI() {
      if (!songPlayBtn) return;
      const playIco = songPlayBtn.querySelector(".icon-play");
      const pauseIco = songPlayBtn.querySelector(".icon-pause");
      if (playIco && pauseIco) {
        playIco.hidden = songPlaying;
        pauseIco.hidden = !songPlaying;
      }
      if (songFill && songScrubber) {
        songFill.style.width = `${songProgress}%`;
        songScrubber.style.left = `${songProgress}%`;
      }
    }

    if (songPlayBtn) {
      songPlayBtn.addEventListener("click", () => {
        songPlaying = !songPlaying;
        if (songPlaying) {
          AmbientAudio.start();
          songInterval = setInterval(() => {
            songProgress = songProgress >= 100 ? 0 : songProgress + 0.5;
            updateSongUI();
          }, 250);
        } else {
          clearInterval(songInterval);
          AmbientAudio.pause();
        }
        updateSongUI();
      });
    }

    if (songPrevBtn) {
      songPrevBtn.addEventListener("click", () => {
        songProgress = 0;
        updateSongUI();
      });
    }

    // Calendar buttons
    document.querySelectorAll("[data-calendar]").forEach((btn) => {
      btn.addEventListener("click", () => downloadICS(btn.getAttribute("data-calendar")));
    });

    // RSVP Guest Counter Steppers
    const counts = { kshetrapal: 1, sagai: 1, ganesh: 1, mandap: 1, lagn: 1, wedding: 1 };
    document.querySelectorAll(".stepper").forEach((stepper) => {
      const fn = stepper.getAttribute("data-fn");
      const countEl = stepper.querySelector(".stepper-count");
      stepper.querySelectorAll(".stepper-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const delta = Number(btn.getAttribute("data-delta"));
          counts[fn] = Math.max(0, Math.min(15, counts[fn] + delta));
          if (countEl) countEl.textContent = String(counts[fn]);
        });
      });
    });

    // RSVP WhatsApp Submit (Direct to Naveen Joshi: +91 9200034009)
    const rsvpForm = document.getElementById("rsvpForm");
    if (rsvpForm) {
      rsvpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameInput = document.getElementById("guestName");
        const name = (nameInput?.value || "").trim() || (currentLang === "hi" ? "मेहमान" : "Guest");

        const msg = currentLang === "hi"
          ? `नमस्ते! सौ. कां. प्रियंका एवं चि. मोहित के शुभ विवाह के लिए हमारा RSVP:\nनाम: ${name}\n• श्री क्षेत्रपाल पूजन (31 जनवरी): ${counts.kshetrapal}\n• सगाई (01 फरवरी, सुबह 9 बजे): ${counts.sagai}\n• श्री गणेश पूजन एवं बड़ा कलश (01 फरवरी): ${counts.ganesh}\n• मण्डप (01 फरवरी): ${counts.mandap}\n• शुभ लग्न (02 फरवरी): ${counts.lagn}\n• आशीर्वाद समारोह एवं स्वरुचिभोज (02 फरवरी): ${counts.wedding}\nइन्दौर में जल्द मिलते हैं!`
          : `Namaste! RSVP for Sau. Ka. Priyanka & Chi. Mohit's wedding:\nName: ${name}\n• Shri Kshetrapal Pujan (Sun, 31 Jan): ${counts.kshetrapal}\n• Sagai (Mon, 01 Feb, 9:00 am): ${counts.sagai}\n• Shri Ganesh Pujan & Bada Kalash (Mon, 01 Feb): ${counts.ganesh}\n• Mandap (Mon, 01 Feb): ${counts.mandap}\n• Shubh Lagn (Tue, 02 Feb): ${counts.lagn}\n• Aashirwad Samaroh & Swaruchibhoj (Tue, 02 Feb): ${counts.wedding}\nLooking forward to celebrating together in Indore!`;

        const waUrl = `https://wa.me/919200034009?text=${encodeURIComponent(msg)}`;
        showToast(currentLang === "hi" ? "व्हाट्सएप खुल रहा है..." : "Opening WhatsApp with your RSVP...");
        window.open(waUrl, "_blank", "noopener,noreferrer");
      });
    }

    // Floating Language & Audio Controls
    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "en" ? "hi" : "en");
      });
    }

    const audioBtn = document.getElementById("audioToggleBtn");
    if (audioBtn) {
      audioBtn.addEventListener("click", () => AmbientAudio.toggle());
    }
  }

  // Toast helper
  let toastTimeout = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-shown");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove("is-shown"), 2600);
  }

  // ---------------------------------------------------------
  // BOOTSTRAP
  // ---------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    if (window.KamalArtwork) {
      window.KamalArtwork.mountAllArtwork();
    }
    applyLanguage("en");
    initPondGate();
    initScratchCards();
    initScrollDecorations();
    initScrollReveal();
    initCountdown();
    initMapAndSongAndRsvp();
  });
})();
