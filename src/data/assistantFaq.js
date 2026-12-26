/**
 * Hand-written answers for the questions visitors actually ask.
 *
 * WHY THIS EXISTS
 * The language model paraphrases. Given the same facts twice it produces two
 * different sentences, and occasionally a wrong emphasis. For the handful of
 * questions that make up most of the traffic — who are you, what do you do,
 * how do I hire you — that variance buys nothing and costs correctness.
 *
 * These answers are written once, checked once, and returned verbatim. No
 * model call, so they are also instant and free. Anything not matched here
 * falls through to retrieval plus the model, which is where the long tail
 * belongs.
 *
 * Modelled on the FAQ bank in DHEERGAYUSH, including its guard idea: a
 * question that looks common but is actually asking for a specific detail
 * must NOT be short-circuited, or the visitor gets a generic answer to a
 * precise question.
 *
 * Written in the first person, because the assistant speaks as Bhagavan.
 */

/**
 * Questions that mention something specific must go to the model even if they
 * also look like a common question. "Tell me about your work" is FAQ.
 * "Tell me about your work on the proctoring engine" is not.
 */
export const SPECIFIC_DETAIL_GUARD =
  /(dv\s*labs|dvlabs|dheergayush|careeros|veritas|auraos|voltdrive|agrivision|ats\s*resume|proctor|viva|assessment|certificate|mediapipe|whisper|rag|monaco|mongodb|next\.?js|react|fastapi|flask|tensorflow|pbr|vits|kavali|pace|ongole|iqac|studyowl|blackbucks|smartbridge|helson|hackathon|journal|signal|vision\s*page|ecosystem|cgpa|marks|semester|ప్రాజెక్ట్|వర్క్‌షాప్)/i;

/** A follow-up is never an FAQ — it depends entirely on what came before. */
export const FOLLOWUP_GUARD =
  /^(and\s+)?(what\s*(else|next|about\s*(that|it))|tell\s*me\s*more|more\s*(details?|about)|why|how\s*so|go\s*on|continue|ok(ay)?|then|ఇంకా|మరింత|తర్వాత|inka|marinta)\b/i;

