/*
 * BIT Bargaon admission assistant
 * A free, rule-based chat helper in English, Odia and Hindi.
 * It answers only from facts published on bitbargaon.in and hands anything
 * else to the admissions desk on WhatsApp or by phone.
 * To change an answer, edit the INTENTS list below.
 */
(function () {
  'use strict';
  if (window.__bitChatLoaded) return;
  window.__bitChatLoaded = true;

  var PHONE = '917327078543';
  var PHONE_SHOW = '+91-7327078543';
  var LINKS = {
    sams: 'https://skill.samsodisha.gov.in/Website/diploma/Diphome.aspx',
    scholarship: 'https://scholarship.odisha.gov.in/website/scholarship-details',
    maps: 'https://www.google.com/maps/search/?api=1&query=Bargaon+Institute+of+Technology+Sundargarh',
    academics: 'academics.html',
    facilities: 'facilities.html',
    placement: 'placement.html',
    committee: 'committee.html',
    contact: 'contact.html',
    about: 'about.html'
  };

  // ---------- UI text ----------
  var UI = {
    en: {
      launcher: 'Ask BIT', title: 'BIT Admission Assistant', sub: 'Usually answers instantly',
      placeholder: 'Type your question…', send: 'Send', close: 'Close chat',
      hello: 'Namaste! I can help with courses, seats, eligibility, admission, documents, scholarships and contact details. What would you like to know?',
      fallback: 'Sorry, I don\'t have that information. Our admissions desk can answer it. Send your question on WhatsApp or call us.',
      wa: 'Ask on WhatsApp', call: 'Call ' + PHONE_SHOW, open: 'Open',
      chips: ['Courses & seats', 'Eligibility', 'Admission enquiry', 'Documents', 'Fees', 'Scholarships', 'Location', 'Contact']
    },
    or: {
      launcher: 'BIT କୁ ପଚାରନ୍ତୁ', title: 'BIT ଭର୍ତ୍ତି ସହାୟକ', sub: 'ସାଧାରଣତଃ ତୁରନ୍ତ ଉତ୍ତର ଦିଏ',
      placeholder: 'ଆପଣଙ୍କ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ…', send: 'ପଠାନ୍ତୁ', close: 'ବନ୍ଦ କରନ୍ତୁ',
      hello: 'ନମସ୍କାର! ମୁଁ ପାଠ୍ୟକ୍ରମ, ଆସନ, ଯୋଗ୍ୟତା, ଭର୍ତ୍ତି, କାଗଜପତ୍ର, ବୃତ୍ତି ଓ ଯୋଗାଯୋଗ ବିଷୟରେ ସାହାଯ୍ୟ କରିପାରିବି। ଆପଣ କ’ଣ ଜାଣିବାକୁ ଚାହାଁନ୍ତି?',
      fallback: 'କ୍ଷମା କରନ୍ତୁ, ଏହି ତଥ୍ୟ ମୋ ପାଖରେ ନାହିଁ। ଆମ ଭର୍ତ୍ତି ବିଭାଗ ଉତ୍ତର ଦେଇପାରିବେ। WhatsApp ରେ ପ୍ରଶ୍ନ ପଠାନ୍ତୁ କିମ୍ବା ଫୋନ୍ କରନ୍ତୁ।',
      wa: 'WhatsApp ରେ ପଚାରନ୍ତୁ', call: 'ଫୋନ୍ କରନ୍ତୁ ' + PHONE_SHOW, open: 'ଖୋଲନ୍ତୁ',
      chips: ['ପାଠ୍ୟକ୍ରମ ଓ ଆସନ', 'ଯୋଗ୍ୟତା', 'ଭର୍ତ୍ତି ଜିଜ୍ଞାସା', 'କାଗଜପତ୍ର', 'ଫି', 'ବୃତ୍ତି', 'ଠିକଣା', 'ଯୋଗାଯୋଗ']
    },
    hi: {
      launcher: 'BIT से पूछें', title: 'BIT प्रवेश सहायक', sub: 'आमतौर पर तुरंत जवाब देता है',
      placeholder: 'अपना सवाल लिखें…', send: 'भेजें', close: 'बंद करें',
      hello: 'नमस्ते! मैं कोर्स, सीटें, योग्यता, प्रवेश, दस्तावेज़, छात्रवृत्ति और संपर्क के बारे में मदद कर सकता हूँ। आप क्या जानना चाहते हैं?',
      fallback: 'माफ़ कीजिए, यह जानकारी मेरे पास नहीं है। हमारा प्रवेश विभाग इसका जवाब दे सकता है। अपना सवाल WhatsApp पर भेजें या कॉल करें।',
      wa: 'WhatsApp पर पूछें', call: 'कॉल करें ' + PHONE_SHOW, open: 'खोलें',
      chips: ['कोर्स और सीटें', 'योग्यता', 'प्रवेश जानकारी', 'दस्तावेज़', 'फीस', 'छात्रवृत्ति', 'पता', 'संपर्क']
    }
  };
  // Which intent each quick-reply chip opens (same order as the chips above)
  var CHIP_INTENTS = ['courses', 'eligibility', 'apply', 'documents', 'fees', 'scholarship', 'location', 'contact'];

  // ---------- Knowledge (only facts published on bitbargaon.in) ----------
  var INTENTS = [
    {
      id: 'greet',
      keys: ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'good morning', 'good evening', 'ନମସ୍କାର', 'ନମସ୍ତେ', 'नमस्ते', 'नमस्कार', 'हेलो'],
      en: 'Namaste! Ask me about courses, seats, eligibility, admission, documents, scholarships or how to reach us.',
      or: 'ନମସ୍କାର! ପାଠ୍ୟକ୍ରମ, ଆସନ, ଯୋଗ୍ୟତା, ଭର୍ତ୍ତି, କାଗଜପତ୍ର, ବୃତ୍ତି କିମ୍ବା ଯୋଗାଯୋଗ ବିଷୟରେ ପଚାରନ୍ତୁ।',
      hi: 'नमस्ते! कोर्स, सीटें, योग्यता, प्रवेश, दस्तावेज़, छात्रवृत्ति या संपर्क के बारे में पूछें।'
    },
    {
      id: 'thanks',
      keys: ['thank', 'thanks', 'thx', 'dhanyabad', 'dhanyavad', 'shukriya', 'ଧନ୍ୟବାଦ', 'धन्यवाद', 'शुक्रिया'],
      en: 'You\'re welcome! All the best for your admission.',
      or: 'ସ୍ୱାଗତ! ଆପଣଙ୍କ ଭର୍ତ୍ତି ପାଇଁ ଶୁଭେଚ୍ଛା।',
      hi: 'आपका स्वागत है! आपके प्रवेश के लिए शुभकामनाएँ।'
    },
    {
      id: 'courses',
      keys: ['course', 'courses', 'branch', 'branches', 'program', 'programme', 'diploma', 'department', 'stream', 'seat', 'seats', 'intake', 'kitna seat', 'kete seat',
             'ପାଠ୍ୟକ୍ରମ', 'କୋର୍ସ', 'ଶାଖା', 'ବ୍ରାଞ୍ଚ', 'ଆସନ', 'ସିଟ୍', 'ସିଟ', 'ଡିପ୍ଲୋମା',
             'कोर्स', 'पाठ्यक्रम', 'ब्रांच', 'शाखा', 'सीट', 'सीटें', 'डिप्लोमा'],
      en: '3-year (6 semester) diplomas, AICTE approved and affiliated to SCTE&VT:<ul><li>Mechanical Engineering: 120 seats</li><li>Electrical Engineering: 120 seats</li><li>Mining Engineering: 60 seats</li><li>Civil Engineering: 30 seats</li><li>AI & Machine Learning: 30 seats</li></ul>Total 360 seats. We also offer MBA and BBA, affiliated to BPUT.',
      or: '୩ ବର୍ଷ (୬ ସେମିଷ୍ଟାର) ଡିପ୍ଲୋମା, AICTE ଅନୁମୋଦିତ ଓ SCTE&VT ସହ ସମ୍ବନ୍ଧିତ:<ul><li>Mechanical Engineering: ୧୨୦ ଆସନ</li><li>Electrical Engineering: ୧୨୦ ଆସନ</li><li>Mining Engineering: ୬୦ ଆସନ</li><li>Civil Engineering: ୩୦ ଆସନ</li><li>AI & Machine Learning: ୩୦ ଆସନ</li></ul>ମୋଟ ୩୬୦ ଆସନ। ଏହା ସହ BPUT ସହ ସମ୍ବନ୍ଧିତ MBA ଓ BBA ମଧ୍ୟ ଅଛି।',
      hi: '3 साल (6 सेमेस्टर) के डिप्लोमा, AICTE से मान्यता प्राप्त और SCTE&VT से संबद्ध:<ul><li>Mechanical Engineering: 120 सीटें</li><li>Electrical Engineering: 120 सीटें</li><li>Mining Engineering: 60 सीटें</li><li>Civil Engineering: 30 सीटें</li><li>AI & Machine Learning: 30 सीटें</li></ul>कुल 360 सीटें। साथ ही BPUT से संबद्ध MBA और BBA भी उपलब्ध हैं।',
      link: 'academics'
    },
    {
      id: 'mechanical',
      keys: ['mechanical', 'mech', 'ମେକାନିକାଲ', 'मैकेनिकल'],
      en: 'Diploma in Mechanical Engineering: 120 seats, 3 years. It covers the design, building and testing of machines, engines, tools and thermal devices.',
      or: 'Mechanical Engineering ଡିପ୍ଲୋମା: ୧୨୦ ଆସନ, ୩ ବର୍ଷ। ମେସିନ୍, ଇଞ୍ଜିନ୍, ଉପକରଣର ଡିଜାଇନ୍, ନିର୍ମାଣ ଓ ପରୀକ୍ଷଣ ଶିଖାଯାଏ।',
      hi: 'Mechanical Engineering डिप्लोमा: 120 सीटें, 3 साल। इसमें मशीन, इंजन, औज़ार और थर्मल उपकरणों का डिज़ाइन, निर्माण और परीक्षण सिखाया जाता है।',
      link: 'academics'
    },
    {
      id: 'electrical',
      keys: ['electrical', 'ele', 'ଇଲେକ୍ଟ୍ରିକାଲ', 'इलेक्ट्रिकल'],
      en: 'Diploma in Electrical Engineering: 120 seats, 3 years. It covers electricity, power generation and distribution, electronics and industrial drives.',
      or: 'Electrical Engineering ଡିପ୍ଲୋମା: ୧୨୦ ଆସନ, ୩ ବର୍ଷ। ବିଦ୍ୟୁତ୍, ବିଦ୍ୟୁତ୍ ଉତ୍ପାଦନ ଓ ବଣ୍ଟନ, ଇଲେକ୍ଟ୍ରୋନିକ୍ସ ଓ ଶିଳ୍ପ ଡ୍ରାଇଭ୍ ଶିଖାଯାଏ।',
      hi: 'Electrical Engineering डिप्लोमा: 120 सीटें, 3 साल। इसमें बिजली, बिजली उत्पादन और वितरण, इलेक्ट्रॉनिक्स और औद्योगिक ड्राइव सिखाए जाते हैं।',
      link: 'academics'
    },
    {
      id: 'mining',
      keys: ['mining', 'mine', 'mines', 'ମାଇନିଂ', 'ଖଣି', 'माइनिंग', 'खनन'],
      en: 'Diploma in Mining Engineering: 60 seats, 3 years. It trains students in opencast and underground mining, mine surveying, geology, environmental management and DGMS rules.',
      or: 'Mining Engineering ଡିପ୍ଲୋମା: ୬୦ ଆସନ, ୩ ବର୍ଷ। ଖୋଲା ଓ ଭୂତଳ ଖଣି, ଖଣି ସର୍ଭେ, ଭୂବିଜ୍ଞାନ, ପରିବେଶ ପରିଚାଳନା ଓ DGMS ନିୟମ ଶିଖାଯାଏ।',
      hi: 'Mining Engineering डिप्लोमा: 60 सीटें, 3 साल। इसमें ओपनकास्ट और भूमिगत खनन, माइन सर्वे, भूविज्ञान, पर्यावरण प्रबंधन और DGMS नियम सिखाए जाते हैं।',
      link: 'academics'
    },
    {
      id: 'civil',
      keys: ['civil', 'ସିଭିଲ', 'सिविल'],
      en: 'Diploma in Civil Engineering: 30 seats, 3 years. It covers planning, design, estimation and supervision of buildings, roads, bridges and water supply.',
      or: 'Civil Engineering ଡିପ୍ଲୋମା: ୩୦ ଆସନ, ୩ ବର୍ଷ। ଘର, ରାସ୍ତା, ପୋଲ ଓ ଜଳ ଯୋଗାଣର ଯୋଜନା, ଡିଜାଇନ୍, ଆକଳନ ଓ ତଦାରଖ ଶିଖାଯାଏ।',
      hi: 'Civil Engineering डिप्लोमा: 30 सीटें, 3 साल। इसमें भवन, सड़क, पुल और जल आपूर्ति की योजना, डिज़ाइन, अनुमान और निगरानी सिखाई जाती है।',
      link: 'academics'
    },
    {
      id: 'aiml',
      keys: ['aiml', 'ai ml', 'ai&ml', 'ai & ml', 'artificial', 'machine learning', 'computer science', 'ଆର୍ଟିଫିସିଆଲ', 'କମ୍ପ୍ୟୁଟର', 'आर्टिफिशियल', 'कंप्यूटर', 'मशीन लर्निंग'],
      en: 'Diploma in AI & Machine Learning: 30 seats, 3 years. It covers building intelligent programs, predictive modelling, data science and automated decision-making.',
      or: 'AI & Machine Learning ଡିପ୍ଲୋମା: ୩୦ ଆସନ, ୩ ବର୍ଷ। ବୁଦ୍ଧିମାନ ପ୍ରୋଗ୍ରାମ, ପୂର୍ବାନୁମାନ ମଡେଲ ଓ ଡାଟା ସାଇନ୍ସ ଶିଖାଯାଏ।',
      hi: 'AI & Machine Learning डिप्लोमा: 30 सीटें, 3 साल। इसमें बुद्धिमान प्रोग्राम, प्रेडिक्टिव मॉडलिंग और डेटा साइंस सिखाए जाते हैं।',
      link: 'academics'
    },
    {
      id: 'mba',
      keys: ['mba', 'bba', 'management', 'business', 'ମ୍ୟାନେଜମେଣ୍ଟ', 'मैनेजमेंट', 'प्रबंधन'],
      en: 'We offer MBA (Master of Business Administration) and BBA (Bachelor of Business Administration), affiliated to Biju Patnaik University of Technology (BPUT). For seats, duration and eligibility, please ask the admissions desk.',
      or: 'BPUT ସହ ସମ୍ବନ୍ଧିତ MBA ଓ BBA ପାଠ୍ୟକ୍ରମ ଅଛି। ଆସନ, ଅବଧି ଓ ଯୋଗ୍ୟତା ପାଇଁ ଭର୍ତ୍ତି ବିଭାଗକୁ ପଚାରନ୍ତୁ।',
      hi: 'BPUT से संबद्ध MBA और BBA उपलब्ध हैं। सीटें, अवधि और योग्यता के लिए कृपया प्रवेश विभाग से पूछें।',
      handoff: true
    },
    {
      id: 'eligibility',
      keys: ['eligib', 'qualification', 'criteria', 'who can', '10th', 'matric', 'hsc', '12th', '+2', 'plus two', 'iti', 'lateral', 'second year', '2nd year', 'jogyata', 'yogyata',
             'ଯୋଗ୍ୟତା', 'ଦଶମ', 'ମାଟ୍ରିକ', '+୨', 'ଲାଟେରାଲ', 'ଆଇଟିଆଇ',
             'योग्यता', 'पात्रता', 'दसवीं', '10वीं', '12वीं', 'लेटरल', 'आईटीआई'],
      en: '<b>1st year:</b> passed 10th with Mathematics and Science.<br><b>Lateral entry (2nd year):</b> passed +2 Science or ITI.',
      or: '<b>ପ୍ରଥମ ବର୍ଷ:</b> ଗଣିତ ଓ ବିଜ୍ଞାନ ସହ ଦଶମ ପାସ୍।<br><b>ଲାଟେରାଲ ଏଣ୍ଟ୍ରି (ଦ୍ୱିତୀୟ ବର୍ଷ):</b> +୨ ବିଜ୍ଞାନ କିମ୍ବା ITI ପାସ୍।',
      hi: '<b>पहला वर्ष:</b> गणित और विज्ञान के साथ 10वीं पास।<br><b>लेटरल एंट्री (दूसरा वर्ष):</b> +2 विज्ञान या ITI पास।'
    },
    {
      id: 'apply',
      keys: ['admission', 'apply', 'application', 'how to join', 'join', 'enrol', 'enroll', 'sams', 'counsel', 'spot', 'form', 'forms', 'bharti', 'bhorti', 'dakhila', 'nam lekha', 'namlekha',
             'ଭର୍ତ୍ତି', 'ନାମଲେଖା', 'ଆବେଦନ', 'ଫର୍ମ', 'ସାମ୍ସ',
             'प्रवेश', 'एडमिशन', 'दाखिला', 'आवेदन', 'फॉर्म', 'भर्ती'],
      en: 'Admissions 2026-27 are closed. Enquiries for 2027-28 are welcome.<br>1. <b>SAMS Odisha:</b> when the 2027-28 Common Application Form opens, fill it online and choose Bargaon Institute of Technology (BIT) in choice filling.<br>2. <b>Enquire now:</b> call or WhatsApp the admissions desk for 2027-28 details.<br>SAMS helpline: 155335 / 1800-345-6770 (6 AM to 10 PM).',
      or: '୨୦୨୬-୨୭ ଭର୍ତ୍ତି ବନ୍ଦ ହୋଇଛି। ୨୦୨୭-୨୮ ପାଇଁ ଜିଜ୍ଞାସା ସ୍ୱାଗତ।<br>୧. <b>SAMS Odisha:</b> ୨୦୨୭-୨୮ Common Application Form ଖୋଲିଲେ ଅନଲାଇନ୍ ପୂରଣ କରି choice filling ରେ Bargaon Institute of Technology (BIT) ବାଛନ୍ତୁ।<br>୨. <b>ଏବେ ଜିଜ୍ଞାସା କରନ୍ତୁ:</b> ୨୦୨୭-୨୮ ବିଷୟରେ ଜାଣିବାକୁ ଭର୍ତ୍ତି ବିଭାଗକୁ ଫୋନ୍ କିମ୍ବା WhatsApp କରନ୍ତୁ।<br>SAMS ହେଲ୍ପଲାଇନ୍: 155335 / 1800-345-6770 (ସକାଳ ୬ଟାରୁ ରାତି ୧୦ଟା)।',
      hi: '2026-27 के प्रवेश बंद हो चुके हैं। 2027-28 के लिए पूछताछ का स्वागत है।<br>1. <b>SAMS Odisha:</b> 2027-28 का Common Application Form खुलने पर ऑनलाइन भरें और choice filling में Bargaon Institute of Technology (BIT) चुनें।<br>2. <b>अभी पूछें:</b> 2027-28 की जानकारी के लिए प्रवेश विभाग को कॉल या WhatsApp करें।<br>SAMS हेल्पलाइन: 155335 / 1800-345-6770 (सुबह 6 से रात 10 बजे)।',
      link: 'sams', handoff: true
    },
    {
      id: 'documents',
      keys: ['document', 'documents', 'papers', 'certificate', 'marksheet', 'aadhaar', 'aadhar', 'photo', 'kagaj', 'kagaz',
             'କାଗଜପତ୍ର', 'ଡକ୍ୟୁମେଣ୍ଟ', 'ମାର୍କସିଟ୍', 'ଆଧାର', 'ପ୍ରମାଣପତ୍ର',
             'दस्तावेज़', 'दस्तावेज', 'कागज़', 'कागज', 'मार्कशीट', 'आधार', 'प्रमाणपत्र'],
      en: 'Bring these originals to the Bargaon campus:<ul><li>10th / 12th / ITI marksheets</li><li>Aadhaar card</li><li>Passport-size photographs</li></ul>',
      or: 'ଏହି ମୂଳ କାଗଜପତ୍ର ବରଗାଁ କ୍ୟାମ୍ପସକୁ ଆଣନ୍ତୁ:<ul><li>ଦଶମ / +୨ / ITI ମାର୍କସିଟ୍</li><li>ଆଧାର କାର୍ଡ</li><li>ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ</li></ul>',
      hi: 'ये मूल दस्तावेज़ बरगाँव कैंपस लेकर आएँ:<ul><li>10वीं / 12वीं / ITI मार्कशीट</li><li>आधार कार्ड</li><li>पासपोर्ट साइज़ फोटो</li></ul>'
    },
    {
      id: 'fees',
      keys: ['fee', 'fees', 'cost', 'charge', 'price', 'kitna paisa', 'kete tanka', 'tuition', 'paisa', 'tanka',
             'ଫି', 'ଦେୟ', 'ଟଙ୍କା', 'ଖର୍ଚ୍ଚ',
             'फीस', 'शुल्क', 'पैसा', 'पैसे', 'खर्च'],
      en: 'The fee structure is not published on the website. Please ask the admissions desk for the current fees. Eligible students can also apply for scholarships and the Tuition Fee Waiver (TFW) scheme.',
      or: 'ଫି ବିବରଣୀ ୱେବସାଇଟରେ ନାହିଁ। ବର୍ତ୍ତମାନର ଫି ପାଇଁ ଭର୍ତ୍ତି ବିଭାଗକୁ ପଚାରନ୍ତୁ। ଯୋଗ୍ୟ ଛାତ୍ରଛାତ୍ରୀ ବୃତ୍ତି ଓ Tuition Fee Waiver (TFW) ପାଇଁ ଆବେଦନ କରିପାରିବେ।',
      hi: 'फीस की जानकारी वेबसाइट पर नहीं है। मौजूदा फीस के लिए कृपया प्रवेश विभाग से पूछें। योग्य छात्र छात्रवृत्ति और Tuition Fee Waiver (TFW) के लिए आवेदन कर सकते हैं।',
      handoff: true
    },
    {
      id: 'scholarship',
      keys: ['scholarship', 'scholar', 'stipend', 'prerana', 'medhabruti', 'nsp', 'tfw', 'waiver', 'chatravriti', 'britti',
             'ବୃତ୍ତି', 'ସ୍କଲାରସିପ୍', 'ସ୍କଲାରଶିପ୍', 'ପ୍ରେରଣା', 'ମେଧାବୃତ୍ତି',
             'छात्रवृत्ति', 'स्कॉलरशिप', 'वजीफा'],
      en: 'We help students with these scholarships:<ul><li>Odisha State Scholarship Portal (PRERANA, Medhabruti)</li><li>National Scholarship Portal (central schemes)</li><li>Tuition Fee Waiver (TFW) scheme under SCTE&VT</li></ul>',
      or: 'ଏହି ବୃତ୍ତି ପାଇଁ ଆମେ ସାହାଯ୍ୟ କରୁ:<ul><li>Odisha State Scholarship Portal (PRERANA, Medhabruti)</li><li>National Scholarship Portal (କେନ୍ଦ୍ରୀୟ ଯୋଜନା)</li><li>SCTE&VT ଅଧୀନରେ Tuition Fee Waiver (TFW)</li></ul>',
      hi: 'हम इन छात्रवृत्तियों में मदद करते हैं:<ul><li>Odisha State Scholarship Portal (PRERANA, Medhabruti)</li><li>National Scholarship Portal (केंद्रीय योजनाएँ)</li><li>SCTE&VT के तहत Tuition Fee Waiver (TFW)</li></ul>',
      link: 'scholarship'
    },
    {
      id: 'approval',
      keys: ['aicte', 'approved', 'approval', 'affiliat', 'recogni', 'scte', 'scte&vt', 'bput', 'dtet', 'valid', 'govt', 'government',
             'ଅନୁମୋଦନ', 'ମାନ୍ୟତା', 'ସରକାରୀ', 'मान्यता', 'संबद्ध', 'सरकारी', 'अनुमोदित'],
      en: 'BIT is approved by AICTE, New Delhi. The diplomas are affiliated to SCTE&VT, Govt. of Odisha, and the MBA and BBA to BPUT, Odisha.',
      or: 'BIT AICTE, New Delhi ଦ୍ୱାରା ଅନୁମୋଦିତ। ଡିପ୍ଲୋମା SCTE&VT, ଓଡ଼ିଶା ସରକାର ସହ ଏବଂ MBA ଓ BBA BPUT, ଓଡ଼ିଶା ସହ ସମ୍ବନ୍ଧିତ।',
      hi: 'BIT को AICTE, नई दिल्ली से मान्यता प्राप्त है। डिप्लोमा SCTE&VT, ओडिशा सरकार से और MBA व BBA BPUT, ओडिशा से संबद्ध हैं।'
    },
    {
      id: 'location',
      keys: ['where', 'location', 'address', 'map', 'maps', 'direction', 'reach', 'route', 'kahan', 'kauthi', 'bhubaneswar office',
             'ଠିକଣା', 'କେଉଁଠି', 'କୁଆଡେ', 'ସ୍ଥାନ', 'ରାସ୍ତା',
             'पता', 'कहाँ', 'कहां', 'स्थान', 'रास्ता'],
      en: '<b>Campus:</b> At/Po: Bargaon, Dist: Sundargarh, Odisha 770016.<br><b>Administrative office:</b> Jaydev Vihar, near Biju Patnaik College, Bhubaneswar.',
      or: '<b>କ୍ୟାମ୍ପସ:</b> At/Po: Bargaon, Dist: Sundargarh, Odisha 770016।<br><b>ପ୍ରଶାସନିକ କାର୍ଯ୍ୟାଳୟ:</b> Jaydev Vihar, Biju Patnaik College ନିକଟ, ଭୁବନେଶ୍ୱର।',
      hi: '<b>कैंपस:</b> At/Po: Bargaon, Dist: Sundargarh, Odisha 770016।<br><b>प्रशासनिक कार्यालय:</b> Jaydev Vihar, Biju Patnaik College के पास, भुवनेश्वर।',
      link: 'maps'
    },
    {
      id: 'contact',
      keys: ['contact', 'phone', 'call', 'number', 'mobile', 'email', 'mail', 'gmail', 'whatsapp', 'helpline', 'talk',
             'ଯୋଗାଯୋଗ', 'ଫୋନ୍', 'ନମ୍ବର', 'ଇମେଲ', 'संपर्क', 'फोन', 'नंबर', 'ईमेल', 'मोबाइल'],
      en: '<b>Admissions:</b> <a href="tel:+917327078543">+91-7327078543</a><br><b>Counselling:</b> <a href="tel:+919668464875">+91-9668464875</a><br><b>Bhubaneswar office:</b> <a href="tel:+919040178545">+91-9040178545</a><br><b>Email:</b> <a href="mailto:bitbargaon2026@gmail.com">bitbargaon2026@gmail.com</a>',
      or: '<b>ଭର୍ତ୍ତି:</b> <a href="tel:+917327078543">+91-7327078543</a><br><b>ପରାମର୍ଶ:</b> <a href="tel:+919668464875">+91-9668464875</a><br><b>ଭୁବନେଶ୍ୱର କାର୍ଯ୍ୟାଳୟ:</b> <a href="tel:+919040178545">+91-9040178545</a><br><b>ଇମେଲ:</b> <a href="mailto:bitbargaon2026@gmail.com">bitbargaon2026@gmail.com</a>',
      hi: '<b>प्रवेश:</b> <a href="tel:+917327078543">+91-7327078543</a><br><b>काउंसलिंग:</b> <a href="tel:+919668464875">+91-9668464875</a><br><b>भुवनेश्वर कार्यालय:</b> <a href="tel:+919040178545">+91-9040178545</a><br><b>ईमेल:</b> <a href="mailto:bitbargaon2026@gmail.com">bitbargaon2026@gmail.com</a>',
      handoff: true
    },
    {
      id: 'facilities',
      keys: ['facilit', 'lab', 'labs', 'library', 'bus', 'transport', 'canteen', 'food', 'medical', 'classroom', 'infrastructure', 'acre', 'wifi', 'wi-fi',
             'ସୁବିଧା', 'ଲାଇବ୍ରେରୀ', 'ପାଠାଗାର', 'ବସ୍', 'ଲ୍ୟାବ', 'ଖାଦ୍ୟ',
             'सुविधा', 'सुविधाएँ', 'लाइब्रेरी', 'पुस्तकालय', 'बस', 'लैब', 'कैंटीन', 'खाना'],
      en: 'The 150-acre campus has:<ul><li>Engineering, science and humanities labs</li><li>Central digital library</li><li>Classrooms and a conference hall</li><li>Bus transport</li><li>Food court and medical care</li></ul>',
      or: '୧୫୦ ଏକର କ୍ୟାମ୍ପସରେ ଅଛି:<ul><li>ଇଞ୍ଜିନିୟରିଂ, ବିଜ୍ଞାନ ଓ ମାନବିକୀ ଲ୍ୟାବ</li><li>କେନ୍ଦ୍ରୀୟ ଡିଜିଟାଲ ପାଠାଗାର</li><li>ଶ୍ରେଣୀଗୃହ ଓ ସମ୍ମିଳନୀ କକ୍ଷ</li><li>ବସ୍ ସୁବିଧା</li><li>ଫୁଡ୍ କୋର୍ଟ ଓ ଚିକିତ୍ସା ସୁବିଧା</li></ul>',
      hi: '150 एकड़ के कैंपस में हैं:<ul><li>इंजीनियरिंग, विज्ञान और मानविकी लैब</li><li>केंद्रीय डिजिटल लाइब्रेरी</li><li>क्लासरूम और कॉन्फ्रेंस हॉल</li><li>बस सुविधा</li><li>फूड कोर्ट और चिकित्सा सुविधा</li></ul>',
      link: 'facilities'
    },
    {
      id: 'hostel',
      keys: ['hostel', 'stay', 'accommodation', 'room', 'mess', 'ଛାତ୍ରାବାସ', 'ହଷ୍ଟେଲ', 'ରହିବା', 'हॉस्टल', 'छात्रावास', 'रहने'],
      en: 'Hostel details are not on the website yet. Please ask the admissions desk about hostel and accommodation.',
      or: 'ଛାତ୍ରାବାସ ବିବରଣୀ ୱେବସାଇଟରେ ଏବେ ନାହିଁ। ଛାତ୍ରାବାସ ଓ ରହିବା ବିଷୟରେ ଭର୍ତ୍ତି ବିଭାଗକୁ ପଚାରନ୍ତୁ।',
      hi: 'हॉस्टल की जानकारी अभी वेबसाइट पर नहीं है। हॉस्टल और रहने की व्यवस्था के बारे में कृपया प्रवेश विभाग से पूछें।',
      handoff: true
    },
    {
      id: 'placement',
      keys: ['placement', 'job', 'jobs', 'career', 'company', 'companies', 'recruit', 'internship', 'training', 'salary', 'package', 'naukri', 'chakiri',
             'ଚାକିରି', 'ପ୍ଲେସମେଣ୍ଟ', 'କମ୍ପାନୀ', 'ତାଲିମ', 'नौकरी', 'प्लेसमेंट', 'कंपनी', 'इंटर्नशिप', 'ट्रेनिंग'],
      en: 'Our Training & Placement Cell prepares students for careers with training programmes, industry internships and placement support.',
      or: 'ଆମର Training & Placement Cell ତାଲିମ, ଶିଳ୍ପ ଇଣ୍ଟର୍ନସିପ୍ ଓ ପ୍ଲେସମେଣ୍ଟ ସହାୟତା ମାଧ୍ୟମରେ ଛାତ୍ରଛାତ୍ରୀଙ୍କୁ କ୍ୟାରିୟର ପାଇଁ ପ୍ରସ୍ତୁତ କରେ।',
      hi: 'हमारा Training & Placement Cell ट्रेनिंग, इंडस्ट्री इंटर्नशिप और प्लेसमेंट सहायता से छात्रों को करियर के लिए तैयार करता है।',
      link: 'placement'
    },
    {
      id: 'portal',
      keys: ['portal', 'login', 'attendance', 'result', 'marks', 'student portal', 'ପୋର୍ଟାଲ', 'ଉପସ୍ଥାନ', 'ଫଳାଫଳ', 'पोर्टल', 'हाजिरी', 'उपस्थिति', 'रिजल्ट', 'परिणाम'],
      en: 'Enrolled students can check attendance, marks, semester records and notices on the Student Information Portal. Minimum attendance required: 75%. For portal access, please contact the college office.',
      or: 'ନାମଲେଖା ଛାତ୍ରଛାତ୍ରୀ Student Information Portal ରେ ଉପସ୍ଥାନ, ମାର୍କ, ସେମିଷ୍ଟାର ରେକର୍ଡ ଓ ବିଜ୍ଞପ୍ତି ଦେଖିପାରିବେ। ସର୍ବନିମ୍ନ ୭୫% ଉପସ୍ଥାନ ଆବଶ୍ୟକ। ପୋର୍ଟାଲ ବ୍ୟବହାର ପାଇଁ କଲେଜ ଅଫିସ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।',
      hi: 'नामांकित छात्र Student Information Portal पर हाजिरी, अंक, सेमेस्टर रिकॉर्ड और सूचनाएँ देख सकते हैं। न्यूनतम 75% हाजिरी ज़रूरी है। पोर्टल के लिए कॉलेज कार्यालय से संपर्क करें।',
      link: 'contact'
    },
    {
      id: 'committee',
      keys: ['ragging', 'anti-ragging', 'grievance', 'complaint', 'women', 'safety', 'rti', 'disclosure', 'committee',
             'ର୍ୟାଗିଂ', 'ଅଭିଯୋଗ', 'ସୁରକ୍ଷା', 'रैगिंग', 'शिकायत', 'सुरक्षा', 'समिति'],
      en: 'BIT has an Anti-Ragging Committee, a Grievance Redressal Cell, an Internal Complaint Committee (women\'s cell), an SC & ST Committee and an RTI Cell. Their orders are on the Committees page.',
      or: 'BIT ରେ Anti-Ragging Committee, Grievance Cell, Internal Complaint Committee (ମହିଳା ସେଲ୍), SC & ST Committee ଓ RTI Cell ଅଛି। ବିବରଣୀ Committees ପୃଷ୍ଠାରେ ଅଛି।',
      hi: 'BIT में Anti-Ragging Committee, Grievance Cell, Internal Complaint Committee (महिला सेल), SC & ST Committee और RTI Cell हैं। विवरण Committees पेज पर है।',
      link: 'committee'
    },
    {
      id: 'about',
      keys: ['about bit', 'about college', 'about the college', 'principal', 'chairman', 'established', 'estd', 'trust', 'founded', 'who runs', 'director',
             'ପ୍ରତିଷ୍ଠା', 'ଅଧ୍ୟକ୍ଷ', 'ପ୍ରିନ୍ସିପାଲ', 'स्थापना', 'प्रिंसिपल', 'प्राचार्य', 'अध्यक्ष'],
      en: 'Bargaon Institute of Technology was established in 2026 by the Sebati Devi Foundation under Badagan Institutional Group (BIG). Chairman: Dr. Arun Kumar Nayak. Principal (Diploma): Mr. Akash Sahu.',
      or: 'Bargaon Institute of Technology ୨୦୨୬ ରେ Badagan Institutional Group (BIG) ଅଧୀନରେ Sebati Devi Foundation ଦ୍ୱାରା ପ୍ରତିଷ୍ଠିତ। ଅଧ୍ୟକ୍ଷ: Dr. Arun Kumar Nayak। ପ୍ରିନ୍ସିପାଲ (ଡିପ୍ଲୋମା): Mr. Akash Sahu।',
      hi: 'Bargaon Institute of Technology की स्थापना 2026 में Badagan Institutional Group (BIG) के तहत Sebati Devi Foundation ने की। अध्यक्ष: Dr. Arun Kumar Nayak। प्राचार्य (डिप्लोमा): Mr. Akash Sahu।',
      link: 'about'
    }
  ];

  // Topic questions (fees, eligibility...) outrank a branch name, and a branch
  // name outranks the general course list.
  var WEIGHT = { courses: 0.5, mechanical: 1.5, electrical: 1.5, mining: 1.5, civil: 1.5, aiml: 1.5, mba: 1.5,
    eligibility: 2, apply: 2, documents: 2, fees: 2, scholarship: 2, hostel: 2, placement: 2, facilities: 2,
    portal: 2, committee: 2, location: 2, contact: 2, approval: 2 };

  var LINK_LABEL = {
    academics: { en: 'All programmes', or: 'ସମସ୍ତ ପାଠ୍ୟକ୍ରମ', hi: 'सभी कोर्स' },
    sams: { en: 'SAMS Odisha portal', or: 'SAMS Odisha ପୋର୍ଟାଲ', hi: 'SAMS Odisha पोर्टल' },
    scholarship: { en: 'State scholarship portal', or: 'ରାଜ୍ୟ ବୃତ୍ତି ପୋର୍ଟାଲ', hi: 'राज्य छात्रवृत्ति पोर्टल' },
    maps: { en: 'Directions on Google Maps', or: 'Google Maps ରେ ରାସ୍ତା', hi: 'Google Maps पर रास्ता' },
    facilities: { en: 'Facilities page', or: 'ସୁବିଧା ପୃଷ୍ଠା', hi: 'सुविधाएँ पेज' },
    placement: { en: 'Placement page', or: 'ପ୍ଲେସମେଣ୍ଟ ପୃଷ୍ଠା', hi: 'प्लेसमेंट पेज' },
    committee: { en: 'Committees page', or: 'Committees ପୃଷ୍ଠା', hi: 'Committees पेज' },
    about: { en: 'About the institute', or: 'ଅନୁଷ୍ଠାନ ବିଷୟରେ', hi: 'संस्थान के बारे में' }
  };

  // ---------- state ----------
  var lang = 'en';
  try { var saved = localStorage.getItem('bitChatLang'); if (saved && UI[saved]) lang = saved; } catch (e) {}

  // ---------- helpers ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function detectLang(text) {
    if (/[଀-୿]/.test(text)) return 'or';
    if (/[ऀ-ॿ]/.test(text)) return 'hi';
    return null;
  }
  function match(text) {
    var t = ' ' + text.toLowerCase().replace(/[?!.,;:()]/g, ' ').replace(/\s+/g, ' ') + ' ';
    var best = null, bestScore = 0;
    INTENTS.forEach(function (it) {
      var score = 0;
      it.keys.forEach(function (k) {
        var key = k.toLowerCase();
        // short Latin keys (4 letters or fewer) must match a whole word; others can match inside words
        var hit = (/^[a-z0-9+&]{1,4}$/.test(key)) ? t.indexOf(' ' + key + ' ') !== -1 : t.indexOf(key) !== -1;
        if (hit) score += ((key.length > 4 || /^[a-z0-9+&]{1,4}$/.test(key)) ? 2 : 1) * (WEIGHT[it.id] || 1);
      });
      if (score > bestScore) { bestScore = score; best = it; }
    });
    return best;
  }
  function waLink(question) {
    var msg = 'Hello BIT Bargaon, I have a question about admission 2027-28.' + (question ? '\n' + question : '');
    return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg);
  }

  // ---------- styles ----------
  var css = '' +
    '.bitc-launch{position:fixed;right:20px;bottom:20px;z-index:9990;display:flex;align-items:center;gap:8px;background:#0b1f4b;color:#fff;border:2px solid #c59b27;border-radius:999px;padding:12px 18px 12px 14px;font:600 15px/1 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(11,31,75,.3)}' +
    '.bitc-launch:hover{background:#13306e}.bitc-launch:focus-visible,.bitc-panel button:focus-visible,.bitc-panel input:focus-visible,.bitc-panel a:focus-visible{outline:3px solid #c59b27;outline-offset:2px}' +
    '.bitc-launch svg{width:22px;height:22px;fill:#c59b27;flex:none}' +
    '.bitc-panel{position:fixed;right:20px;bottom:20px;z-index:9991;width:370px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 40px);display:none;flex-direction:column;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 16px 48px rgba(11,31,75,.35);font:15px/1.5 system-ui,-apple-system,"Segoe UI","Noto Sans Oriya","Noto Sans Devanagari",sans-serif;color:#1b2440}' +
    '.bitc-panel.open{display:flex}' +
    '.bitc-head{background:#0b1f4b;color:#fff;padding:14px 14px 12px;border-bottom:3px solid #c59b27}' +
    '.bitc-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}' +
    '.bitc-head b{display:block;font-size:16px}.bitc-head small{color:#c9d1ea;font-size:12.5px}' +
    '.bitc-x{background:none;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer;padding:2px 6px;border-radius:6px}' +
    '.bitc-langs{display:flex;gap:6px;margin-top:10px}' +
    '.bitc-langs button{flex:1;background:transparent;color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:5px 6px;font:inherit;font-size:13px;cursor:pointer}' +
    '.bitc-langs button[aria-pressed="true"]{background:#c59b27;border-color:#c59b27;color:#0b1f4b;font-weight:700}' +
    '.bitc-log{flex:1;overflow-y:auto;padding:14px;background:#f4f6fb;display:flex;flex-direction:column;gap:10px}' +
    '.bitc-msg{max-width:88%;padding:10px 12px;border-radius:14px;word-wrap:break-word}' +
    '.bitc-bot{align-self:flex-start;background:#fff;border:1px solid #e1e6f2;border-bottom-left-radius:4px}' +
    '.bitc-user{align-self:flex-end;background:#0b1f4b;color:#fff;border-bottom-right-radius:4px}' +
    '.bitc-msg ul{margin:6px 0;padding-left:18px}.bitc-msg a{color:#1d4ed8}' +
    '.bitc-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}' +
    '.bitc-acts a{display:inline-block;text-decoration:none;font-size:13px;font-weight:600;padding:6px 10px;border-radius:8px;background:#eef1fb;color:#0b1f4b}' +
    '.bitc-acts a.wa{background:#1f8f4e;color:#fff}.bitc-acts a.call{background:#0b1f4b;color:#fff}' +
    '.bitc-chips{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px;background:#fff;border-top:1px solid #e1e6f2}' +
    '.bitc-chips button{background:#fff;border:1.5px solid #c59b27;color:#0b1f4b;border-radius:999px;padding:5px 11px;font:inherit;font-size:13px;cursor:pointer}' +
    '.bitc-chips button:hover{background:#fbf5e4}' +
    '.bitc-form{display:flex;gap:8px;padding:10px 12px 12px;background:#fff}' +
    '.bitc-form input{flex:1;min-width:0;border:1.5px solid #d6dcec;border-radius:10px;padding:10px 12px;font:inherit;font-size:16px;color:#1b2440}' +
    '.bitc-form input:focus{border-color:#0b1f4b;outline:none}' +
    '.bitc-form button{background:#c59b27;color:#0b1f4b;border:0;border-radius:10px;padding:0 14px;font:inherit;font-weight:700;cursor:pointer}' +
    '@media (max-width:520px){.bitc-panel{right:0;bottom:0;width:100vw;max-width:100vw;height:100%;max-height:100%;border-radius:0}.bitc-launch{right:14px;bottom:14px;padding:11px 14px 11px 12px}}' +
    '@media print{.bitc-launch,.bitc-panel{display:none!important}}';

  // ---------- build ----------
  function build() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var launch = document.createElement('button');
    launch.type = 'button';
    launch.className = 'bitc-launch';
    launch.setAttribute('aria-haspopup', 'dialog');
    launch.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/></svg><span class="bitc-launch-text"></span>';

    // Sit above the homepage's floating WhatsApp button if it is there
    var waBtn = document.querySelector('.floating-whatsapp');
    if (waBtn) launch.style.bottom = '90px';

    var panel = document.createElement('div');
    panel.className = 'bitc-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.innerHTML =
      '<div class="bitc-head"><div class="bitc-top"><div><b class="bitc-title"></b><small class="bitc-sub"></small></div>' +
      '<button type="button" class="bitc-x">×</button></div>' +
      '<div class="bitc-langs" role="group" aria-label="Language">' +
      '<button type="button" data-l="en" lang="en">English</button><button type="button" data-l="or" lang="or">ଓଡ଼ିଆ</button><button type="button" data-l="hi" lang="hi">हिंदी</button></div></div>' +
      '<div class="bitc-log" aria-live="polite"></div>' +
      '<div class="bitc-chips"></div>' +
      '<form class="bitc-form"><input type="text" autocomplete="off" maxlength="300"><button type="submit"></button></form>';

    document.body.appendChild(launch);
    document.body.appendChild(panel);

    var log = panel.querySelector('.bitc-log');
    var chipsBox = panel.querySelector('.bitc-chips');
    var form = panel.querySelector('.bitc-form');
    var input = form.querySelector('input');
    var greeted = false;

    function applyLang() {
      var u = UI[lang];
      launch.querySelector('.bitc-launch-text').textContent = u.launcher;
      launch.setAttribute('aria-label', u.title);
      panel.setAttribute('aria-label', u.title);
      panel.setAttribute('lang', lang);
      panel.querySelector('.bitc-title').textContent = u.title;
      panel.querySelector('.bitc-sub').textContent = u.sub;
      panel.querySelector('.bitc-x').setAttribute('aria-label', u.close);
      input.placeholder = u.placeholder;
      input.setAttribute('aria-label', u.placeholder);
      form.querySelector('button').textContent = u.send;
      [].forEach.call(panel.querySelectorAll('.bitc-langs button'), function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-l') === lang ? 'true' : 'false');
      });
      chipsBox.innerHTML = '';
      u.chips.forEach(function (label, i) {
        var c = document.createElement('button');
        c.type = 'button';
        c.textContent = label;
        c.addEventListener('click', function () { ask(label, CHIP_INTENTS[i]); });
        chipsBox.appendChild(c);
      });
    }

    function addMsg(html, who) {
      var d = document.createElement('div');
      d.className = 'bitc-msg ' + (who === 'user' ? 'bitc-user' : 'bitc-bot');
      d.innerHTML = html;
      log.appendChild(d);
      log.scrollTop = log.scrollHeight;
      return d;
    }

    function actions(intent, question) {
      var u = UI[lang], out = [];
      if (intent && intent.link) {
        var href = LINKS[intent.link], ext = /^https?:/.test(href);
        out.push('<a href="' + href + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(LINK_LABEL[intent.link] ? LINK_LABEL[intent.link][lang] : u.open) + '</a>');
      }
      if (!intent || intent.handoff) {
        out.push('<a class="wa" href="' + waLink(question) + '" target="_blank" rel="noopener noreferrer">' + esc(u.wa) + '</a>');
        out.push('<a class="call" href="tel:+' + PHONE + '">' + esc(u.call) + '</a>');
      }
      return out.length ? '<div class="bitc-acts">' + out.join('') + '</div>' : '';
    }

    function ask(text, intentId) {
      text = String(text || '').trim();
      if (!text) return;
      var typed = detectLang(text);
      if (typed && typed !== lang) { setLang(typed, true); }
      addMsg(esc(text), 'user');
      var intent = intentId ? INTENTS.filter(function (i) { return i.id === intentId; })[0] : match(text);
      setTimeout(function () {
        if (intent) addMsg(intent[lang] + actions(intent, text), 'bot');
        else addMsg(esc(UI[lang].fallback) + actions(null, text), 'bot');
      }, 250);
    }

    function setLang(l, quiet) {
      lang = l;
      try { localStorage.setItem('bitChatLang', l); } catch (e) {}
      applyLang();
      if (!quiet && greeted) addMsg(esc(UI[lang].hello), 'bot');
    }

    function open() {
      panel.classList.add('open');
      launch.style.display = 'none';
      if (!greeted) { addMsg(esc(UI[lang].hello), 'bot'); greeted = true; }
      setTimeout(function () { input.focus(); }, 50);
    }
    function close() {
      panel.classList.remove('open');
      launch.style.display = '';
      launch.focus();
    }

    launch.addEventListener('click', open);
    panel.querySelector('.bitc-x').addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) close();
    });
    [].forEach.call(panel.querySelectorAll('.bitc-langs button'), function (b) {
      b.addEventListener('click', function () { if (b.getAttribute('data-l') !== lang) setLang(b.getAttribute('data-l')); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value;
      input.value = '';
      ask(v);
    });

    applyLang();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
