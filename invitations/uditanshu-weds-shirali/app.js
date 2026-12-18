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
      "gate.sub": "TO A WEDDING<br>IN AHORE, RAJASTHAN",
      "gate.tap": "Tap the water",
      "hero.welcome": "॥ Shri Ganeshaya Namah ॥<br>॥ Shri Ambematay Khetlaji Bhagwan Namah ॥",
      "hero.city": "27 · 01 · 2027 · AHORE",
      "hero.scroll": "Scroll down",
      "couple.groomFirst": "Ayush",
      "couple.brideFirst": "Ishika",
      "couple.groomFull": "Chi. Ayush",
      "couple.brideFull": "Sau. Ka. Ishika",
      "date.title": "The Date",
      "date.scratchHint": "Scratch to reveal the date",
      "date.dayVal": "27",
      "date.monthVal": "January",
      "date.yearVal": "2027",
      "date.dayLabel": "DAY",
      "date.monthLabel": "MONTH",
      "date.yearLabel": "YEAR",
      "date.summaryTime": "Budhwar (Wednesday), 3:00 pm onwards",
      "date.summaryPlace": "Samvat 2083 · Magh Vad 6 · Ahore, Rajasthan",
      "common.addToCalendar": "Add to calendar",
      "formal.invocation": "॥ श्री गणेशाय नमः ॥<br>॥ श्री अम्बेमाताय खेतलाजी भगवान नमः ॥",
      "formal.lead": "Shriman Manyavar,<br>Mangalmay Shri Jineshwar Bhagwan ki asim kripa se hamare yahan",
      "formal.groomGrandLabel": "SUPAUTRA",
      "formal.groomGrand": "Smt. Manjula Devi – Late Kothari Kantilalji Motichandji Bagrecha Solanki",
      "formal.sonOf": "SUPUTRA",
      "formal.groomParents": "Smt. Veena Devi – Kothari Kirtikumarji Bagrecha Solanki",
      "formal.with": "sang",
      "formal.brideGrandLabel": "SUPAUTRI",
      "formal.brideGrand": "Smt. Sukhi Devi – Shri Vimalchandji Gatmalji Tileshra Mutha",
      "formal.daughterOf": "SUPUTRI",
      "formal.brideParents": "Smt. Samta Devi – Shri Sanjayji Tileshra Mutha",
      "formal.note": "ka shubh vivah Samvat 2083 Magh Vad 6, Budhwar, dinank 27-01-2027 ko hona nishchit hua hai. Is prasang par aap saparivar padharkar nav-dampati ko shubhashirvad pradan kar hamein anugrahit karein.",
      "gallery.title": "Ayush &amp; Ishika",
      "gallery.swipe": "Swipe to see more",
      "events.title": "The celebrations",
      "events.mayraGroomDay": "SOMVAR, 25 JAN",
      "events.mayraGroomTime": "Subah 10:00 am baje se",
      "events.mayraGroomName": "Mayra (Groom Side)",
      "events.mayraGroomPlace": "Sanghvi Nohra, Ahore, Rajasthan",
      "events.mayraBrideDay": "MANGALVAR, 26 JAN",
      "events.mayraBrideTime": "Subah 10:00 am baje se",
      "events.mayraBrideName": "Mayra (Bride Side)",
      "events.mayraBridePlace": "Sanghvi Nohra, Ahore, Rajasthan",
      "events.bandoliDay": "SOMVAR, 25 JAN",
      "events.bandoliTime": "Ratri 8:00 baje se",
      "events.bandoliName": "Bandoli",
      "events.bandoliPlace": "Moti Nivas, Dera ki Seri, Ahore, Rajasthan",
      "events.haldiDay": "MANGALVAR, 26 JAN",
      "events.haldiTime": "1:00 pm baje se",
      "events.haldiName": "Haldi Carnival",
      "events.haldiPlace": "Sanghvi Nohra, Ahore, Rajasthan",
      "events.sangeetDay": "MANGALVAR, 26 JAN",
      "events.sangeetTime": "Ratri 8:00 baje se",
      "events.sangeetName": "Sangeet Sandhya",
      "events.sangeetPlace": "Sanghvi Nohra, Ahore, Rajasthan",
      "events.baraatDay": "BUDHWAR, 27 JAN",
      "events.baraatTime": "3:00 pm baje se",
      "events.baraatName": "Baraat Prasthan",
      "events.baraatPlace": "Moti Nivas, Dera ki Seri, Ahore, Rajasthan",
      "events.varmalaDay": "BUDHWAR, 27 JAN",
      "events.varmalaTime": "5:00 pm baje se",
      "events.varmalaName": "Varmala",
      "events.varmalaPlace": "Sanghvi Nohra, Ahore, Rajasthan",
      "events.weddingDay": "BUDHWAR, 27 JAN",
      "events.weddingTime": "6:30 pm",
      "events.weddingName": "Hast Milaap &amp; Phere",
      "events.weddingPlace": "Tileshra Nivas, Kerava Vaas, Ahore, Rajasthan",
      "events.samdhiTitle": "SAMDHI PRAVAR",
      "events.samdhiText": "Sha Sanjayji Vimalchandji Tileshra Mutha ke yahan baraat jayegi",
      "countdown.title": "The celebration begins",
      "countdown.days": "Days",
      "countdown.hours": "Hours",
      "countdown.minutes": "Minutes",
      "countdown.seconds": "Seconds",
      "countdown.sub": "until the Mayra (Groom Side), on Monday, 25 January 2027",
      "location.title": "Shubhsthal",
      "location.city": "AHORE, RAJASTHAN",
      "location.venue": "Moti Nivas, Dera ki Seri",
      "location.address": "Kothari Vikramkumar, Kirtikumar, Amitkumar Kantilalji Motichandji Kothari<br>Ahore, Dist. Jalore (Rajasthan)",
      "location.showMap": "Show the map",
      "location.openMaps": "OPEN IN GOOGLE MAPS",
      "families.title": "Our Families",
      "families.visheshTitle": "VISHESH PRARTHI",
      "families.visheshNames": "Smt. Veena Devi Shantilalji Kundanmalji Folamutha (Salecha)<br>Smt. Aayushi Kunal Ji Folamutha; Jainam Folamutha (Salecha)",
      "families.nanihalTitle": "NANIHAL PAKSH",
      "families.nanihalNames": "Shriman Sha. Shripalji, Mahavirji, Gautamji, Manishji, Kumarpalji, Shrenikji, Rishabji, Adarshji, Jaishikar evam samast Jugrajji Phoolchandji Kothari (Talawat) Parivar, Ahore",
      "families.brideMayraTitle": "MAYRA PAKSH (BRIDE SIDE)",
      "families.brideMayraNames": "Sha. Sumermalji, Futarmalji, Ambalalji, Jitendra Kumar, Rajendra Kumar, Naman, Pakshal, Jainam evam samast Kalujiwal Parivar (Fola Mutha)<br>Mysore (Ahore, Rajasthan)",
      "families.divyaTitle": "DIVYAASHISH",
      "families.divyaNames": "Late Smt. Panibai Motichandji Kothari<br>Bhuasa Late Smt. Ratanbai Parasmalji Mishrimalji Bafna<br>Late Smt. Shantibai Vagtavarmalji Kothari<br>Late Kothari Kantilalji Motichandji (Bagrecha Solanki)<br>Late Shri Kanrajji Kothari (Talawat)",
      "families.darshanTitle": "AAPKE DARSHANABHILASHI",
      "families.darshanNames": "Kothari Karanrajji, Ambalal, Sureshkumar, Jayantilal, Dilipkumar, Vikramkumar, Ambalal, Lalitkumar, Manojkumar, Amitkumar, Ajaykumar, Rajendrakumar, Harvish, Vishal, Abhishek, Pakshal, Rahul, Kalpesh, Moksh, Tanuj, Manas, Harsh, Jainam, Bhavik, Vihaan, Viyaan, Vyay evam samast Bagrecha Solanki Parivar, Ahore",
      "families.swagatTitle": "SWAGATOTSUK",
      "families.manuhaarTitle": "MEETHI MANUHAAR",
      "families.manuhaarNames": "<strong>Nishtha</strong><br><em>\"Maare Chachu ree shaadi mein jalool jalool padharjo saa\"</em>",
      "firms.title": "Pratishthan",
      "firms.shubhKicker": "SHUBHSTHAL",
      "rsvp.title": "Will you join us?",
      "rsvp.sub": "Please let us know how many of you are joining each celebration in Ahore.",
      "rsvp.nameLabel": "YOUR NAME",
      "rsvp.namePlaceholder": "e.g. Rajesh Kothari",
      "rsvp.mayraGroomDate": "Mon, 25 Jan · 10:00 am",
      "rsvp.bandoliDate": "Mon, 25 Jan · 8:00 pm",
      "rsvp.mayraBrideDate": "Tue, 26 Jan · 10:00 am",
      "rsvp.haldiDate": "Tue, 26 Jan · 1:00 pm",
      "rsvp.sangeetDate": "Tue, 26 Jan · 8:00 pm",
      "rsvp.weddingLabel": "Baraat, Varmala &amp; Phere",
      "rsvp.weddingDate": "Wed, 27 Jan · 3:00 pm onwards",
      "rsvp.sendBtn": "SEND ON WHATSAPP",
      "rsvp.helper": "This opens WhatsApp with your reply written out. Nothing is sent until you press send.",
      "footer.awaiting": "AWAITING YOUR GRACIOUS PRESENCE",
      "footer.host": "Kothari Kirtikumar Kantilalji Bagrecha Solanki",
      "footer.couple": "Ayush &amp; Ishika",
    },
    hi: {
      "gate.invited": "सादर आमंत्रण",
      "gate.sub": "अहोरे, राजस्थान में<br>शुभ विवाह समारोह",
      "gate.tap": "जल को स्पर्श करें",
      "hero.welcome": "॥ श्री गणेशाय नमः ॥<br>॥ श्री अम्बेमाताय खेतलाजी भगवान नमः ॥",
      "hero.city": "27 · 01 · 2027 · अहोरे",
      "hero.scroll": "नीचे स्क्रॉल करें",
      "couple.groomFirst": "आयुष",
      "couple.brideFirst": "इशिका",
      "couple.groomFull": "चि. आयुष",
      "couple.brideFull": "सौ. का. इशिका",
      "date.title": "शुभ तिथि",
      "date.scratchHint": "तिथि देखने के लिए स्क्रैच करें",
      "date.dayVal": "27",
      "date.monthVal": "जनवरी",
      "date.yearVal": "2027",
      "date.dayLabel": "दिन",
      "date.monthLabel": "माह",
      "date.yearLabel": "वर्ष",
      "date.summaryTime": "बुधवार, दोपहर 3:00 बजे से",
      "date.summaryPlace": "संवत 2083 · माघ वद 6 · अहोरे, राजस्थान",
      "common.addToCalendar": "कैलेंडर में जोड़ें",
      "formal.invocation": "॥ श्री गणेशाय नमः ॥<br>॥ श्री अम्बेमाताय खेतलाजी भगवान नमः ॥",
      "formal.lead": "श्रीमान् मान्यवर,<br>मंगलमय श्री जिनेश्वर भगवान की असीम कृपा से हमारे यहाँ",
      "formal.groomGrandLabel": "सुपौत्र",
      "formal.groomGrand": "श्रीमती मंजुला देवी – स्व. कोठारी कांतिलालजी मोतीचंदजी बागरेचा सोलंकी",
      "formal.sonOf": "सुपुत्र",
      "formal.groomParents": "श्रीमती वीणा देवी – कोठारी कीर्तिकुमारजी बागरेचा सोलंकी",
      "formal.with": "संग",
      "formal.brideGrandLabel": "सुपौत्री",
      "formal.brideGrand": "श्रीमती सुखी देवी – श्री विमलचंदजी गतमलजी तिलेशरा मुथा",
      "formal.daughterOf": "सुपुत्री",
      "formal.brideParents": "श्रीमती समता देवी – श्री संजयजी तिलेशरा मुथा",
      "formal.note": "का शुभ विवाह संवत 2083 माघ वद 6, बुधवार, दिनांक 27-01-2027 को होना निश्चित हुआ है। इस पावन प्रसंग पर आप सपरिवार पधारकर नव-दंपति को शुभाशीर्वाद प्रदान कर हमें अनुग्रहीत करें।",
      "gallery.title": "आयुष एवं इशिका",
      "gallery.swipe": "और तस्वीरें देखने के लिए स्वाइप करें",
      "events.title": "मांगलिक कार्यक्रम",
      "events.mayraGroomDay": "सोमवार, 25 जनवरी",
      "events.mayraGroomTime": "सुबह 10:00 बजे से",
      "events.mayraGroomName": "मायरा (वर पक्ष)",
      "events.mayraGroomPlace": "संघवी नोहरा, अहोरे, राजस्थान",
      "events.mayraBrideDay": "मंगलवार, 26 जनवरी",
      "events.mayraBrideTime": "सुबह 10:00 बजे से",
      "events.mayraBrideName": "मायरा (वधू पक्ष)",
      "events.mayraBridePlace": "संघवी नोहरा, अहोरे, राजस्थान",
      "events.bandoliDay": "सोमवार, 25 जनवरी",
      "events.bandoliTime": "रात्रि 8:00 बजे से",
      "events.bandoliName": "बन्दोली",
      "events.bandoliPlace": "मोती निवास, डेरा की सेरी, अहोरे, राजस्थान",
      "events.haldiDay": "मंगलवार, 26 जनवरी",
      "events.haldiTime": "दोपहर 1:00 बजे से",
      "events.haldiName": "हल्दी कार्निवल",
      "events.haldiPlace": "संघवी नोहरा, अहोरे, राजस्थान",
      "events.sangeetDay": "मंगलवार, 26 जनवरी",
      "events.sangeetTime": "रात्रि 8:00 बजे से",
      "events.sangeetName": "संगीत संध्या",
      "events.sangeetPlace": "संघवी नोहरा, अहोरे, राजस्थान",
      "events.baraatDay": "बुधवार, 27 जनवरी",
      "events.baraatTime": "दोपहर 3:00 बजे से",
      "events.baraatName": "बारात प्रस्थान",
      "events.baraatPlace": "मोती निवास, डेरा की सेरी, अहोरे, राजस्थान",
      "events.varmalaDay": "बुधवार, 27 जनवरी",
      "events.varmalaTime": "शाम 5:00 बजे से",
      "events.varmalaName": "वरमाला",
      "events.varmalaPlace": "संघवी नोहरा, अहोरे, राजस्थान",
      "events.weddingDay": "बुधवार, 27 जनवरी",
      "events.weddingTime": "शाम 6:30 बजे",
      "events.weddingName": "हस्त मिलाप एवं फेरे",
      "events.weddingPlace": "तिलेशरा निवास, केरवा वास, अहोरे, राजस्थान",
      "events.samdhiTitle": "समधी प्रवर",
      "events.samdhiText": "शाह संजयजी विमलचंदजी तिलेशरा मुथा के यहाँ बारात जाएगी",
      "countdown.title": "उत्सव का शुभारंभ",
      "countdown.days": "दिन",
      "countdown.hours": "घंटे",
      "countdown.minutes": "मिनट",
      "countdown.seconds": "सेकंड",
      "countdown.sub": "मायरा (वर पक्ष) समारोह तक — सोमवार, 25 जनवरी 2027",
      "location.title": "शुभस्थल",
      "location.city": "अहोरे, राजस्थान",
      "location.venue": "मोती निवास, डेरा की सेरी",
      "location.address": "कोठारी विक्रमकुमार, कीर्तिकुमार, अमितकुमार कांतिलालजी मोतीचंदजी कोठारी<br>अहोरे, जिला जालोर (राजस्थान)",
      "location.showMap": "मानचित्र देखें",
      "location.openMaps": "गूगल मैप्स में खोलें",
      "families.title": "हमारे परिवार",
      "families.visheshTitle": "विशेष प्रार्थी",
      "families.visheshNames": "श्रीमती वीणा देवी शांतिलालजी कुंदनमलजी फोलामुथा (सालेचा)<br>श्रीमती आयुषी कुणालजी फोलामुथा; जैनम फोलामुथा (सालेचा)",
      "families.nanihalTitle": "ननिहाल पक्ष",
      "families.nanihalNames": "श्रीमान् शाह श्रीपालजी, महावीरजी, गौतमजी, मनीषजी, कुमारपालजी, श्रेणिकजी, ऋषभजी, आदर्शजी, जयशिखर एवं समस्त जुगराजजी फूलचंदजी कोठारी (तलावत) परिवार, अहोरे",
      "families.brideMayraTitle": "मायरा पक्ष (वधू पक्ष)",
      "families.brideMayraNames": "शा. सुमेरमलजी, फुटरमलजी, अंबालालजी, जितेंद्र कुमार, राजेंद्र कुमार, नमन, पक्षल, जैनिम एवं समस्त कालुजीवाल परिवार (फोला मुथा)<br>मैसूर (आहोर, राजस्थान)",
      "families.divyaTitle": "दिव्याशीष",
      "families.divyaNames": "स्व. श्रीमती पानीबाई मोतीचंदजी कोठारी<br>भुआसा स्व. श्रीमती रतनबाई पारसमलजी मिश्रीमलजी बाफना<br>स्व. श्रीमती शांतिबाई वक्तावरमलजी कोठारी<br>स्व. कोठारी कांतिलालजी मोतीचंदजी (बागरेचा सोलंकी)<br>स्व. श्री कानराजजी कोठारी (तलावत)",
      "families.darshanTitle": "आपके दर्शनाभिलाषी",
      "families.darshanNames": "कोठारी करणराजजी, अंबालाल, सुरेशकुमार, जयंतीलाल, दिलीपकुमार, विक्रमकुमार, अंबालाल, ललितकुमार, मनोजकुमार, अमितकुमार, अजयकुमार, राजेंद्रकुमार, हर्विष, विशाल, अभिषेक, पक्षल, राहुल, कल्पेश, मोक्ष, तनुज, मानस, हर्ष, जैनम, भाविक, विहान, वियान, व्यय एवं समस्त बागरेचा सोलंकी परिवार, अहोरे",
      "families.swagatTitle": "स्वागतोत्सुक",
      "families.manuhaarTitle": "मीठी मनुहार",
      "families.manuhaarNames": "<strong>निष्ठा</strong><br><em>\"म्हारे चाचू री शादी में जलूल जलूल पधारजो सा\"</em>",
      "firms.title": "प्रतिष्ठान",
      "firms.shubhKicker": "शुभस्थल",
      "rsvp.title": "क्या आप पधारेंगे?",
      "rsvp.sub": "कृपया बताएं कि अहोरे में प्रत्येक समारोह में कितने सदस्य पधार रहे हैं।",
      "rsvp.nameLabel": "आपका नाम",
      "rsvp.namePlaceholder": "जैसे: राजेश कोठारी",
      "rsvp.mayraGroomDate": "सोमवार, 25 जनवरी · सुबह 10:00 बजे",
      "rsvp.bandoliDate": "सोमवार, 25 जनवरी · रात्रि 8:00 बजे",
      "rsvp.mayraBrideDate": "मंगलवार, 26 जनवरी · सुबह 10:00 बजे",
      "rsvp.haldiDate": "मंगलवार, 26 जनवरी · दोपहर 1:00 बजे",
      "rsvp.sangeetDate": "मंगलवार, 26 जनवरी · रात्रि 8:00 बजे",
      "rsvp.weddingLabel": "बारात, वरमाला एवं फेरे",
      "rsvp.weddingDate": "बुधवार, 27 जनवरी · दोपहर 3:00 बजे से",
      "rsvp.sendBtn": "व्हाट्सएप पर भेजें",
      "rsvp.helper": "यह आपके संदेश के साथ व्हाट्सएप खोलेगा। जब तक आप सेंड न दबाएं, कुछ नहीं भेजा जाएगा।",
      "footer.awaiting": "आपके शुभ आगमन की प्रतीक्षा में",
      "footer.host": "कोठारी कीर्तिकुमार कांतिलालजी बागरेचा सोलंकी",
      "footer.couple": "आयुष एवं इशिका",
    },
  };

  const INVITATION_DATA = {
  "gate.invited": "सादर आमंत्रण",
  "gate.sub": "कवाड़ परिवार की ओर से सादर आमंत्रण · किशनगढ़",
  "gate.tap": "खोलने के लिए टैप करें",
  "hero.welcome": "॥ श्री गणेशाय नमः ॥<br>॥ श्री महावीराय नमः ॥",
  "hero.inviteLine": "श्रीमती बीना एवं प्रदीप कवाड़ सपरिवार आपको इस पावन शुभ विवाहोत्सव में सादर आमंत्रित करते हैं",
  "hero.groomParentsSub": "श्रीमती बीना एवं प्रदीप कवाड़ के सुपुत्र",
  "hero.brideParentsSub": "श्रीमती सुमनजी एवं श्री अजीतजी सा. सेठी (रांका) की सुपुत्री",
  "hero.city": "किशनगढ़",
  "hero.scroll": "आगे देखें",
  "couple.groomFirst": "उदितांशु",
  "couple.brideFirst": "शिराली",
  "couple.groomFull": "आयुष्मान उदितांशु",
  "couple.brideFull": "आयुष्मती शिराली",
  "date.title": "शुभ विवाह तिथि",
  "date.scratchHint": "तिथि जानने के लिए स्क्रैच करें",
  "date.dayVal": "11",
  "date.monthVal": "जनवरी",
  "date.yearVal": "2027",
  "date.dayLabel": "दिन",
  "date.monthLabel": "माह",
  "date.yearLabel": "वर्ष",
  "date.summaryTime": "सोमवार, 11 जनवरी 2027 · दोपहर 2:30 बजे",
  "date.summaryPlace": "महेश विहार, अजमेर रोड, मदनगंज-किशनगढ़",
  "common.addToCalendar": "कैलेंडर में जोड़ें",
  "formal.invocation": "॥ श्री गणेशाय नमः ॥<br>॥ श्री महावीराय नमः ॥",
  "formal.lead": "श्रीमती बीना एवं प्रदीप कवाड़ सादर आमंत्रित करते हैं<br>कि आयुष्मान उदितांशु एवं आयुष्मती शिराली के शुभ विवाह में पधारें।",
  "formal.groomGrandLabel": "सुपौत्र",
  "formal.groomGrand": "स्व. श्रीमती बिदामदेवी एवं स्व. श्री प्रेमचन्दजी सा. कवाड़",
  "formal.sonOf": "सुपुत्र",
  "formal.groomParents": "श्रीमती बीना एवं प्रदीप कवाड़",
  "formal.with": "संग",
  "formal.brideGrandLabel": "सुपौत्री",
  "formal.brideGrand": "स्व. श्रीमती सम्पतदेवी एवं स्व. श्री धर्मचन्दजी सा. सेठी (रांका)",
  "formal.daughterOf": "सुपुत्री",
  "formal.brideParents": "श्रीमती सुमनजी एवं श्री अजीतजी सा. सेठी (रांका)",
  "formal.note": "शुभ विवाह सोमवार, 11 जनवरी 2027 को संपन्न होगा। इस मंगल अवसर पर सपरिवार पधारकर वर-वधू को शुभाशीर्वाद प्रदान करें। स्वागत भोज दोपहर 1:00 बजे से।",
  "gallery.title": "उदितांशु एवं शिराली",
  "gallery.swipe": "और तस्वीरें देखने के लिए स्वाइप करें",
  "events.title": "मांगलिक कार्यक्रम",
  "events.mayraGroomDay": "शुक्रवार, 8 जनवरी 2027",
  "events.mayraGroomTime": "प्रातः 8:15 बजे",
  "events.mayraGroomName": "गणपति निमंत्रण",
  "events.mayraGroomPlace": "मान्यवर पैराडाइज, जयपुर रोड, चैनपुरिया, किशनगढ़",
  "events.mayraBrideDay": "शुक्रवार, 8 जनवरी 2027",
  "events.mayraBrideTime": "प्रातः 9:15 बजे",
  "events.mayraBrideName": "कलश एवं विनायक",
  "events.mayraBridePlace": "मान्यवर पैराडाइज, जयपुर रोड, चैनपुरिया, किशनगढ़",
  "events.bandoliDay": "शनिवार, 9 जनवरी 2027",
  "events.bandoliTime": "दोपहर 2:30 बजे",
  "events.bandoliName": "घोड़ी बाना (गीत)",
  "events.bandoliPlace": "मान्यवर पैराडाइज, जयपुर रोड, चैनपुरिया, किशनगढ़",
  "events.haldiDay": "रविवार, 10 जनवरी 2027",
  "events.haldiTime": "प्रातः 11:15 बजे",
  "events.haldiName": "हल्दी कार्निवल",
  "events.haldiPlace": "महेश विहार, अजमेर रोड, मदनगंज-किशनगढ़",
  "events.sangeetDay": "रविवार, 10 जनवरी 2027",
  "events.sangeetTime": "शाम 6:15 बजे",
  "events.sangeetName": "संगीत संध्या",
  "events.sangeetPlace": "महेश विहार, अजमेर रोड, मदनगंज-किशनगढ़",
  "events.baraatDay": "सोमवार, 11 जनवरी 2027",
  "events.baraatTime": "प्रातः 10:15 बजे",
  "events.baraatName": "निकासी",
  "events.baraatPlace": "महेश विहार, अजमेर रोड, मदनगंज-किशनगढ़",
  "events.varmalaDay": "सोमवार, 11 जनवरी 2027",
  "events.varmalaTime": "दोपहर 1:00 बजे से",
  "events.varmalaName": "स्वरुचिभोज",
  "events.varmalaPlace": "महेश विहार, अजमेर रोड, मदनगंज-किशनगढ़",
  "events.weddingDay": "सोमवार, 11 जनवरी 2027",
  "events.weddingTime": "दोपहर 2:30 बजे",
  "events.weddingName": "फेरे",
  "events.weddingPlace": "महेश विहार, अजमेर रोड, मदनगंज-किशनगढ़",
  "events.meal8Breakfast": "<span class=\"meal-part\">8 जनवरी · Breakfast</span> <span class=\"meal-part\">· 9:15 am</span>",
  "events.meal10Breakfast": "<span class=\"meal-part\">10 जनवरी · Breakfast</span> <span class=\"meal-part\">· 9:15 am</span>",
  "events.meal10Lunch": "<span class=\"meal-part\">10 जनवरी · Lunch</span> <span class=\"meal-part\">· 12:30 pm</span>",
  "events.meal10Dinner": "<span class=\"meal-part\">10 जनवरी · Dinner</span> <span class=\"meal-part\">· 5:15 pm</span>",
  "events.meal11Breakfast": "<span class=\"meal-part\">11 जनवरी · Breakfast</span> <span class=\"meal-part\">· 9:15 am</span>",
  "events.samdhiTitle": "बारात प्रस्थान",
  "events.samdhiText": "साहजी श्रीमान् रिखबचन्दजी, अजीतकुमारजी, राजेशकुमारजी, मेहुलजी चक्षनजी सा. सेठी (रांका) निवासी-जयपुर वालों के यहाँ ताजा तोरण विवाह स्थल जायेगी।",
  "countdown.title": "शुभ अवसर का शुभारंभ",
  "countdown.days": "दिन",
  "countdown.hours": "घंटे",
  "countdown.minutes": "मिनट",
  "countdown.seconds": "सेकंड",
  "countdown.sub": "सोमवार, 11 जनवरी 2027 को विवाह समारोह तक",
  "location.title": "शुभ विवाह स्थल",
  "location.city": "मदनगंज-किशनगढ़, राजस्थान",
  "location.venue": "महेश विहार",
  "location.address": "अजमेर रोड, मदनगंज-किशनगढ़, जिला अजमेर, राजस्थान",
  "location.showMap": "मानचित्र देखें",
  "location.openMaps": "महेश विहार को गूगल मैप्स में खोलें",
  "families.title": "परिवार एवं शुभेच्छु",
  "families.visheshTitle": "विशेष आग्रह",
  "families.visheshNames": "शकुन्तला–सुरेन्द्रसिंहजी मेहता · सरोजदेवी–विनोदकुमारजी लोढ़ा · मंजूदेवी पोखरणा · प्रियंका जैन · मोनिका–मोहित बाबेल",
  "families.nanihalTitle": "ननिहाल पक्ष",
  "families.nanihalNames": "श्री दिलीपकुमारजी, हिमांशुजी एवं समस्त चौरड़िया परिवार (गुलाबपुरा)",
  "families.brideMayraTitle": "स्नेहिल परिवारजन",
  "families.brideMayraNames": "आभा–भागचन्द · मंजुदेवी कवाड़ · बीना–प्रदीप · प्रियंका–गौरव · अंकिता–नितिन · पूजा–कमल · ऋषभ कवाड़",
  "families.divyaTitle": "स्मृतिशेष",
  "families.divyaNames": "स्व. श्री निहालचन्दजी पोखरणा<br>स्व. श्री महावीरप्रसादजी कवाड़",
  "families.darshanTitle": "आपके दर्शनाभिलाषी",
  "families.darshanNames": "सरदारसिंह · बिरदीचन्द (बाऊजी) · लाभचन्द · सुरेन्द्रसिंह एवं समस्त कवाड़ परिवार",
  "families.swagatTitle": "सादर आमंत्रक",
  "families.nihartiTitle": "निहारती पलकें",
  "families.nihartiNames": "युवी, ऋषि, प्रांजल, अर्हम्, रिषवी, लावण्या, दीवी, वीर",
  "families.manuhaarTitle": "मंगलकामनाओं सहित",
  "families.manuhaarNames": "<em>आप सपरिवार पधारें।</em>",
  "firms.title": "स्नेहिल प्रतिष्ठान",
  "firms.shubhKicker": "निवास स्थान",
  "rsvp.title": "आप पधारेंगे?",
  "rsvp.sub": "कृपया बताएं कि आप विवाह समारोह में पधार रहे हैं।",
  "rsvp.nameLabel": "आपका नाम",
  "rsvp.namePlaceholder": "जैसे: आपका नाम",
  "rsvp.mayraGroomDate": "शुक्रवार, 8 जनवरी · प्रातः 8:15 बजे",
  "rsvp.bandoliDate": "शनिवार, 9 जनवरी · दोपहर 2:30 बजे",
  "rsvp.mayraBrideDate": "शुक्रवार, 8 जनवरी · प्रातः 9:15 बजे",
  "rsvp.haldiDate": "रविवार, 10 जनवरी · प्रातः 11:15 बजे",
  "rsvp.mayraDate": "रविवार, 10 जनवरी · दोपहर 2:30 बजे",
  "rsvp.sangeetDate": "रविवार, 10 जनवरी · शाम 6:15 बजे",
  "rsvp.baraatDate": "सोमवार, 11 जनवरी · प्रातः 10:15 बजे",
  "rsvp.varmalaDate": "सोमवार, 11 जनवरी · दोपहर 1:00 बजे से",
  "rsvp.weddingLabel": "फेरे",
  "rsvp.weddingDate": "सोमवार, 11 जनवरी · दोपहर 2:30 बजे",
  "rsvp.sendBtn": "व्हाट्सएप पर RSVP भेजें",
  "rsvp.helper": "व्हाट्सएप में संदेश खुलेगा; भेजने से पहले आप उसे देख सकते हैं।",
  "footer.awaiting": "आपके शुभ आगमन की प्रतीक्षा में",
  "footer.host": "भागचन्द प्रदीप गौरव कवाड़",
  "footer.couple": "उदितांशु एवं शिराली",
  "events.mayraDay": "रविवार, 10 जनवरी 2027",
  "events.mayraTime": "दोपहर 2:30 बजे",
  "events.mayraName": "मायरा",
  "events.mayraPlace": "महेश विहार, अजमेर रोड, मदनगंज-किशनगढ़",
  "footer.address": "एच-1, मोहन कुंज, राजहंस कॉलोनी, मदनगंज-किशनगढ़, जिला अजमेर, राजस्थान",
  "firms.hostName": "भागचन्द प्रदीप गौरव कवाड़",
  "firms.hostAddress": "एच-1, मोहन कुंज, राजहंस कॉलोनी, मदनगंज-किशनगढ़, जिला अजमेर, राजस्थान",
  "location.residenceMaps": "अस्थायी आवास: मान्यवर पैराडाइज · मानचित्र देखें",
  "firms.business1": "रिषभ टेक्सटाईल",
  "firms.business2": "अरिहंत एक्सपोर्ट",
  "firms.business3": "कवाड़ मार्बल",
  "firms.business4": "कमल कॉटन क्लॉथ",
  "rsvp.contactHint": "व्हाट्सएप RSVP के लिए संपर्क चुनें",
  "hero.date": "11 · 01 · 2027",
  "families.swagat1": "आभा–भागचन्द",
  "families.swagat2": "मंजुदेवी कवाड़",
  "families.swagat3": "बीना–प्रदीप",
  "families.swagat4": "प्रियंका–गौरव",
  "families.swagat5": "अंकिता–नितिन",
  "families.swagat6": "पूजा–कमल",
  "families.swagat7": "ऋषभ कवाड़"
};
  const INVITATION_DATA_EN = {
  "gate.invited": "You are invited",
  "gate.sub": "KAWAD FAMILY INVITES YOU · KISHANGARH",
  "gate.tap": "Tap to open",
  "hero.welcome": "॥ Om Shri Ganeshay Namah ॥<br>॥ Om Shri Mahaviray Namah ॥",
  "hero.inviteLine": "Smt. Beena & Shri Pradeep Kawad cordially invite you with family to the auspicious wedding celebration of",
  "hero.groomParentsSub": "Son of Smt. Beena & Shri Pradeep Kawad",
  "hero.brideParentsSub": "Daughter of Smt. Sumanji & Shri Ajitji sa. Sethi (Ranka)",
  "hero.city": "KISHANGARH",
  "hero.scroll": "Scroll to explore",
  "couple.groomFirst": "Uditanshu",
  "couple.brideFirst": "Shirali",
  "couple.groomFull": "Ayushman Uditanshu",
  "couple.brideFull": "Ayushmati Shirali",
  "date.title": "The Wedding Date",
  "date.scratchHint": "Scratch to reveal the date",
  "date.dayVal": "11",
  "date.monthVal": "January",
  "date.yearVal": "2027",
  "date.dayLabel": "DAY",
  "date.monthLabel": "MONTH",
  "date.yearLabel": "YEAR",
  "date.summaryTime": "Monday, 11 January 2027 · 2:30 pm",
  "date.summaryPlace": "Mahesh Vihar, Ajmer Road, Madanganj-Kishangarh",
  "common.addToCalendar": "Add to calendar",
  "formal.invocation": "॥ श्री गणेशाय नमः ॥<br>॥ श्री महावीराय नमः ॥",
  "formal.lead": "Smt. Beena and Pradeep Kawad cordially invite you<br>to celebrate the wedding of Ayushman Uditanshu and Ayushmati Shirali.",
  "formal.groomGrandLabel": "GRANDSON OF",
  "formal.groomGrand": "Late Smt. Bidamdevi and Late Shri Premchandji sa. Kawad",
  "formal.sonOf": "SON OF",
  "formal.groomParents": "Smt. Beena and Shri Pradeep Kawad",
  "formal.with": "with",
  "formal.brideGrandLabel": "GRANDDAUGHTER OF",
  "formal.brideGrand": "Late Smt. Sampatdevi and Late Shri Dharmchandji sa. Sethi (Ranka)",
  "formal.daughterOf": "DAUGHTER OF",
  "formal.brideParents": "Smt. Sumanji and Shri Ajitji sa. Sethi (Ranka)",
  "formal.note": "The wedding will take place on Monday, 11 January 2027. Please join us with your family and bless the couple. Welcome lunch begins at 1:00 pm.",
  "gallery.title": "Uditanshu & Shirali",
  "gallery.swipe": "Swipe to see more",
  "events.title": "Wedding Celebrations",
  "events.mayraGroomDay": "FRIDAY, 8 JANUARY 2027",
  "events.mayraGroomTime": "8:15 am",
  "events.mayraGroomName": "Ganpati Nimantran",
  "events.mayraGroomPlace": "Manyavar Paradise, Jaipur Road, Chainpuriya, Kishangarh",
  "events.mayraBrideDay": "FRIDAY, 8 JANUARY 2027",
  "events.mayraBrideTime": "9:15 am",
  "events.mayraBrideName": "Kalash and Vinayak",
  "events.mayraBridePlace": "Manyavar Paradise, Jaipur Road, Chainpuriya, Kishangarh",
  "events.bandoliDay": "SATURDAY, 9 JANUARY 2027",
  "events.bandoliTime": "2:30 pm",
  "events.bandoliName": "Ghodi Bana (Geet)",
  "events.bandoliPlace": "Manyavar Paradise, Jaipur Road, Chainpuriya, Kishangarh",
  "events.haldiDay": "SUNDAY, 10 JANUARY 2027",
  "events.haldiTime": "11:15 am",
  "events.haldiName": "Haldi Carnival",
  "events.haldiPlace": "Mahesh Vihar, Ajmer Road, Madanganj-Kishangarh",
  "events.mayraDay": "SUNDAY, 10 JANUARY 2027",
  "events.mayraTime": "2:30 pm",
  "events.mayraName": "Mayra",
  "events.mayraPlace": "Mahesh Vihar, Ajmer Road, Madanganj-Kishangarh",
  "events.sangeetDay": "SUNDAY, 10 JANUARY 2027",
  "events.sangeetTime": "6:15 pm",
  "events.sangeetName": "Sangeet Sandhya",
  "events.sangeetPlace": "Mahesh Vihar, Ajmer Road, Madanganj-Kishangarh",
  "events.baraatDay": "MONDAY, 11 JANUARY 2027",
  "events.baraatTime": "10:15 am",
  "events.baraatName": "Nikasi",
  "events.baraatPlace": "Mahesh Vihar, Ajmer Road, Madanganj-Kishangarh",
  "events.varmalaDay": "MONDAY, 11 JANUARY 2027",
  "events.varmalaTime": "From 1:00 pm",
  "events.varmalaName": "Swaruchibhoj (Welcome Lunch)",
  "events.varmalaPlace": "Mahesh Vihar, Ajmer Road, Madanganj-Kishangarh",
  "events.weddingDay": "MONDAY, 11 JANUARY 2027",
  "events.weddingTime": "2:30 pm",
  "events.weddingName": "Phere",
  "events.weddingPlace": "Mahesh Vihar, Ajmer Road, Madanganj-Kishangarh",
  "events.meal8Breakfast": "<span class=\"meal-part\">8 Jan · Breakfast</span> <span class=\"meal-part\">· 9:15 am</span>",
  "events.meal10Breakfast": "<span class=\"meal-part\">10 Jan · Breakfast</span> <span class=\"meal-part\">· 9:15 am</span>",
  "events.meal10Lunch": "<span class=\"meal-part\">10 Jan · Lunch</span> <span class=\"meal-part\">· 12:30 pm</span>",
  "events.meal10Dinner": "<span class=\"meal-part\">10 Jan · Dinner</span> <span class=\"meal-part\">· 5:15 pm</span>",
  "events.meal11Breakfast": "<span class=\"meal-part\">11 Jan · Breakfast</span> <span class=\"meal-part\">· 9:15 am</span>",
  "events.samdhiTitle": "BARAAT DEPARTURE",
  "events.samdhiText": "The baraat will leave from the home of Sahji Shri Rikhabchandji, Ajit Kumarji, Rajesh Kumarji and Mehulji Chakshanji sa. Sethi (Ranka), Jaipur, for the wedding venue.",
  "countdown.title": "The Celebration Begins",
  "countdown.days": "Days",
  "countdown.hours": "Hours",
  "countdown.minutes": "Minutes",
  "countdown.seconds": "Seconds",
  "countdown.sub": "Until the wedding celebration on Monday, 11 January 2027",
  "location.title": "Wedding Venue",
  "location.city": "MADANGANJ-KISHANGARH, RAJASTHAN",
  "location.venue": "Mahesh Vihar",
  "location.address": "Ajmer Road, Madanganj-Kishangarh, Ajmer District, Rajasthan",
  "location.showMap": "Show the map",
  "location.openMaps": "Open Mahesh Vihar in Google Maps",
  "location.residenceMaps": "Temporary residence: Manyavar Paradise · View map",
  "families.title": "Family & Well-Wishers",
  "families.visheshTitle": "SPECIAL INVITATION",
  "families.visheshNames": "Shakuntala–Surendra Singhji Mehta · Sarojdevi–Vinod Kumarji Lodha · Manjudevi Pokharna · Priyanka Jain · Monica–Mohit Babel",
  "families.nanihalTitle": "MATERNAL FAMILY",
  "families.nanihalNames": "Shri Dilip Kumarji, Himanshuji and the entire Chauradiya family (Gulabpura)",
  "families.brideMayraTitle": "FAMILY & RELATIVES",
  "families.brideMayraNames": "Abha–Bhagchand · Manjudevi Kawad · Beena–Pradeep · Priyanka–Gaurav · Ankita–Nitin · Pooja–Kamal · Rishabh Kawad",
  "families.divyaTitle": "IN LOVING MEMORY",
  "families.divyaNames": "Late Shri Nihalchandji Pokharna<br>Late Shri Mahavirprasadji Kawad",
  "families.darshanTitle": "WITH BEST WISHES FROM",
  "families.darshanNames": "Sardarsingh · Birdichand (Baujiji) · Labhchand · Surendra Singh & entire Kawad Family",
  "families.swagatTitle": "WITH WARM REGARDS",
  "families.nihartiTitle": "LITTLE ONES AWAITING",
  "families.nihartiNames": "Yuvi, Rishi, Pranjal, Arham, Rishvi, Lavanya, Deevi, Veer",
  "families.manuhaarTitle": "A WARM INVITATION",
  "families.manuhaarNames": "<em>Please join us with your family.</em>",
  "firms.title": "Family Businesses",
  "firms.shubhKicker": "HOST FAMILY",
  "firms.hostName": "Bhagchand Pradeep Gaurav Kawad",
  "firms.hostAddress": "H-1, Mohan Kunj, Rajhans Colony, Madanganj-Kishangarh, Ajmer District, Rajasthan",
  "firms.business1": "Rishabh Textiles",
  "firms.business2": "Arihant Exports",
  "firms.business3": "Kawad Marble",
  "firms.business4": "Kamal Cotton Cloth",
  "rsvp.title": "Will you join us?",
  "rsvp.sub": "Please let us know if you will be joining the wedding celebrations.",
  "rsvp.nameLabel": "YOUR NAME",
  "rsvp.namePlaceholder": "e.g. Your name",
  "rsvp.mayraGroomDate": "Fri, 8 Jan · 8:15 am",
  "rsvp.bandoliDate": "Sat, 9 Jan · 2:30 pm",
  "rsvp.mayraBrideDate": "Fri, 8 Jan · 9:15 am",
  "rsvp.haldiDate": "Sun, 10 Jan · 11:15 am",
  "rsvp.mayraDate": "Sun, 10 Jan · 2:30 pm",
  "rsvp.sangeetDate": "Sun, 10 Jan · 6:15 pm",
  "rsvp.baraatDate": "Mon, 11 Jan · 10:15 am",
  "rsvp.varmalaDate": "Mon, 11 Jan · 1:00 pm",
  "rsvp.weddingLabel": "Phere",
  "rsvp.weddingDate": "Mon, 11 Jan · 2:30 pm",
  "rsvp.contactHint": "Choose a WhatsApp RSVP contact",
  "rsvp.sendBtn": "SEND RSVP ON WHATSAPP",
  "rsvp.helper": "WhatsApp will open with your reply ready. Review it before sending.",
  "footer.awaiting": "WE LOOK FORWARD TO CELEBRATING WITH YOU",
  "footer.host": "Bhagchand Pradeep Gaurav Kawad",
  "footer.couple": "Uditanshu & Shirali",
  "footer.address": "H-1, Mohan Kunj, Rajhans Colony, Madanganj-Kishangarh, Ajmer District, Rajasthan",
  "hero.date": "11 · 01 · 2027",
  "families.swagat1": "Abha–Bhagchand",
  "families.swagat2": "Manjudevi Kawad",
  "families.swagat3": "Beena–Pradeep",
  "families.swagat4": "Priyanka–Gaurav",
  "families.swagat5": "Ankita–Nitin",
  "families.swagat6": "Pooja–Kamal",
  "families.swagat7": "Rishabh Kawad"
};
  // Keep the event names readable in the Hindi language option too.
  Object.assign(INVITATION_DATA, {
    "events.mayraGroomName": "गणपति निमंत्रण",
    "events.mayraBrideName": "कलश एवं विनायक",
    "events.bandoliName": "घोड़ी बना (गीत)",
    "events.haldiName": "हल्दी समारोह",
    "events.mayraName": "मायरा",
    "events.sangeetName": "संगीत संध्या",
    "events.baraatName": "निकासी",
    "events.varmalaName": "स्वरुचिभोज",
    "events.weddingName": "फेरे"
  });
  Object.assign(I18N.en, INVITATION_DATA_EN);
  Object.assign(I18N.hi, INVITATION_DATA);

  let currentLang = "hi";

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
      langBtn.textContent = lang === "en" ? "हिं" : "EN";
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

    let ytPlayer = null;
    let ytReady = false;
    let ytPendingPlay = false;

    function ensureYouTubePlayer() {
      if (ytPlayer) return;
      if (!document.getElementById("yt-bg-player")) {
        const div = document.createElement("div");
        div.id = "yt-bg-player";
        div.style.cssText =
          "position:fixed;right:0;bottom:0;width:200px;height:200px;opacity:0.001;pointer-events:none;z-index:-1;";
        document.body.appendChild(div);
      }
      const createPlayer = () => {
        if (ytPlayer || !window.YT || !window.YT.Player) return;
        ytPlayer = new window.YT.Player("yt-bg-player", {
          height: "200",
          width: "200",
          videoId: "tdGLInZJF9I",
          playerVars: {
            autoplay: 0,
            controls: 0,
            playsinline: 1,
            rel: 0,
            loop: 1,
            playlist: "tdGLInZJF9I",
            origin: window.location.origin,
          },
          events: {
            onReady: (ev) => {
              ytReady = true;
              if (ytPendingPlay && playing) {
                ev.target.unMute();
                ev.target.setVolume(85);
                ev.target.playVideo();
              }
            },
          },
        });
      };
      if (window.YT && window.YT.Player) {
        createPlayer();
      } else {
        const prevReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (typeof prevReady === "function") prevReady();
          createPlayer();
        };
        if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
          const tag = document.createElement("script");
          tag.src = "https://www.youtube.com/iframe_api";
          tag.async = true;
          document.head.appendChild(tag);
        }
      }
    }

    ensureYouTubePlayer();

    function start() {
      playing = true;
      ytPendingPlay = true;
      ensureYouTubePlayer();
      if (ytReady && ytPlayer) {
        try {
          ytPlayer.unMute();
          ytPlayer.setVolume(85);
          ytPlayer.playVideo();
        } catch (_) {}
      }
      updateAudioUI();
    }

    function pause() {
      playing = false;
      ytPendingPlay = false;
      if (ytReady && ytPlayer) {
        try {
          ytPlayer.pauseVideo();
        } catch (_) {}
      }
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
    const heroReveal = document.getElementById("heroReveal");
    const gateOverlay = document.getElementById("gateOverlay");
    const doorVideo = document.getElementById("introDoorVideo");
    const floatingControls = document.getElementById("floatingControls");
    let opened = false;
    let revealed = false;

    function finishDoorOpen() {
      if (revealed) return;
      revealed = true;
      hero.classList.add("is-opened");
      if (gateOverlay) gateOverlay.classList.add("is-hidden");
      heroReveal.setAttribute("aria-hidden", "false");
      document.body.classList.remove("gate-locked");
      floatingControls.classList.add("is-visible");
      window.scrollTo(0, 0);
      window.dispatchEvent(new Event("scroll"));
    }

    function openPond() {
      if (opened) return;
      opened = true;
      hero.classList.add("is-opening");
      AmbientAudio.start();

      if (doorVideo) {
        doorVideo.playbackRate = 1.25;
        const onTime = () => {
          if (doorVideo.duration && isFinite(doorVideo.duration) && doorVideo.currentTime >= doorVideo.duration - 0.15) {
            doorVideo.removeEventListener("timeupdate", onTime);
            finishDoorOpen();
          }
        };
        doorVideo.addEventListener("timeupdate", onTime);
        doorVideo.addEventListener("ended", finishDoorOpen, { once: true });
        doorVideo.play().catch(() => finishDoorOpen());
        setTimeout(finishDoorOpen, 10000);
      } else {
        setTimeout(finishDoorOpen, 900);
      }
    }

    if (gateOverlay) {
      gateOverlay.addEventListener("click", openPond);
    }
    hero.addEventListener("click", () => {
      if (!opened) openPond();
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

      // Batch all DOM reads before writes to avoid layout thrashing on mobile
      const lotusReads = lotusNodes.map((node) => {
        const rect = node.getBoundingClientRect();
        return { node, centerY: rect.top + rect.height / 2 };
      });
      const stageRect = (stage && lilyTop && lilyBottom) ? stage.getBoundingClientRect() : null;

      for (let i = 0; i < lotusReads.length; i++) {
        const { node, centerY } = lotusReads[i];
        const raw = (vh * 0.9 - centerY) / (vh * 0.45);
        const p = Math.max(0, Math.min(1, raw));
        const scale = 0.48 + p * 0.58;
        const rot = -20 + p * 20;
        const op = 0.65 + p * 0.35;
        node.style.transform = `translate3d(-50%, -50%, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
        node.style.opacity = op.toFixed(2);
      }

      if (stageRect) {
        const progress = Math.max(0, Math.min(1, (vh - stageRect.top) / (vh + stageRect.height)));
        const shift = (progress - 0.5) * 24;
        lilyTop.style.transform = `translate3d(${shift.toFixed(1)}%, 0, 0) rotate(-6deg)`;
        lilyBottom.style.transform = `translate3d(${(-shift).toFixed(1)}%, 0, 0) rotate(172deg)`;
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
  // 7. LIVE COUNTDOWN (Target: 25 Jan 2027, 10:00 AM IST — Mayra Groom Side)
  // ---------------------------------------------------------
  function initCountdown() {
    const targetMs = new Date("2027-01-11T14:30:00+05:30").getTime();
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
    mayraGroom: { title: "Uditanshu & Shirali - Ganpati Nimantran", start: "20270108T024500Z", end: "20270108T034500Z", location: "Manyavar Paradise, Jaipur Road, Chainpuriya, Kishangarh", desc: "Wedding celebration of Ayushman Uditanshu and Ayushmati Shirali." },
    mayraBride: { title: "Uditanshu & Shirali - Kalash evam Vinayak", start: "20270108T034500Z", end: "20270108T044500Z", location: "Manyavar Paradise, Jaipur Road, Chainpuriya, Kishangarh", desc: "Wedding celebration of Ayushman Uditanshu and Ayushmati Shirali." },
    bandoli: { title: "Uditanshu & Shirali - Ghodi Bana (Geet)", start: "20270109T090000Z", end: "20270109T110000Z", location: "Manyavar Paradise, Jaipur Road, Chainpuriya, Kishangarh", desc: "Wedding celebration of Ayushman Uditanshu and Ayushmati Shirali." },
    mayra: { title: "Uditanshu & Shirali - Mayra", start: "20270110T090000Z", end: "20270110T103000Z", location: "Manyavar Paradise, Jaipur Road, Chainpuriya, Kishangarh", desc: "Mayra ceremony on 10 January 2027." },
    haldi: { title: "Uditanshu & Shirali - Haldi Carnival", start: "20270110T054500Z", end: "20270110T073000Z", location: "Manyavar Paradise, Jaipur Road, Chainpuriya, Kishangarh", desc: "Wedding celebration of Ayushman Uditanshu and Ayushmati Shirali." },
    sangeet: { title: "Uditanshu & Shirali - Sangeet Sandhya", start: "20270110T124500Z", end: "20270110T160000Z", location: "Mahesh Vihar, Ajmer Road, Madanganj-Kishangarh", desc: "Wedding celebration of Ayushman Uditanshu and Ayushmati Shirali." },
    baraat: { title: "Uditanshu & Shirali - Nikasi", start: "20270111T044500Z", end: "20270111T060000Z", location: "Mahesh Vihar, Ajmer Road, Madanganj-Kishangarh", desc: "Wedding celebration of Ayushman Uditanshu and Ayushmati Shirali." },
    varmala: { title: "Uditanshu & Shirali - Swagat Bhoj", start: "20270111T073000Z", end: "20270111T090000Z", location: "Mahesh Vihar, Ajmer Road, Madanganj-Kishangarh", desc: "Wedding celebration of Ayushman Uditanshu and Ayushmati Shirali." },
    wedding: { title: "Uditanshu & Shirali - Phere", start: "20270111T090000Z", end: "20270111T120000Z", location: "Mahesh Vihar, Ajmer Road, Madanganj-Kishangarh", desc: "Wedding celebration of Ayushman Uditanshu and Ayushmati Shirali." },
  };

  function downloadICS(key) {
    const ev = CALENDAR_EVENTS[key] || CALENDAR_EVENTS.wedding;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//InvCraft Media//Uditanshu & Shirali Wedding//EN",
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
    a.download = `uditanshu-shirali-${key}.ics`;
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

    // Variant Detection (1 = All, 2 = 8/9/11 + Meals, 3 = 11 Only No Breakfast, 4 = 8 & 11 Ganesh/Kalash No Breakfast/Lunch)
    const INVITE_VARIANTS = {
      "1": {
        events: ["mayraGroom", "mayraBride", "bandoli", "haldi", "mayra", "sangeet", "baraat", "varmala", "wedding"],
        meals: ["meal8Breakfast", "meal10Breakfast", "meal10Lunch", "meal10Dinner", "meal11Breakfast"],
      },
      "2": {
        events: ["mayraGroom", "mayraBride", "bandoli", "baraat", "varmala", "wedding"],
        meals: ["meal8Breakfast"],
      },
      "3": {
        events: ["baraat", "varmala", "wedding"],
        meals: [],
      },
      "4": {
        events: ["mayraGroom", "mayraBride", "baraat", "varmala", "wedding"],
        meals: [],
      },
      "5": {
        events: ["haldi", "mayra", "sangeet", "baraat", "varmala", "wedding"],
        meals: ["meal10Breakfast", "meal10Lunch", "meal10Dinner", "meal11Breakfast"],
      },
    };

    const pathMatch = window.location.pathname.match(/uditanshu-weds-shirali-([2345])\b/i);
    const variantKey = pathMatch ? pathMatch[1] : "1";
    const activeVariant = INVITE_VARIANTS[variantKey] || INVITE_VARIANTS["1"];
    const allowedEvents = new Set(activeVariant.events);
    const allowedMeals = new Set(activeVariant.meals);

    document.querySelectorAll("[data-event-id]").forEach((el) => {
      if (!allowedEvents.has(el.getAttribute("data-event-id"))) {
        el.hidden = true;
        el.style.display = "none";
      }
    });
    document.querySelectorAll("[data-meal-id]").forEach((el) => {
      if (!allowedMeals.has(el.getAttribute("data-meal-id"))) {
        el.hidden = true;
        el.style.display = "none";
      }
    });

    // RSVP Guest Counter Steppers (filtered by active variant)
    const counts = { mayraGroom: 1, mayraBride: 1, bandoli: 1, haldi: 1, mayra: 1, sangeet: 1, baraat: 1, varmala: 1, wedding: 1 };
    document.querySelectorAll(".stepper").forEach((stepper) => {
      const fn = stepper.getAttribute("data-fn");
      const row = stepper.closest(".rsvp-counter-row");
      if (!allowedEvents.has(fn)) {
        if (row) {
          row.hidden = true;
          row.style.display = "none";
        }
        return;
      }
      const countEl = stepper.querySelector(".stepper-count");
      stepper.querySelectorAll(".stepper-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const delta = Number(btn.getAttribute("data-delta"));
          counts[fn] = Math.max(0, Math.min(15, counts[fn] + delta));
          if (countEl) countEl.textContent = String(counts[fn]);
        });
      });
    });

    const RSVP_LABELS = {
      mayraGroom: { hi: "गणपति निमंत्रण (8 जनवरी)", en: "Ganpati Nimantran (8 Jan)" },
      mayraBride: { hi: "कलश एवं विनायक (8 जनवरी)", en: "Kalash and Vinayak (8 Jan)" },
      bandoli: { hi: "घोड़ी बना (गीत) (9 जनवरी)", en: "Ghodi Bana (Geet) (9 Jan)" },
      haldi: { hi: "हल्दी कार्निवल (10 जनवरी)", en: "Haldi Carnival (10 Jan)" },
      mayra: { hi: "मायरा (10 जनवरी)", en: "Mayra (10 Jan)" },
      sangeet: { hi: "संगीत संध्या (10 जनवरी)", en: "Sangeet Sandhya (10 Jan)" },
      baraat: { hi: "निकासी (11 जनवरी)", en: "Nikasi (11 Jan)" },
      varmala: { hi: "स्वरुचिभोज (11 जनवरी)", en: "Welcome lunch (11 Jan)" },
      wedding: { hi: "फेरे (11 जनवरी)", en: "Phere (11 Jan)" },
    };

    // RSVP WhatsApp Submit
    const rsvpForm = document.getElementById("rsvpForm");
    if (rsvpForm) {
      rsvpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameInput = document.getElementById("guestName");
        const name = (nameInput?.value || "").trim() || (currentLang === "hi" ? "मेहमान" : "Guest");

        const lines = activeVariant.events.map((fn) => {
          const label = RSVP_LABELS[fn]?.[currentLang] || fn;
          return `• ${label}: ${counts[fn]}`;
        });

        const msg = currentLang === "hi"
          ? `नमस्ते! आयुष्मान उदितांशु एवं आयुष्मती शिराली के विवाह समारोह के लिए हमारा RSVP:\nनाम: ${name}\n${lines.join("\n")}\nकिशनगढ़ में सादर मिलेंगे।`
          : `Hello! RSVP for the wedding of Ayushman Uditanshu and Ayushmati Shirali:\nName: ${name}\n${lines.join("\n")}\nWe look forward to seeing you in Kishangarh.`;

                const contact = document.querySelector("input[name='rsvpContact']:checked")?.value || "919610939090";
        const waUrl = `https://wa.me/${contact}?text=${encodeURIComponent(msg)}`;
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
    applyLanguage("hi");
    initPondGate();
    initScratchCards();
    initScrollDecorations();
    initScrollReveal();
    initCountdown();
    initMapAndSongAndRsvp();
  });
})();
