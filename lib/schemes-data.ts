export interface Scheme {
  id: string;
  title: string;
  summary: string;
  eligible_crop: string[];
  category: "subsidy" | "insurance" | "loan" | "support";
  keywords: string[];
}

export const schemesData: Scheme[] = [
  {
    id: "pmfby-01",
    title: "प्रधानमंत्री पीक विमा योजना (PMFBY)",
    summary:
      "नैसर्गिक आपत्ती, कीड आणि रोगांमुळे पिकांचे नुकसान झाल्यास शेतकऱ्यांना विमा संरक्षण आणि आर्थिक सहाय्य प्रदान करते.",
    eligible_crop: ["सर्व अधिसूचित पिके"],
    category: "insurance",
    keywords: ["विमा", "नुकसान", "आपत्ती", "संरक्षण", "insurance", "damage"],
  },
  {
    id: "pmksn-02",
    title: "प्रधानमंत्री किसान सन्मान निधी (PM-KISAN)",
    summary:
      "सर्व पात्र शेतकरी कुटुंबांना प्रति वर्ष ₹6,000 ची आर्थिक मदत तीन समान हप्त्यांमध्ये दिली जाते.",
    eligible_crop: ["लागू नाही"],
    category: "support",
    keywords: ["सन्मान", "निधी", "आर्थिक", "मदत", "support", "financial"],
  },
  {
    id: "smam-03",
    title: "कृषी यांत्रिकीकरण उप-अभियान (SMAM)",
    summary:
      "नवीन कृषी उपकरणे आणि यंत्रसामग्री खरेदी करण्यासाठी शेतकऱ्यांना अनुदान (subsidy) प्रदान करते, ज्यामुळे यांत्रिकीकरणाला चालना मिळते.",
    eligible_crop: ["सर्व पिके"],
    category: "subsidy",
    keywords: ["यांत्रिकीकरण", "उपकरणे", "ट्रॅक्टर", "अनुदान", "subsidy", "equipment"],
  },
  {
    id: "pkvy-04",
    title: "परंपरागत कृषी विकास योजना (PKVY)",
    summary:
      "सेंद्रिय शेतीला प्रोत्साहन देते आणि शेतकऱ्यांना सेंद्रिय बियाणे, जैविक खते आणि इतर आवश्यक गोष्टींसाठी आर्थिक सहाय्य प्रदान करते.",
    eligible_crop: ["सर्व पिके"],
    category: "subsidy",
    keywords: ["सेंद्रिय", "जैविक", "शेती", "विकास", "organic", "farming"],
  },
  {
    id: "kcc-05",
    title: "किसान क्रेडिट कार्ड (KCC)",
    summary:
      "शेतकऱ्यांना त्यांच्या शेती आणि आकस्मिक गरजांसाठी अल्प मुदतीचे कर्ज सुलभ आणि कमी व्याजदरात उपलब्ध करून देते.",
    eligible_crop: ["सर्व पिके"],
    category: "loan",
    keywords: ["कर्ज", "क्रेडिट", "व्याज", "बँक", "loan", "credit"],
  },
];
