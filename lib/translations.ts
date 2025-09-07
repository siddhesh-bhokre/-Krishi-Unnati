export type Language = 'en' | 'hi' | 'mr';

// Feature-specific view translations
export interface DiseaseDetectionViewTranslation {
    title: string;
    uploadButton: string;
    changeButton: string;
    analyzeButton: string;
    analyzingButton: string;
    analysisResultTitle: string;
    errorUnsupported: string;
    errorNoImage: string;
    errorApi: string;
    analysisMessage: string;
    prompt: string;
    uploadedImageAlt: string;
}

export interface DashboardViewTranslation {
    greeting: string;
    weatherCard: {
        title: string;
        temperature: string;
        condition: string;
        humidity: string;
    };
    todoCard: {
        title: string;
        empty: string;
        tasks: string[];
    };
    diagnoseCard: {
        title: string;
        description: string;
        button: string;
    };
    marketCard: {
        title: string;
        crop: string;
        price: string;
        viewAll: string;
    };
    schemesCard: {
        title: string;
        description: string;
        button: string;
    };
}

export interface ServicesViewTranslation {
    title: string;
    mandiPrices: string;
    equipmentRental: string;
    agriInputStore: string;
    cropSaleMarketplace: string;
    comingSoon: string;
}

export interface MarketViewTranslation {
    title: string;
    yAxisLabel: string;
    chartTitle: string;
    analysisTitle: string;
    analysisLoading: string;
    backButton: string;
    prompt: (cropName: string, data: string) => string;
}

export interface SchemeFinderViewTranslation {
    title: string;
    inputPlaceholder: string;
    submitButton: string;
    welcomeMessage: string;
    errorMessage: string;
    backButton: string;
}

export interface CommunityForumViewTranslation {
    title: string;
    description: string;
}

export interface UserProfileViewTranslation {
    userName: string;
    description: string;
    comingSoon: string;
    schemeFinderCard: {
        title: string;
        description: string;
        button: string;
    }
}

// Main translation structure
export interface Translation {
    header: {
        title: string;
        changeLanguageAriaLabel: string;
    };
    bottomNav: {
        home: string;
        services: string;
        diagnose: string;
        community: string;
        profile: string;
    };
    features: {
        'disease-detection': DiseaseDetectionViewTranslation;
        dashboard: DashboardViewTranslation;
        services: ServicesViewTranslation;
        market: MarketViewTranslation;
        community: CommunityForumViewTranslation;
        profile: UserProfileViewTranslation;
        'scheme-finder': SchemeFinderViewTranslation;
    };
}

const en: Translation = {
    header: {
        title: "Krishi Unnati",
        changeLanguageAriaLabel: "Change language",
    },
    bottomNav: {
        home: "Home",
        services: "Services",
        diagnose: "Diagnose",
        community: "Community",
        profile: "Profile",
    },
    features: {
        'disease-detection': {
            title: "Crop Disease Diagnosis",
            uploadButton: "Upload Leaf Image",
            changeButton: "Change Image",
            analyzeButton: "Analyze Image",
            analyzingButton: "Analyzing...",
            analysisResultTitle: "Analysis Result",
            errorUnsupported: "Unsupported file type. Please upload a JPEG, PNG, or WEBP image.",
            errorNoImage: "Please upload an image first.",
            errorApi: "Sorry, an error occurred during analysis. Please try again.",
            analysisMessage: "Analyzing the crop leaf... this may take a moment.",
            prompt: "Analyze this image of a crop leaf. Identify any diseases, pests, or nutrient deficiencies. Provide a detailed diagnosis, suggest organic and chemical treatment options, and recommend preventive measures. Format the response in clear, easy-to-understand markdown.",
            uploadedImageAlt: "Uploaded crop leaf",
        },
        dashboard: {
            greeting: "Welcome, Farmer!",
            weatherCard: {
                title: "Today's Weather",
                temperature: "28°C",
                condition: "Sunny",
                humidity: "Humidity: 65%",
            },
            todoCard: {
                title: "Today's Tasks",
                empty: "No tasks for today. Time to relax!",
                tasks: ["Irrigate the wheat field", "Apply fertilizer to cotton crop"],
            },
            diagnoseCard: {
                title: "Worried about your crop?",
                description: "Get an instant diagnosis of pests and diseases.",
                button: "Scan Your Crop",
            },
            marketCard: {
                title: "Mandi Prices",
                crop: "Tomato (Nashik)",
                price: "₹1,250 / क्विंटल",
                viewAll: "View All Markets",
            },
            schemesCard: {
                title: "Government Schemes",
                description: "Find subsidies, loans, and support for your farm.",
                button: "Find Schemes",
            },
        },
        services: {
            title: "Services Hub",
            mandiPrices: "Live Mandi Prices",
            equipmentRental: "Equipment Rental",
            agriInputStore: "Agri-Input Store",
            cropSaleMarketplace: "Crop Sale Marketplace",
            comingSoon: "Coming Soon",
        },
        market: {
            title: "Live Mandi Prices",
            yAxisLabel: "Price per Quintal (₹)",
            chartTitle: "7-Day Price Trend: Tomato",
            analysisTitle: "AI Market Analysis",
            analysisLoading: "Generating insights...",
            backButton: "Back to Services",
            prompt: (cropName: string, data: string) => `Analyze the following 7-day price data for ${cropName} in JSON format: ${data}. Provide a brief, one-paragraph summary of the price trend and a simple forecast for the next few days. Is it a good time to sell? Be encouraging and clear for a farmer.`,
        },
        community: {
            title: "Farmer Community Forum",
            description: "Connect with other farmers, ask questions, and share knowledge. This feature is coming soon!",
        },
        profile: {
            userName: "My Profile",
            description: "",
            comingSoon: "More profile features are coming soon!",
            schemeFinderCard: {
                title: "Government Scheme Finder",
                description: "Ask questions to find the right support for your farm.",
                button: "Open Scheme Finder",
            }
        },
        'scheme-finder': {
            title: "Government Scheme Finder",
            inputPlaceholder: "Ask about subsidies, loans, etc...",
            submitButton: "Find Schemes",
            welcomeMessage: "Welcome! Ask me a question about government schemes for farmers in Maharashtra, and I will find the most relevant ones for you.",
            errorMessage: "Sorry, I couldn't find any schemes matching your query. Please try asking in a different way.",
            backButton: "Back to Profile",
        }
    },
};