export const FAQ_ENTRIES = [
  {
    id: "faq_identity",
    patterns: [
      /^(hi|hello|hey|namaste|namaskaram|నమస్కారం|నమస్తే)\b.*\b(who|what).*(you|your)\b/i,
      /\bwho\s+(are|r)\s+(you|u)\b/i,
      /\btell\s+me\s+about\s+(you|yourself|him|bhagavan)\s*[?.!]?$/i,
      /\byour?\s+(intro|introduction|background)\b/i,
      /\b(mee|nee)\s+(gurinchi|peru)\b/i,
      /మీ\s*గురించి|మీరు\s*ఎవరు|నీ\s*గురించి/,
    ],
    route: "/",
    en: "I'm Bhagavan — a Software Engineer and AI and Data Science Trainer at Data Valley in Vijayawada. I build AI systems and teach them: my main work is DV Labs, an AI-guided capstone platform running in production, and I run Python and Generative AI cohorts alongside it. I'm graduating in AI and Data Science this year.",
    te: "నేను భగవాన్ — విజయవాడలోని డేటా వ్యాలీలో సాఫ్ట్‌వేర్ ఇంజనీర్ మరియు ఏఐ డేటా సైన్స్ ట్రైనర్‌ని. నేను ఏఐ సిస్టమ్స్ నిర్మిస్తాను, వాటిని నేర్పిస్తాను. నా ప్రధాన పని డీవీ ల్యాబ్స్, అది ప్రొడక్షన్‌లో నడుస్తున్న ఏఐ క్యాప్‌స్టోన్ ప్లాట్‌ఫామ్. ఈ సంవత్సరం ఏఐ అండ్ డేటా సైన్స్‌లో గ్రాడ్యుయేట్ అవుతున్నాను.",
  },
  {
    id: "faq_what_do_you_do",
    patterns: [
      /\bwhat\s+(do|does)\s+(you|he)\s+do\b/i,
      /\bwhat'?s?\s+your\s+(job|role|work|profession)\b/i,
      /\bwhere\s+(do|does)\s+(you|he)\s+work\b/i,
      /\b(em|emi)\s+(chestaru|chestunnaru|chestav)\b/i,
      /ఏమి\s*చేస్తారు|ఎక్కడ\s*పని/,
    ],
    route: "/experience",
    en: "I'm a Software Engineer and AI and Data Science Trainer at Data Valley Training, Placements and IT Solutions in Vijayawada, since August 2026. Half the job is building — backend and APIs, full-stack work, LLM integrations, RAG systems and AI agents. The other half is teaching Python, Data Science, Machine Learning and Generative AI to engineering cohorts.",
    te: "నేను విజయవాడలోని డేటా వ్యాలీ ట్రైనింగ్, ప్లేస్‌మెంట్స్ అండ్ ఐటీ సొల్యూషన్స్‌లో ఆగస్టు 2026 నుంచి సాఫ్ట్‌వేర్ ఇంజనీర్ మరియు ఏఐ డేటా సైన్స్ ట్రైనర్‌గా పని చేస్తున్నాను. సగం పని నిర్మించడం — బ్యాకెండ్, ఏపీఐలు, ఎల్ఎల్ఎమ్ ఇంటిగ్రేషన్లు, ఆర్ఏజీ సిస్టమ్స్. మిగతా సగం పైథాన్, డేటా సైన్స్, మెషిన్ లెర్నింగ్, జెనరేటివ్ ఏఐ నేర్పించడం.",
  },
  {
    id: "faq_projects",
    patterns: [
      /\bwhat\s+(projects?|have\s+you\s+(built|made|done))\b/i,
      /\byour\s+projects?\s*[?.!]?$/i,
      /\b(list|show|tell).*(your|his)\s+projects?\b/i,
      /\b(mee|nee)\s+project/i,
      /ప్రాజెక్టులు\s*(ఏమిటి|గురించి|చెప్ప)/,
    ],
    route: "/work",
    en: "Nine shipped projects. The two flagships are DV Labs, an AI-guided capstone platform live in production, and DHEERGAYUSH, a bilingual clinical voice assistant with a lip-synced doctor avatar. Then CareerOS for career intelligence, VERITAS for explainable credibility analysis, AuraOS, VoltDrive, AgriVision AI and an ATS Resume Builder. Ask me about any one and I'll tell you how it was built.",
    te: "తొమ్మిది ప్రాజెక్టులు పూర్తి చేశాను. ప్రధానమైనవి రెండు — డీవీ ల్యాబ్స్, ప్రొడక్షన్‌లో నడుస్తున్న ఏఐ క్యాప్‌స్టోన్ ప్లాట్‌ఫామ్, మరియు ధీర్గాయుష్, లిప్-సింక్ డాక్టర్ అవతార్‌తో ద్విభాషా క్లినికల్ వాయిస్ అసిస్టెంట్. తర్వాత కెరీర్ఓఎస్, వెరిటాస్, ఆరాఓఎస్, వోల్ట్‌డ్రైవ్, అగ్రివిజన్ ఏఐ. ఏదైనా ఒకదాని గురించి అడగండి.",
  },
  {
    id: "faq_contact",
    patterns: [
      /\bhow\s+(can|do)\s+i\s+(contact|reach|get\s+in\s+touch)/i,
      /\b(contact|email|reach)\s+(you|him|details?|info)\b/i,
      /\byour\s+(email|contact)\b/i,
      /contact\s*(cheyali|chedam|ela)/i,
      /ఎలా\s*సంప్రదించ|కాంటాక్ట్/,
    ],
    route: "/connect",
    en: "The fastest way is email — thenameisbhagavan at gmail dot com. You can also use the Connect page on this site, or find me on LinkedIn and GitHub under the handle TheNameIsBhagavan.",
    te: "ఈమెయిల్ అన్నింటికన్నా వేగం — thenameisbhagavan at gmail dot com. ఈ సైట్‌లోని కనెక్ట్ పేజీ కూడా వాడవచ్చు, లేదా లింక్డ్‌ఇన్ మరియు గిట్‌హబ్‌లో TheNameIsBhagavan అనే పేరుతో కనుగొనవచ్చు.",
  },
  {
    id: "faq_hire",
    patterns: [
      /\b(are|r)\s+you\s+(available|open|looking)\b/i,
      /\bcan\s+(you|we)\s+(work|collaborate|hire)\b/i,
      /\b(hire|hiring|freelance|contract|opportunity)\b/i,
      /\bwant\s+to\s+(work|hire)\b/i,
      /\bmee?ru\s+(available|pani\s*chestara)\b/i,
    ],
    route: "/connect",
    en: "I'd be glad to hear about it. I build AI systems and full-stack web products, and I run hands-on Generative AI workshops for colleges and teams. Tell me what you're working on through the Connect page or by email, and we can talk about whether it fits.",
    te: "చాలా సంతోషంగా వింటాను. నేను ఏఐ సిస్టమ్స్ మరియు ఫుల్-స్టాక్ వెబ్ ప్రొడక్ట్స్ నిర్మిస్తాను, కాలేజీలకు జెనరేటివ్ ఏఐ వర్క్‌షాప్‌లు నిర్వహిస్తాను. మీరు ఏమి చేస్తున్నారో కనెక్ట్ పేజీ ద్వారా లేదా ఈమెయిల్‌లో చెప్పండి.",
  },
  {
    id: "faq_skills",
    patterns: [
      /\bwhat\s+(skills?|technolog|tech\s+stack|languages?)\b/i,
      /\byour\s+(skills?|stack|technolog)/i,
      /\bwhat\s+(do|can)\s+you\s+(know|use)\b/i,
      /\b(mee|nee)\s+skills?\b/i,
      /నైపుణ్యాలు|ఏ\s*టెక్నాలజీ/,
    ],
    route: "/ecosystem",
    en: "Python, JavaScript and TypeScript are my main languages. On the front end, React and Next.js; on the back end, FastAPI, Flask and Node. For AI: machine learning, deep learning, NLP, computer vision, LLMs, prompt engineering, RAG and agentic workflows, with Pandas, Scikit-learn and TensorFlow underneath. MongoDB for data, and Vercel and AWS for deployment.",
    te: "పైథాన్, జావాస్క్రిప్ట్, టైప్‌స్క్రిప్ట్ నా ప్రధాన భాషలు. ఫ్రంట్ ఎండ్‌లో రియాక్ట్ మరియు నెక్స్ట్ జేఎస్, బ్యాకెండ్‌లో ఫాస్ట్ఏపీఐ, ఫ్లాస్క్, నోడ్. ఏఐ కోసం మెషిన్ లెర్నింగ్, డీప్ లెర్నింగ్, ఎన్ఎల్పీ, కంప్యూటర్ విజన్, ఎల్ఎల్ఎమ్‌లు, ఆర్ఏజీ. డేటా కోసం మంగోడీబీ.",
  },
  {
    id: "faq_education",
    patterns: [
      /\b(your|his)\s+(education|degree|qualification|college|university)\b/i,
      /\bwhere\s+did\s+you\s+study\b/i,
      /\bwhat\s+did\s+you\s+study\b/i,
      /\b(chaduvu|degree)\s*(enti|emi)\b/i,
      /చదువు|డిగ్రీ\s*ఏమిటి/,
    ],
    route: "/academic-archive",
    en: "I'm finishing a B.Tech in Artificial Intelligence and Data Science at Ramachandra College of Engineering, Eluru, under JNTU Kakinada, graduating in 2026 with First Class with Distinction. Before that, Intermediate MPC at Sri Vidya Junior College, and Class X at Montessori High School with 95 percent, including 98 in Mathematics.",
    te: "నేను ఏలూరులోని రామచంద్ర కాలేజ్ ఆఫ్ ఇంజనీరింగ్‌లో, జేఎన్‌టీయూ కాకినాడ కింద, ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ అండ్ డేటా సైన్స్‌లో బీటెక్ పూర్తి చేస్తున్నాను, 2026లో ఫస్ట్ క్లాస్ విత్ డిస్టింక్షన్‌తో. అంతకు ముందు శ్రీ విద్య జూనియర్ కాలేజీలో ఇంటర్ ఎంపీసీ, మాంటిస్సోరి హైస్కూల్‌లో పదవ తరగతి 95 శాతంతో.",
  },
];
