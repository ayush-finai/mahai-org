import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      pillars: 'Pillars',
      useCases: 'Use Cases',
      research: 'Research',
      responsibleAI: 'Responsible AI',
      collaborate: 'Collaborate',
      events: 'Events',
      contact: 'Contact',
    },
    cta: {
      joinEcosystem: 'Join Ecosystem',
    },
    language: {
      label: 'Language',
      marathi: 'मराठी',
      hindi: 'हिन्दी',
      english: 'English',
    },
    footer: {
      aboutText: 'A public-interest NGO advancing responsible AI for governance, welfare, and citizen empowerment across Maharashtra.',
      initiative: 'Initiative',
      aboutMahaAI: 'About MAHA AI',
      fivePillars: 'Five Pillars',
      ecosystem: 'Ecosystem',
      collaborations: 'Collaborations',
      csrPartners: 'CSR Partners',
      academicTieups: 'Academic Tie-ups',
      focusAreas: 'Focus Areas',
      governanceAI: 'Governance AI',
      welfareIntelligence: 'Welfare Intelligence',
      financialInclusion: 'Financial Inclusion',
      citizenProtection: 'Citizen Protection',
      connect: 'Connect',
      contactUs: 'Contact Us',
      volunteerOpportunities: 'Volunteer Opportunities',
      whitepapers: 'Whitepapers',
      newsletter: 'Newsletter',
      copyright: '© 2024 MAHA AI. All rights reserved.',
    },
    home: {
      heroTitle: 'Advancing Responsible AI for Public Good',
      heroSubtitle: 'Building AI systems that serve governance, welfare, inclusion, protection & empowerment across Maharashtra',
      exploreMore: 'Explore More',
    },
    about: {
      pageTitle: 'About MAHA AI',
      mission: 'Our Mission',
      vision: 'Our Vision',
    },
    contact: {
      getInTouch: 'Get In Touch',
      heroDescription: 'Whether you\'re a researcher, institution, CSR partner, or citizen — we\'d love to connect and discuss how we can work together.',
      contactInfo: 'Contact Info',
      sendMessage: 'Send us a Message',
      messageSent: 'Message Sent!',
      thankYou: 'Thank you for reaching out. We\'ll respond within 2-3 business days.',
      sendAnother: 'Send Another Message',
      email: 'Email',
      location: 'Location',
      phone: 'Phone',
      responseTime: 'Response Time',
      collaborationType: 'Collaboration Type',
      fullName: 'Full Name',
      required: '*',
      ngoPartner: 'NGO / CSR Partner',
      academicResearch: 'Academic / Research',
      governmentInstitution: 'Government / Institution',
      nameRequired: 'Name is required',
      emailRequired: 'Email is required',
      invalidEmail: 'Please enter a valid email',
      typeRequired: 'Type is required',
      subjectRequired: 'Subject is required',
      messageRequired: 'Message is required',
      messageMinLength: 'Message must be at least 50 characters',
      faq: 'Frequently Asked Questions',
      isGovernment: 'Is MAHA AI a government organisation?',
      isGovernmentAnswer: 'No, we are an independent public-interest NGO. We are not affiliated with any political party, government body, or regulatory authority. However, we work closely with government institutions and public bodies as collaborative partners.',
      institutionCollaborate: 'How can my institution collaborate with MAHA AI?',
      institutionCollaborateAnswer: 'We welcome academic, CSR, BFSI, and institutional partnerships. You can explore collaboration opportunities through our Collaborate page, or reach out directly using this contact form. We can discuss research partnerships, capacity building, pilot frameworks, or ecosystem collaboration.',
      internships: 'Do you offer internships or volunteer opportunities?',
      internshipsAnswer: 'Yes, we welcome researchers, students, and professionals interested in AI, governance, and public policy. We regularly offer internship and volunteer opportunities. Please mention your interest in the contact form or reach out directly.',
      research: 'Are your research reports publicly available?',
      researchAnswer: 'Most of our whitepapers, frameworks, and research reports are open-access and available through our Research section. Some reports may have restricted access pending publication. Contact us for more information about specific reports.',
      useCase: 'How do I submit a public-interest AI use case?',
      useCaseAnswer: 'Use the contact form above and select "Use Case Submission" as the subject. Describe your challenge, the public-interest problem it solves, and the population it benefits. We review all submissions and may reach out for further discussion.',
    },
    collaborate: {
      heroTitle: 'Collaborate With MAHA AI',
      heroDescription:
        'Join our growing ecosystem of researchers, institutions, innovators, and changemakers building responsible AI for public good.',
      heading: 'Ways to Collaborate With Us',
      subtext: 'We welcome partnerships across academia, industry, government, and civil society.',
      categories: {
        academia: 'Academia & Research',
        academiaDesc:
          'Joint research programs, student partnerships, faculty collaborations, and academic publications on responsible AI.',
        startups: 'Startups & Innovators',
        startupsDesc:
          'Support for public-interest AI startups, innovation frameworks, and ecosystem mentorship for responsible innovation.',
        csr: 'CSR & Foundations',
        csrDesc:
          'Corporate social responsibility collaborations, foundation partnerships, and funded research initiatives for public good.',
        bfsi: 'BFSI & Industry',
        bfsiDesc:
          'Financial sector partnerships, responsible AI adoption, financial inclusion models, and industry collaborations.',
        governance: 'Governance & Institutions',
        governanceDesc:
          'Government partnerships, institutional AI readiness programs, policy frameworks, and governance innovation.',
        labs: 'Research Labs',
        labsDesc:
          'Institutional research collaborations, laboratory partnerships, data sharing agreements, and joint publications.',
        ctaAcademia: 'Explore Academic Partnerships',
        ctaStartups: 'Connect With Startups',
        ctaCSR: 'CSR Partnership Opportunities',
        ctaBFSI: 'Industry Partnerships',
        ctaGovernance: 'Government Collaboration',
        ctaLabs: 'Research Lab Network',
      },
    },
  },
  hi: {
    nav: {
      home: 'होम',
      about: 'के बारे में',
      pillars: 'स्तंभ',
      useCases: 'उपयोग केस',
      research: 'अनुसंधान',
      responsibleAI: 'जिम्मेदार AI',
      collaborate: 'सहयोग',
      events: 'इवेंट्स',
      contact: 'संपर्क',
    },
    cta: {
      joinEcosystem: 'इकोसिस्टम में शामिल हों',
    },
    language: {
      label: 'भाषा',
      marathi: 'मराठी',
      hindi: 'हिन्दी',
      english: 'English',
    },
    footer: {
      aboutText: 'एक सार्वजनिक-हित NGO जो महाराष्ट्र में शासन, कल्याण और नागरिक सशक्तिकरण के लिए जिम्मेदार AI को आगे बढ़ा रही है।',
      initiative: 'पहल',
      aboutMahaAI: 'MAHA AI के बारे में',
      fivePillars: 'पाँच स्तंभ',
      ecosystem: 'इकोसिस्टम',
      collaborations: 'सहयोग',
      csrPartners: 'CSR भागीदार',
      academicTieups: 'शैक्षणिक संबंध',
      focusAreas: 'फोकस क्षेत्र',
      governanceAI: 'शासन AI',
      welfareIntelligence: 'कल्याण बुद्धिमत्ता',
      financialInclusion: 'वित्तीय समावेशन',
      citizenProtection: 'नागरिक सुरक्षा',
      connect: 'संपर्क करें',
      contactUs: 'हमसे संपर्क करें',
      volunteerOpportunities: 'स्वयंसेवक के अवसर',
      whitepapers: 'श्वेतपत्र',
      newsletter: 'समाचार पत्र',
      copyright: '© 2024 MAHA AI। सर्वाधिकार सुरक्षित।',
    },
    home: {
      heroTitle: 'सार्वजनिक भलाई के लिए जिम्मेदार AI को आगे बढ़ाना',
      heroSubtitle: 'AI सिस्टम बनाना जो महाराष्ट्र में शासन, कल्याण, समावेशन, सुरक्षा और सशक्तिकरण की सेवा करते हैं',
      exploreMore: 'अधिक एक्सप्लोर करें',
    },
    about: {
      pageTitle: 'MAHA AI के बारे में',
      mission: 'हमारा मिशन',
      vision: 'हमारी दृष्टि',
    },
    contact: {
      getInTouch: 'संपर्क में आएं',
      heroDescription: 'चाहे आप एक शोधकर्ता, संस्था, CSR भागीदार, या नागरिक हों — हम आपसे जुड़ना चाहते हैं और चर्चा करना चाहते हैं कि हम कैसे एक साथ काम कर सकते हैं।',
      contactInfo: 'संपर्क जानकारी',
      sendMessage: 'हमें एक संदेश भेजें',
      messageSent: 'संदेश भेजा गया!',
      thankYou: 'आपके संपर्क के लिए धन्यवाद। हम 2-3 कार्य दिवसों में जवाब देंगे।',
      sendAnother: 'एक और संदेश भेजें',
      email: 'ईमेल',
      location: 'स्थान',
      phone: 'फोन',
      responseTime: 'प्रतिक्रिया समय',
      collaborationType: 'सहयोग प्रकार',
      fullName: 'पूरा नाम',
      required: '*',
      ngoPartner: 'NGO / CSR भागीदार',
      academicResearch: 'अकादमी / अनुसंधान',
      governmentInstitution: 'सरकार / संस्था',
      nameRequired: 'नाम आवश्यक है',
      emailRequired: 'ईमेल आवश्यक है',
      invalidEmail: 'कृपया एक वैध ईमेल दर्ज करें',
      typeRequired: 'प्रकार आवश्यक है',
      subjectRequired: 'विषय आवश्यक है',
      messageRequired: 'संदेश आवश्यक है',
      messageMinLength: 'संदेश कम से कम 50 वर्णों का होना चाहिए',
      faq: 'अक्सर पूछे जाने वाले प्रश्न',
      isGovernment: 'क्या MAHA AI एक सरकारी संगठन है?',
      isGovernmentAnswer: 'नहीं, हम एक स्वतंत्र सार्वजनिक-हित NGO हैं। हम किसी भी राजनीतिक दल, सरकारी निकाय, या नियामक प्राधिकरण से संबद्ध नहीं हैं। हालांकि, हम सरकारी संस्थानों और सार्वजनिक निकायों के साथ सहयोगी भागीदार के रूप में काम करते हैं।',
      institutionCollaborate: 'मेरी संस्था MAHA AI के साथ कैसे सहयोग कर सकती है?',
      institutionCollaborateAnswer: 'हम शैक्षणिक, CSR, BFSI, और संस्थागत भागीदारियों का स्वागत करते हैं। आप हमारे सहयोग पृष्ठ के माध्यम से सहयोग के अवसर एक्सप्लोर कर सकते हैं, या इस संपर्क फॉर्म का उपयोग करके सीधे संपर्क कर सकते हैं। हम अनुसंधान भागीदारी, क्षमता निर्माण, पायलट ढांचे, या पारिस्थितिकी सहयोग पर चर्चा कर सकते हैं।',
      internships: 'क्या आप इंटर्नशिप या स्वयंसेवक के अवसर प्रदान करते हैं?',
      internshipsAnswer: 'हाँ, हम AI, शासन, और सार्वजनिक नीति में रुचि रखने वाले शोधकर्ताओं, छात्रों और पेशेवरों का स्वागत करते हैं। हम नियमित रूप से इंटर्नशिप और स्वयंसेवक के अवसर प्रदान करते हैं। कृपया संपर्क फॉर्म में अपनी रुचि का उल्लेख करें या सीधे संपर्क करें।',
      research: 'क्या आपकी अनुसंधान रिपोर्टें सार्वजनिक रूप से उपलब्ध हैं?',
      researchAnswer: 'हमारे अधिकांश श्वेतपत्र, ढांचे, और अनुसंधान रिपोर्टें खुली पहुंच हैं और हमारे अनुसंधान अनुभाग के माध्यम से उपलब्ध हैं। कुछ रिपोर्टों को प्रकाशन के लंबित प्रतिबंधित पहुंच हो सकती है। विशिष्ट रिपोर्टों के बारे में अधिक जानकारी के लिए हमसे संपर्क करें।',
      useCase: 'मैं एक सार्वजनिक-हित AI उपयोग केस कैसे जमा करूँ?',
      useCaseAnswer: 'ऊपर दिए गए संपर्क फॉर्म का उपयोग करें और विषय के रूप में "उपयोग केस जमा करना" चुनें। अपनी चुनौती, जो सार्वजनिक-हित समस्या को हल करता है, और वह जनसंख्या जिसे लाभान्वित करता है, का वर्णन करें। हम सभी प्रस्तुतियों की समीक्षा करते हैं और आगे की चर्चा के लिए आप तक पहुंच सकते हैं।',
    },
    collaborate: {
      heroTitle: 'MAHA AI के साथ सहयोग करें',
      heroDescription:
        'अनुसंधानकर्ताओं, संस्थाओं, नवप्रवर्तकों और परिवर्तनकर्ताओं के हमारे बढ़ते इकोसिस्टम में शामिल हों, जो सार्वजनिक भलाई के लिए जिम्मेदार AI बना रहे हैं।',
      heading: 'सहयोग के तरीके',
      subtext: 'हम अकादमी, उद्योग, सरकार और सामाजिक क्षेत्र में साझेदारी का स्वागत करते हैं।',
      categories: {
        academia: 'अकादमी और अनुसंधान',
        academiaDesc:
          'जॉइंट रिसर्च प्रोग्राम, छात्र भागीदारी, फैकल्टी सहयोग, और जिम्मेदार AI पर अकादमिक प्रकाशन।',
        startups: 'स्टार्टअप और नवप्रवर्तक',
        startupsDesc:
          'जनहित AI स्टार्टअप्स के लिए समर्थन, नवोन्मेष ढांचे, और जिम्मेदार नवाचार के लिए मेंटरशिप।',
        csr: 'CSR और फाउंडेशन',
        csrDesc:
          'कॉरपोरेट सामाजिक जिम्मेदारी सहयोग, फाउंडेशन साझेदारी, और सार्वजनिक भलाई के लिए फंडेड रिसर्च।',
        bfsi: 'BFSI और उद्योग',
        bfsiDesc:
          'वित्तीय क्षेत्र साझेदारी, जिम्मेदार AI अपनाना, वित्तीय समावेशन मॉडल, और उद्योग सहयोग।',
        governance: 'शासन और संस्थान',
        governanceDesc:
          'सरकारी साझेदारी, संस्थागत AI तैयारियों के कार्यक्रम, नीति ढांचे, और शासन नवाचार।',
        labs: 'रिसर्च लैब्स',
        labsDesc:
          'संस्थागत अनुसंधान सहयोग, लैब साझेदारी, डेटा साझेदारी, और संयुक्त प्रकाशन।',
        ctaAcademia: 'एकेडमिक साझेदारी एक्सप्लोर करें',
        ctaStartups: 'स्टार्टअप से जुड़ें',
        ctaCSR: 'CSR साझेदारी के अवसर',
        ctaBFSI: 'उद्योग साझेदारी',
        ctaGovernance: 'सरकारी सहयोग',
        ctaLabs: 'रिसर्च लैब नेटवर्क',
      },
    },
  },
  mr: {
    nav: {
      home: 'होम',
      about: 'बद्दल',
      pillars: 'स्तंभ',
      useCases: 'उपयोग प्रकरणे',
      research: 'संशोधन',
      responsibleAI: 'जिम्मेदार AI',
      collaborate: 'सहयोग',
      events: 'कार्यक्रम',
      contact: 'संपर्क',
    },
    cta: {
      joinEcosystem: 'इकोसिस्टममध्ये सामील व्हा',
    },
    language: {
      label: 'भाषा',
      marathi: 'मराठी',
      hindi: 'हिन्दी',
      english: 'English',
    },
    footer: {
      aboutText: 'एक सार्वजनिक हित NGO जी महाराष्ट्रातील शासन, कल्याण आणि नागरिक सशक्तिकरणासाठी जबाबदार AI आगे नेत आहे.',
      initiative: 'उपक्रम',
      aboutMahaAI: 'MAHA AI बद्दल',
      fivePillars: 'पाँच स्तंभ',
      ecosystem: 'इकोसिस्टम',
      collaborations: 'सहयोग',
      csrPartners: 'CSR भागीदार',
      academicTieups: 'शैक्षणिक संबंध',
      focusAreas: 'फोकस क्षेत्र',
      governanceAI: 'शासन AI',
      welfareIntelligence: 'कल्याण बुद्धिमत्ता',
      financialInclusion: 'आर्थिक समावेश',
      citizenProtection: 'नागरिक संरक्षण',
      connect: 'जोडा',
      contactUs: 'आमच्याशी संपर्क साधा',
      volunteerOpportunities: 'स्वयंसेवक संधी',
      whitepapers: 'व्हाइटपेपर्स',
      newsletter: 'बातमीपत्र',
      copyright: '© 2024 MAHA AI. सर्व अधिकार राखीव.',
    },
    home: {
      heroTitle: 'सार्वजनिक भल्यासाठी जबाबदार AI आगे नेणे',
      heroSubtitle: 'AI सिस्टम तयार करा जे महाराष्ट्रातील शासन, कल्याण, समावेश, संरक्षण आणि सशक्तिकरणची सेवा करतात',
      exploreMore: 'आणखी एक्सप्लोर करा',
    },
    about: {
      pageTitle: 'MAHA AI बद्दल',
      mission: 'आमचे लक्ष्य',
      vision: 'आमचे दृष्टिकोन',
    },
    contact: {
      getInTouch: 'संपर्कात व्हा',
      heroDescription: 'तुम्ही संशोधक, संस्था, CSR भागीदार किंवा नागरिक असोत — आम्ही तुमच्याशी जोडला जाऊ इच्छितो आणि आपण कसे एकत्रितपणे काम करू शकतो याबद्दल चर्चा करू इच्छितो.',
      contactInfo: 'संपर्क माहिती',
      sendMessage: 'आमच्याला एक संदेश पाठवा',
      messageSent: 'संदेश पाठविला गेला!',
      thankYou: 'आपल्या संपर्काबद्दल धन्यवाद. आम्ही 2-3 कार्यदिवसांमध्ये प्रतिक्रिया देऊ.',
      sendAnother: 'एक आणखी संदेश पाठवा',
      email: 'ई-मेल',
      location: 'स्थान',
      phone: 'फोन',
      responseTime: 'प्रतिक्रिया वेळ',
      collaborationType: 'सहयोग प्रकार',
      fullName: 'पूर्ण नाव',
      required: '*',
      ngoPartner: 'NGO / CSR भागीदार',
      academicResearch: 'शैक्षणिक / संशोधन',
      governmentInstitution: 'सरकार / संस्था',
      nameRequired: 'नाव आवश्यक आहे',
      emailRequired: 'ईमेल आवश्यक आहे',
      invalidEmail: 'कृपया वैध ईमेल प्रविष्ट करा',
      typeRequired: 'प्रकार आवश्यक आहे',
      subjectRequired: 'विषय आवश्यक आहे',
      messageRequired: 'संदेश आवश्यक आहे',
      messageMinLength: 'संदेश कमीत कमी 50 वर्णांचा असणे आवश्यक आहे',
      faq: 'वारंवार विचारलेले प्रश्न',
      isGovernment: 'MAHA AI हा सरकारी संस्था आहे का?',
      isGovernmentAnswer: 'नाही, आम्ही एक स्वतंत्र सार्वजनिक-हित NGO आहोत. आम्ही कोणत्याही राजकीय पक्षाशी, सरकारी संस्थेशी किंवा नियामक प्राधिकरणाशी संलग्न नाही. तथापि, आम्ही सरकारी संस्था आणि सार्वजनिक निकायांसह सहयोगी भागीदार म्हणून काम करतो.',
      institutionCollaborate: 'माझी संस्था MAHA AI सोबत कसे सहयोग करू शकते?',
      institutionCollaborateAnswer: 'आम्ही शैक्षणिक, CSR, BFSI आणि संस्थात्मक भागीदारीचे स्वागत करतो. तुम्ही आमच्या सहयोग पृष्ठाद्वारे सहयोग संधी एक्सप्लोर करू शकता किंवा या संपर्क फॉर्मचा वापर करून थेट संपर्क करू शकता. आम्ही संशोधन भागीदारी, क्षमता विकास, पायलट फ्रेमवर्क किंवा इकोसिस्टम सहयोगावर चर्चा करू शकतो.',
      internships: 'तुम्ही इंटर्नशिप किंवा स्वयंसेवक संधी प्रदान करता का?',
      internshipsAnswer: 'होय, आम्ही AI, शासन आणि सार्वजनिक नीतीमध्ये रुची असलेल्या संशोधकांना, विद्यार्थ्यांना आणि व्यावसायिकांचे स्वागत करतो. आम्ही नियमितपणे इंटर्नशिप आणि स्वयंसेवक संधी प्रदान करतो. कृपया संपर्क फॉर्मात आपली रुची नमूद करा किंवा थेट संपर्क करा.',
      research: 'तुमच्या संशोधन अहवालांमध्ये सार्वजनिक उपलब्ध आहेत का?',
      researchAnswer: 'आमचे बहुतेक व्हाइटपेपर्स, फ्रेमवर्क आणि संशोधन अहवाल मुक्त प्रवेश आहेत आणि आमच्या संशोधन विभागातून उपलब्ध आहेत. काही अहवालांना प्रकाशन लंबित असताना प्रतिबंधित प्रवेश असू शकता. विशिष्ट अहवालांबद्दल अधिक माहितीसाठी आमच्याशी संपर्क साधा.',
      useCase: 'मी सार्वजनिक-हित AI वापर प्रकरण कसे सादर करू?',
      useCaseAnswer: 'वरील संपर्क फॉर्मचा वापर करा आणि विषय म्हणून "वापर केसचा सादर करणे" निवडा. आपली आव्हान, त्या सार्वजनिक-हित समस्येचे निराकरण आणि त्याला लाभान्वित होणारे लोक याचे वर्णन करा. आम्ही सर्व सादरीकरणांचे पुनरावलोकन करतो आणि पुढील चर्चासाठी आपल्याशी संपर्क साधू शकतो.',
    },
    collaborate: {
      heroTitle: 'MAHA AI सोबत सहकार्य करा',
      heroDescription:
        'अकादमी, संस्था, इनोव्हेटर्स आणि चेंजमेकरच्या आमच्या वाढत्या इकोसिस्टममध्ये सहभागी व्हा, जे सार्वजनिक भल्यासाठी जबाबदार AI बनवत आहेत.',
      heading: 'सहकार्य करण्याच्या मार्ग',
      subtext: 'आम्ही अकादमी, उद्योग, सरकार आणि सामाजिक क्षेत्रातील भागीदारीचे स्वागत करतो.',
      categories: {
        academia: 'अकादमी आणि संशोधन',
        academiaDesc:
          'संयुक्त संशोधन कार्यक्रम, विद्यार्थी भागीदारी, फॅकल्टी सहयोग आणि जबाबदार AI वर शैक्षणिक प्रकाशने.',
        startups: 'स्टार्टअप आणि इनोव्हेटर्स',
        startupsDesc:
          'जनहित AI स्टार्टअपना समर्थन, इनोवेशन फ्रेमवर्क आणि जबाबदार नवप्रवर्तनासाठी मेंटरशिप.',
        csr: 'CSR आणि फाउंडेशन्स',
        csrDesc:
          'कॉर्पोरेट सोशल रिस्पॉन्सिबिलिटी सहयोग, फाउंडेशन भागीदारी आणि सार्वजनिक भल्यासाठी निधी संशोधन.',
        bfsi: 'BFSI आणि उद्योग',
        bfsiDesc:
          'वित्तीय क्षेत्रातील भागीदारी, जबाबदार AI अवलंब, आर्थिक समावेशन मॉडेल आणि उद्योग सहयोग.',
        governance: 'शासन आणि संस्था',
        governanceDesc:
          'सरकारी भागीदारी, संस्थात्मक AI तयार कार्यक्रम, धोरण फ्रेमवर्क आणि शासन नवोपक्रम.',
        labs: 'संशोधन लॅब',
        labsDesc:
          'संस्थात्मक संशोधन सहयोग, लॅब भागीदारी, डेटा शेअरिंग करार आणि संयुक्त प्रकाशने.',
        ctaAcademia: 'अकॅडमिक साझेदारी शोधा',
        ctaStartups: 'स्टार्टअपशी कनेक्ट व्हा',
        ctaCSR: 'CSR साझेदारीच्या संधी',
        ctaBFSI: 'उद्योग भागीदारी',
        ctaGovernance: 'सरकारी सहयोग',
        ctaLabs: 'संशोधन लॅब नेटवर्क',
      },
    },
  },
}

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
})

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    const saved = window.localStorage.getItem('maha_language')
    if (saved && translations[saved]) {
      setLanguage(saved)
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem('maha_language', language)
  }, [language])

  const t = useMemo(
    () => (key) => {
      const path = key.split('.')
      let value = translations[language]
      for (const segment of path) {
        if (value && typeof value === 'object') {
          value = value[segment]
        } else {
          return key
        }
      }
      return typeof value === 'string' ? value : key
    },
    [language]
  )

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