const hi: Translation = {
    header: {
        title: "कृषि उन्नति",
        changeLanguageAriaLabel: "भाषा बदलें",
    },
    bottomNav: {
        home: "होम",
        services: "सेवाएं",
        diagnose: "जांच",
        community: "समुदाय",
        profile: "प्रोफ़ाइल",
    },
    features: {
        'disease-detection': {
            title: "फसल रोग निदान",
            uploadButton: "पत्ती की तस्वीर अपलोड करें",
            changeButton: "तस्वीर बदलें",
            analyzeButton: "विश्लेषण करें",
            analyzingButton: "विश्लेषण हो रहा है...",
            analysisResultTitle: "विश्लेषण परिणाम",
            errorUnsupported: "असमर्थित फ़ाइल प्रकार। कृपया JPEG, PNG, या WEBP छवि अपलोड करें।",
            errorNoImage: "कृपया पहले एक छवि अपलोड करें।",
            errorApi: "क्षमा करें, विश्लेषण के दौरान एक त्रुटि हुई। कृपया पुन: प्रयास करें।",
            analysisMessage: "फसल की पत्ती का विश्लेषण हो रहा है... इसमें थोड़ा समय लग सकता है।",
            prompt: "फसल की पत्ती की इस छवि का विश्लेषण करें। किसी भी बीमारी, कीट, या पोषक तत्वों की कमी को पहचानें। विस्तृत निदान प्रदान करें, जैविक और रासायनिक उपचार के विकल्प सुझाएं, और निवारक उपायों की सिफारिश करें। प्रतिक्रिया को स्पष्ट, समझने में आसान मार्कडाउन में प्रारूपित करें।",
            uploadedImageAlt: "अपलोड की गई फसल की पत्ती",
        },
        dashboard: {
            greeting: "नमस्ते, किसान!",
            weatherCard: {
                title: "आज का मौसम",
                temperature: "28°C",
                condition: "धूप",
                humidity: "नमी: 65%",
            },
            todoCard: {
                title: "आज के कार्य",
                empty: "आज के लिए कोई कार्य नहीं। आराम करें!",
                tasks: ["गेहूं के खेत में सिंचाई करें", "कपास की फसल में खाद डालें"],
            },
            diagnoseCard: {
                title: "अपनी फसल को लेकर चिंतित हैं?",
                description: "कीटों और रोगों का तुरंत निदान प्राप्त करें।",
                button: "अपनी फसल स्कैन करें",
            },
            marketCard: {
                title: "मंडी भाव",
                crop: "टमाटर (नासिक)",
                price: "₹1,250 / क्विंटल",
                viewAll: "सभी बाजार देखें",
            },
            schemesCard: {
                title: "सरकारी योजनाएं",
                description: "अपने खेत के लिए सब्सिडी, ऋण और सहायता प्राप्त करें।",
                button: "योजनाएं खोजें",
            },
        },
        services: {
            title: "सेवा केंद्र",
            mandiPrices: "लाइव मंडी भाव",
            equipmentRental: "उपकरण किराया",
            agriInputStore: "कृषि-इनपुट स्टोर",
            cropSaleMarketplace: "फसल बिक्री बाज़ार",
            comingSoon: "जल्द आ रहा है",
        },
        market: {
            title: "लाइव मंडी भाव",
            yAxisLabel: "मूल्य प्रति क्विंटल (₹)",
            chartTitle: "7-दिन की मूल्य प्रवृत्ति: टमाटर",
            analysisTitle: "एआई बाजार विश्लेषण",
            analysisLoading: "अंतर्दृष्टि उत्पन्न हो रही है...",
            backButton: "सेवाओं पर वापस जाएं",
            prompt: (cropName: string, data: string) => `${cropName} के लिए JSON प्रारूप में निम्नलिखित 7-दिन के मूल्य डेटा का विश्लेषण करें: ${data}। मूल्य प्रवृत्ति का एक संक्षिप्त, एक-पैराग्राफ सारांश और अगले कुछ दिनों के लिए एक सरल पूर्वानुमान प्रदान करें। क्या यह बेचने का अच्छा समय है? किसान के लिए उत्साहजनक और स्पष्ट रहें।`,
        },
        community: {
            title: "किसान समुदाय मंच",
            description: "अन्य किसानों से जुड़ें, प्रश्न पूछें और ज्ञान साझा करें। यह सुविधा जल्द ही आ रही है!",
        },
        profile: {
            userName: "मेरी प्रोफ़ाइल",
            description: "",
            comingSoon: "अधिक प्रोफ़ाइल सुविधाएँ जल्द ही आ रही हैं!",
            schemeFinderCard: {
                title: "सरकारी योजना खोजक",
                description: "अपने खेत के लिए सही सहायता खोजने के लिए प्रश्न पूछें।",
                button: "योजना खोजक खोलें",
            }
        },
        'scheme-finder': {
            title: "सरकारी योजना खोजक",
            inputPlaceholder: "सब्सिडी, ऋण आदि के बारे में पूछें...",
            submitButton: "योजनाएं खोजें",
            welcomeMessage: "आपका स्वागत है! महाराष्ट्र में किसानों के लिए सरकारी योजनाओं के बारे में मुझसे एक प्रश्न पूछें, और मैं आपके लिए सबसे प्रासंगिक योजनाएं ढूंढूंगा।",
            errorMessage: "क्षमा करें, मुझे आपकी क्वेरी से मेल खाने वाली कोई योजना नहीं मिली। कृपया किसी भिन्न तरीके से पूछने का प्रयास करें।",
            backButton: "प्रोफ़ाइल पर वापस जाएं",
        }
    },
};

const mr: Translation = {
    header: {
        title: "कृषी उन्नती",
        changeLanguageAriaLabel: "भाषा बदला",
    },
    bottomNav: {
        home: "घर",
        services: "सेवा",
        diagnose: "ओळखा",
        community: "समुदाय",
        profile: "प्रोफाइल",
    },
    features: {
        'disease-detection': {
            title: "पीक रोग निदान",
            uploadButton: "पानाचे चित्र अपलोड करा",
            changeButton: "चित्र बदला",
            analyzeButton: "विश्लेषण करा",
            analyzingButton: "विश्लेषण होत आहे...",
            analysisResultTitle: "विश्लेषण निकाल",
            errorUnsupported: "असमर्थित फाइल प्रकार. कृपया JPEG, PNG, किंवा WEBP प्रतिमा अपलोड करा.",
            errorNoImage: "कृपया प्रथम एक प्रतिमा अपलोड करा.",
            errorApi: "क्षमस्व, विश्लेषणादरम्यान एक त्रुटी आली. कृपया पुन्हा प्रयत्न करा.",
            analysisMessage: "पिकाच्या पानाचे विश्लेषण होत आहे... यास थोडा वेळ लागू शकतो.",
            prompt: "पिकाच्या पानाच्या या प्रतिमेचे विश्लेषण करा. कोणतेही रोग, कीटक किंवा पोषक तत्वांची कमतरता ओळखा. तपशीलवार निदान द्या, सेंद्रिय आणि रासायनिक उपचार पर्याय सुचवा आणि प्रतिबंधात्मक उपायांची शिफारस करा. प्रतिसाद स्पष्ट, समजण्यास सोप्या मार्कडाउनमध्ये स्वरूपित करा.",
            uploadedImageAlt: "अपलोड केलेले पीक पान",
        },
        dashboard: {
            greeting: "नमस्कार, शेतकरी!",
            weatherCard: {
                title: "आजचे हवामान",
                temperature: "28°C",
                condition: "निरभ्र",
                humidity: "आर्द्रता: 65%",
            },
            todoCard: {
                title: "आजची कामे",
                empty: "आजसाठी कोणतीही कामे नाहीत. आराम करा!",
                tasks: ["गव्हाच्या शेताला पाणी द्या", "कापसाच्या पिकाला खत द्या"],
            },
            diagnoseCard: {
                title: "तुमच्या पिकाबद्दल चिंतित आहात?",
                description: "कीड आणि रोगांचे त्वरित निदान मिळवा.",
                button: "तुमचे पीक स्कॅन करा",
            },
            marketCard: {
                title: "मंडी भाव",
                crop: "टोमॅटो (नाशिक)",
                price: "₹1,250 / क्विंटल",
                viewAll: "सर्व बाजार पहा",
            },
            schemesCard: {
                title: "शासकीय योजना",
                description: "तुमच्या शेतीसाठी अनुदान, कर्ज आणि सहाय्य शोधा.",
                button: "योजना शोधा",
            },
        },
        services: {
            title: "सेवा केंद्र",
            mandiPrices: "थेट मंडी भाव",
            equipmentRental: "उपकरणे भाड्याने",
            agriInputStore: "कृषी-इनपुट स्टोअर",
            cropSaleMarketplace: "पीक विक्री बाजारपेठ",
            comingSoon: "लवकरच येत आहे",
        },
        market: {
            title: "थेट मंडी भाव",
            yAxisLabel: "भाव प्रति क्विंटल (₹)",
            chartTitle: "७-दिवसांची किंमत ट्रेंड: टोमॅटो",
            analysisTitle: "एआय बाजार विश्लेषण",
            analysisLoading: "विश्लेषण होत आहे...",
            backButton: "सेवांवर परत जा",
            prompt: (cropName: string, data: string) => `${cropName} साठी JSON स्वरूपातील खालील ७-दिवसांच्या किंमत डेटाचे विश्लेषण करा: ${data}. किंमत ट्रेंडचा एक संक्षिप्त, एक-परिच्छेद सारांश आणि पुढील काही दिवसांसाठी एक साधा अंदाज द्या. विकायला ही चांगली वेळ आहे का? शेतकऱ्यासाठी उत्साहवर्धक आणि स्पष्ट राहा.`,
        },
        community: {
            title: "शेतकरी समुदाय मंच",
            description: "इतर शेतकऱ्यांशी संपर्क साधा, प्रश्न विचारा आणि ज्ञान सामायिक करा. हे वैशिष्ट्य लवकरच येत आहे!",
        },
        profile: {
            userName: "माझे प्रोफाइल",
            description: "",
            comingSoon: "अधिक प्रोफाइल वैशिष्ट्ये लवकरच येत आहेत!",
            schemeFinderCard: {
                title: "शासकीय योजना शोधक",
                description: "आपल्या शेतीसाठी योग्य सहाय्य्य शोधण्यासाठी प्रश्न विचारा.",
                button: "योजना शोधक उघडा",
            }
        },
        'scheme-finder': {
            title: "शासकीय योजना शोधक",
            inputPlaceholder: "अनुदान, कर्ज इत्यादींबद्दल विचारा...",
            submitButton: "योजना शोधा",
            welcomeMessage: "स्वागत आहे! महाराष्ट्रातील शेतकऱ्यांसाठी असलेल्या सरकारी योजनांबद्दल मला प्रश्न विचारा, आणि मी तुमच्यासाठी सर्वात संबंधित योजना शोधून काढेन.",
            errorMessage: "क्षमस्व, तुमच्या प्रश्नाशी जुळणाऱ्या कोणत्याही योजना मला सापडल्या नाहीत. कृपया वेगळ्या प्रकारे विचारण्याचा प्रयत्न करा.",
            backButton: "प्रोफाइलवर परत जा",
        }
    },
};

export const translations: Record<Language, Translation> = {
    en,
    hi,
    mr,
};