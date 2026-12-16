window.BAMEDICALE_DATA = {
  brand: {
    name: "BA Medicale",
    domainDisplay: "BAMedicale.com",
    logo: "assets/brand/bamedicale-approved-logo.jpg"
  },
  sources: [
    { label: "World Health Organization", note: "Cancer prevention, early detection, treatment, and survivorship", url: "https://www.who.int/news-room/fact-sheets/detail/cancer" },
    { label: "National Cancer Institute", note: "Cancer biology, diagnosis, staging, and treatment", url: "https://www.cancer.gov/about-cancer" },
    { label: "IARC Global Cancer Observatory", note: "Global cancer data and registry context", url: "https://gco.iarc.who.int/today" },
    { label: "Kementerian Kesehatan RI", note: "Indonesia cancer policy and early detection context", url: "https://www.kemkes.go.id/" }
  ],
  diseaseTaxonomy: [
    { id: "cancer-neoplastic", name: "Cancer & Neoplastic Diseases", descriptor: "Explore neoplasia, benign and malignant tumors, cancer diagnosis, pathology, staging, treatment planning, and supportive oncology care across the continuum of disease care.", icon: "ribbon" },
    { id: "cardiovascular", name: "Cardiovascular Diseases", descriptor: "Heart, blood vessels, and circulation", icon: "heart" },
    { id: "respiratory", name: "Respiratory Diseases", descriptor: "Lungs, airways, and breathing", icon: "lungs" },
    { id: "neurological", name: "Neurological Diseases", descriptor: "Brain, nerves, and spinal cord", icon: "brain" },
    { id: "gastrointestinal", name: "Gastrointestinal Diseases", descriptor: "Digestive tract, stomach, and intestines", icon: "digestive" },
    { id: "liver-biliary-pancreatic", name: "Liver, Biliary & Pancreatic Diseases", descriptor: "Liver, gallbladder, bile ducts, and pancreas", icon: "liver" },
    { id: "kidney-urinary", name: "Kidney & Urinary Diseases", descriptor: "Kidneys, urinary tract, and bladder", icon: "kidney" },
    { id: "endocrine-metabolic", name: "Endocrine & Metabolic Diseases", descriptor: "Hormones, diabetes, and metabolism", icon: "molecule" },
    { id: "hematologic", name: "Hematologic Diseases", descriptor: "Blood, bone marrow, and blood disorders", icon: "blood" },
    { id: "infectious", name: "Infectious Diseases", descriptor: "Bacterial, viral, fungal, and parasitic infections", icon: "microbe" },
    { id: "musculoskeletal", name: "Musculoskeletal Diseases", descriptor: "Bones, muscles, joints, and soft tissues", icon: "bone" },
    { id: "rheumatologic-autoimmune", name: "Rheumatologic & Autoimmune Diseases", descriptor: "Autoimmune and inflammatory disorders", icon: "shield" },
    { id: "dermatologic", name: "Dermatologic Diseases", descriptor: "Skin, hair, nails, and related conditions", icon: "skin" },
    { id: "obstetric-gynecologic", name: "Obstetric & Gynecologic Diseases", descriptor: "Women's reproductive and hormonal health", icon: "female" },
    { id: "male-reproductive", name: "Male Reproductive Diseases", descriptor: "Men's reproductive and sexual health", icon: "male" },
    { id: "breast", name: "Breast Diseases", descriptor: "Benign and malignant breast conditions", icon: "breast" },
    { id: "eye", name: "Eye Diseases", descriptor: "Eye health and vision disorders", icon: "eye" },
    { id: "ear-nose-throat", name: "Ear, Nose & Throat Diseases", descriptor: "Ear, nose, throat, and related structures", icon: "ear" },
    { id: "oral-dental", name: "Oral & Dental Diseases", descriptor: "Mouth, teeth, gums, and oral health", icon: "tooth" },
    { id: "allergic-immunologic", name: "Allergic & Immunologic Diseases", descriptor: "Allergies, asthma, and immune disorders", icon: "immune" },
    { id: "mental-behavioral", name: "Mental & Behavioral Disorders", descriptor: "Mental health and behavioral conditions", icon: "mind" },
    { id: "pediatric-congenital", name: "Pediatric & Congenital Diseases", descriptor: "Children's health and congenital conditions", icon: "child" },
    { id: "genetic-rare", name: "Genetic & Rare Diseases", descriptor: "Genetic disorders and rare conditions", icon: "dna" },
    { id: "nutritional", name: "Nutritional Diseases", descriptor: "Nutrition-related health conditions", icon: "nutrition" },
    { id: "injury-poisoning-other", name: "Injury, Poisoning & Other Conditions", descriptor: "Injuries, poisoning, and other conditions", icon: "aid" },
    { id: "preventive-public-health", name: "Preventive Medicine & Public Health", descriptor: "Prevention, wellness, and population health", icon: "prevention" }
  ],
  doctorContentCategories: [
    { id: "diagnosis", label: "Diagnosis", area: "Diagnostic advances", icon: "search", description: "Clinical assessment, imaging, tissue acquisition, molecular diagnostics, and the limits of individual tests.", matchTopics: ["Diagnosis", "Imaging", "Early Detection"] },
    { id: "pathology", label: "Pathology", area: "Pathology & cytology", icon: "cell", description: "Histology, cytology, grade, immunophenotyping, biomarkers, and how pathology contributes to decision-making.", matchTopics: ["Pathology", "Cytology", "Biomarkers"] },
    { id: "staging", label: "Staging", area: "Staging", icon: "path", description: "Stage describes disease extent. TNM is commonly used in solid tumor staging, while some malignancies use disease-specific systems.", matchTopics: ["Staging", "TNM"] },
    { id: "therapeutics", label: "Therapeutics", area: "Therapeutics", icon: "scalpel", description: "Surgery, radiation oncology, systemic therapy, treatment selection, toxicity, and supportive care.", matchTopics: ["Treatment", "Treatment Planning", "Surgery", "Radiotherapy", "Systemic Therapy"] },
    { id: "multidisciplinary-care", label: "Multidisciplinary care", area: "Case discussions", icon: "book", description: "Disease-specific clinical questions and multidisciplinary discussion, prepared through reviewed case architecture.", matchTopics: ["Multidisciplinary Care", "Case Discussion", "Care Coordination"] },
    { id: "professional-tools", label: "Professional tools", area: "Professional tools", icon: "spark", description: "Clinical references, calculators, templates, checklists, and downloadable resources will be added when validated.", independent: true }
  ],
  publicContentCategories: [
    { id: "public-tumor-cancer", anchor: "tumor-cancer", label: "Tumor vs cancer", kicker: "Starting point", area: "Tumor versus cancer", description: "A tumor is an abnormal growth. A tumor may be benign. Cancer is a malignant disease that can invade nearby tissue and may spread.", fallbackHref: "index.html#disease-explorer", fallbackLabel: "Explore body systems", matchTopics: ["Tumor & Cancer Basics", "Neoplasia basics"] },
    { id: "public-signs", anchor: "signs", label: "Signs & symptoms", kicker: "When something changes", area: "Signs and symptoms", description: "Symptoms can have many causes. Persistent, worsening, or unusual changes are reasons to seek clinical advice.", fallbackHref: "search.html", fallbackLabel: "Search a concern", matchTopics: ["Signs and Symptoms"] },
    { id: "public-diagnosis", anchor: "diagnosis", label: "Diagnosis", kicker: "Finding an answer", area: "Diagnosis", description: "History, examination, imaging, laboratory tests, and biopsy each answer different questions. A biopsy is often needed to confirm cancer.", fallbackHref: "clinical.html#diagnosis", fallbackLabel: "See clinical depth", matchTopics: ["Diagnosis", "Imaging", "Early Detection", "Pathology"] },
    { id: "public-treatment", anchor: "treatment", label: "Treatment", kicker: "Planning care", area: "Treatment options", description: "Depending on disease type and stage, care may include surgery, radiotherapy, systemic therapy, supportive care, or a combination.", fallbackHref: "resources.html", fallbackLabel: "Open treatment resources", matchTopics: ["Treatment", "Treatment Planning", "Surgery", "Radiotherapy", "Systemic Therapy"] },
    { id: "public-living", anchor: "living", label: "Living with cancer", kicker: "Beyond treatment", area: "Living with cancer", description: "Supportive care, follow-up, rehabilitation, survivorship, advanced disease, and caregiver support remain part of the wider journey.", fallbackHref: "resources.html#patient", fallbackLabel: "Find patient resources", matchTopics: ["Supportive Care", "Follow-up", "Rehabilitation", "Survivorship"] },
    { id: "public-questions", anchor: "questions", label: "Questions to ask", kicker: "Prepare", area: "Questions to ask", description: "Write down what changed, how long it has been happening, family history, medications, and questions about tests or the plan.", fallbackHref: "resources.html#checklists", fallbackLabel: "Open checklists", independent: true }
  ],
  healthcareWorkerContentCategories: [
    { id: "healthcare-clinical-context", anchor: "clinical-context", label: "Clinical context", area: "Clinical context", icon: "book", description: "Understand how symptoms, diagnoses, and treatment plans fit into a patient’s wider care journey without stepping beyond role-specific responsibilities.", emptyLabel: "Professional foundation", matchContentTypes: ["Article", "Case report", "Scientific paper", "Seminar", "Video", "eBook", "Resource"] },
    { id: "healthcare-testing", anchor: "testing", label: "Testing context", area: "Tests and investigations", icon: "search", description: "Learn what imaging, laboratory testing, pathology, and other investigations can contribute to communication, preparation, and follow-up.", emptyLabel: "Care context", matchTopics: ["Diagnosis", "Imaging", "Pathology", "Early Detection", "Laboratory"] },
    { id: "healthcare-care-pathways", anchor: "care-pathways", label: "Care pathways", area: "Care pathways", icon: "path", description: "Follow the connections between assessment, diagnosis, treatment, monitoring, rehabilitation, and supportive care across changing clinical needs.", emptyLabel: "Practical orientation", matchTopics: ["Treatment", "Treatment Planning", "Supportive Care", "Rehabilitation", "Follow-up"] },
    { id: "healthcare-teamwork", anchor: "teamwork", label: "Teamwork", area: "Multidisciplinary collaboration", icon: "spark", description: "Explore how different professional perspectives support safe handovers, informed communication, and coordinated patient-centred care.", emptyLabel: "Shared learning", matchTopics: ["Multidisciplinary Care", "Teamwork", "Care Coordination"] }
  ],
  resourceCategories: [
    { id: "resource-guidelines", label: "Clinical guidelines", icon: "book", audience: "Doctors + Healthcare Professionals", artworkContext: "diagnosis", topic: "Clinical guidance", description: "Source-linked recommendations for diagnosis, treatment, and follow-up, published after editorial review." },
    { id: "resource-patient", anchor: "patient", label: "Patient education", icon: "cell", audience: "Public", artworkContext: "public-education", topic: "Care preparation", description: "Plain-language explainers, questions to ask, and care preparation resources." },
    { id: "resource-checklists", anchor: "checklists", label: "Checklists & templates", icon: "path", audience: "Healthcare Professionals + Public", artworkContext: "therapeutics", topic: "Practical care", description: "Practical prompts for appointments, symptoms, medicines, and treatment conversations." },
    { id: "resource-tools", label: "Calculators & tools", icon: "search", audience: "Doctors + Healthcare Professionals", artworkContext: "clinical-learning", topic: "Clinical tools", description: "Clinically defined tools with a documented method, intended use, and editorial review." },
    { id: "resource-data", label: "Data & statistics", icon: "spark", audience: "All", artworkContext: "oncology", topic: "Medical data", description: "Source-linked disease burden, registry, and public-health data references." },
    { id: "resource-multimedia", label: "Multimedia", icon: "book", audience: "All", artworkContext: "clinical-learning", topic: "Visual learning", description: "Infographics, visual explainers, and source-labelled media collections." }
  ],
  resources: [],
  articles: {
    "indonesia-cancer-statistics-2026": {
      id: "indonesia-cancer-statistics-2026",
      slug: "indonesia-cancer-tumor-statistics-2026-policy-update",
      title: "Indonesia Cancer & Tumor Statistics: 2026 Policy Update",
      seoTitle: "Indonesia Cancer & Tumor Statistics 2026 | BA Medicale",
      dek: "A comprehensive public health review of the 2026 epidemiological update, adapted from the submitted BA Medicale PDF into a web-readable digital magazine view.",
      excerpt: "A public health review of Indonesia's projected cancer burden, prevention context, and the clinical distinction between tumor and cancer.",
      primaryAudience: "PUBLIC",
      secondaryAudiences: ["DOCTOR", "HEALTHCARE WORKER"],
      publicCategories: ["public-tumor-cancer"],
      author: { name: "BA Medicale", type: "Organization" },
      primaryTopic: "Epidemiology & Statistics",
      tags: ["Health Policy", "Prevention & Risk", "Early Detection", "Tumor & Cancer Basics"],
      primaryDiseaseGroup: "cancer-neoplastic",
      secondaryDiseaseGroups: ["preventive-public-health"],
      diseaseCondition: "Cancer across organ systems",
      diseaseSite: "All cancer sites",
      contentType: "Article",
      sourceAttribution: "GLOBOCAN, IARC, WHO, Kementerian Kesehatan RI, and PERABOI",
      publishedDate: "2026-08-24",
      updatedDate: "",
      sortOrder: 1,
      focalPosition: "50% 50%",
      originalPages: "assets/articles/indonesia-cancer-tumor-statistics-2026-policy-update/original-pages.json",
      cover: "assets/articles/indonesia-cancer-statistics-2026-cover.jpg",
      label: "Health policy brief",
      stats: [
        ["396,914", "Projected new cancer cases in 2026"],
        ["234,511", "Projected annual cancer deaths in 2026"],
        ["1,257,297", "Projected 5-year prevalent cases in 2026"]
      ],
      intro: [
        "The latest public health projections for 2026 outline a substantial and shifting burden of cancer and tumor pathologies in Indonesia. Data from GLOBOCAN, the World Health Organization, and the International Agency for Research on Cancer project 396,914 new cancer diagnoses and 234,511 disease-attributable deaths for the year 2026 alone.",
        "At the same time, the 5-year cancer prevalence is projected to surpass 1.25 million cases, creating resource, economic, and system-level pressure across Indonesian healthcare. A clear understanding of clinical terminology, epidemiology, prevention, and care access is essential for public education and policy planning."
      ],
      sections: [
        {
          title: "The clinical frontier: tumor vs cancer distinction",
          body: [
            "A central foundation of oncology and public health education is the distinction between general tumorous growths, or neoplasms, and malignant cancers. Lay vocabulary frequently merges the two terms, but they can represent very different clinical pathways.",
            "A tumor is any abnormal growth or mass of tissue, which may be benign or malignant. Cancer is a subset of tumor characterized by malignant cells that can invade local tissues and metastasize to distant organs. The clinical maxim remains important: all cancers are tumors, but not all tumors are cancer."
          ],
          compare: [
            ["Clinical dimension", "Benign tumor or neoplasm", "Malignant cancer or malignant tumor"],
            ["Infiltration and growth", "Local abnormal tissue growth that does not invade or infiltrate surrounding healthy tissues.", "Rapid unchecked growth characterized by malignant cells that aggressively invade and destroy adjacent tissues."],
            ["Metastasis or spread", "Remains localized to its primary site of origin. Cells do not separate to spread to distant organs.", "Can shed cells that travel through the bloodstream or lymphatic system to form secondary tumors in other organs."],
            ["Clinical risk and prognosis", "Generally non-life-threatening, although removal may be needed if it causes pressure on vital structures.", "Potentially life-threatening if not diagnosed early and managed with appropriate clinical intervention."],
            ["Key examples", "Lipomas, adenomas, and uterine fibroids.", "Breast carcinoma, lung carcinoma, hepatocellular carcinoma, and colorectal cancer."]
          ]
        },
        {
          title: "National epidemiological profile: top 5 cancers in 2026",
          body: [
            "The 2026 epidemiological dataset highlights differences between disease incidence, or the frequency of new diagnoses, and disease mortality, or the frequency of deaths.",
            "Breast cancer and cervical cancer lead in incidence, while lung cancer and liver cancer are leading causes of cancer-related death. This divergence reflects different survival profiles and the need for targeted, site-specific clinical interventions."
          ],
          bullets: [
            "Breast cancer is projected to remain the most frequently diagnosed malignancy, with 73,572 new cases and 8,627 deaths.",
            "Cervical cancer is projected at 36,633 new cases and 8,028 annual deaths, representing a substantial preventable burden through HPV vaccination and systematic Pap/HPV screening.",
            "Lung cancer is projected at 33,712 new cases and 18,771 annual deaths, making it the most fatal malignancy in the dataset and emphasizing the impact of late-stage diagnosis.",
            "Colorectal cancer is projected at 20,615 cases and 11,696 deaths.",
            "Liver cancer is projected at 20,074 cases and 13,528 deaths, with late clinical presentation and chronic viral infections such as hepatitis B contributing to the burden."
          ]
        },
        {
          title: "Driving forces behind the increasing burden",
          body: [
            "The projected rise in cancer incidence and tumor prevalence is driven by demographic, environmental, behavioral, and structural factors across Indonesia."
          ],
          bullets: [
            "Population aging increases the number of people reaching ages where biological cellular mechanisms become more vulnerable to DNA damage and neoplastic transformation.",
            "Behavioral and lifestyle shifts, including urbanization, dietary change, physical inactivity, obesity, and high smoking rates, contribute to cancer risk.",
            "Chronic oncogenic infections remain important structural drivers, including HPV in cervical cancer and hepatitis B in hepatocellular carcinoma.",
            "Environmental exposure, including urban air pollution, occupational exposure, and carcinogens, contributes to cellular damage over time.",
            "Genetic predisposition and diagnostic gaps can compound delayed access to screening, specialist consultation, and risk assessment."
          ]
        },
        {
          title: "Preventative actions and policy recommendations",
          body: [
            "Public health studies indicate that a significant percentage of cancers can be prevented, and many others can be cured if detected early. National health networks advocate a multi-tiered prevention approach."
          ],
          bullets: [
            "Tobacco cessation and limiting alcohol exposure remain central prevention measures, especially for lung cancer and other aerodigestive tract malignancies.",
            "Nutrition and behavioral changes, including physical activity and diets rich in fruits, vegetables, and whole grains, can help mitigate obesity-related cancer pathways.",
            "Systematic vaccination campaigns, including HPV vaccination and hepatitis B vaccination, support prevention of cervical and liver cancers.",
            "Structured screening and early detection, including breast self-exam, clinical breast exam, mammography, VIA, and Pap tests, can help identify premalignant growths and tumor before metastasis."
          ]
        }
      ],
      takeaways: [
        "Not every tumor is malignant cancer, but any new, changing, or persistent mass, lump, or clinical symptom warrants professional medical evaluation.",
        "Reducing Indonesia's cancer burden requires early detection access, prevention policy, healthy lifestyle support, and quality oncology care.",
        "Epidemiology should guide education: high-incidence cancers and high-mortality cancers need different public health and clinical responses."
      ],
      references: [
        "GLOBOCAN 2022-2026 (IARC / WHO): Global Cancer Observatory - Indonesia Country Profiles.",
        "Kementerian Kesehatan RI (Kemenkes): National Cancer Control Guidelines and Registries.",
        "PERABOI (2021-2024): Panduan Penatalaksanaan Kanker di Indonesia.",
        "WHO: Cancer Country Profiles - Indonesia Epidemiological and Infrastructure Indicators."
      ],
      promotion: {
        hook: "Indonesia's cancer burden is changing. What does the 2026 picture show?",
        teaser: [
          "This update brings projected cancer cases, deaths, and prevalence into one national view.",
          "It also shows why prevention, screening, and access to timely care remain public-health priorities."
        ],
        cta: "Read the full article at BAMedicale.com",
        hashtags: ["#IndonesiaCancer", "#CancerStatistics", "#BAMedicaleCom"]
      }
    },
    "nutri-level-metabolic-disease-prevention": {
      id: "nutri-level-metabolic-disease-prevention",
      slug: "front-of-pack-nutri-level-labeling-for-metabolic-disease-prevention",
      title: "Front-of-Pack ‘Nutri-Level’ Labeling for Metabolic Disease Prevention",
      seoTitle: "Nutri-Level Food Labels and Metabolic Disease Prevention | BA Medicale",
      dek: "A patient guide to comparing packaged foods by front-of-pack grades while keeping sugar, sodium, fats, portions, and overall eating habits in view.",
      excerpt: "How a simple front-of-pack grade can help compare packaged foods—and why ingredients, portions, daily habits, and medical follow-up still matter.",
      primaryAudience: "PUBLIC",
      secondaryAudiences: [],
      author: { name: "BA Medicale", type: "Organization" },
      primaryTopic: "Food labeling and metabolic disease prevention",
      tags: ["Front-of-pack labeling", "Nutrition", "Type 2 diabetes", "Hypertension"],
      primaryDiseaseGroup: "endocrine-metabolic",
      secondaryDiseaseGroups: ["cardiovascular", "nutritional", "preventive-public-health"],
      diseaseCondition: "Type 2 diabetes and primary hypertension",
      contentType: "Article",
      sourceAttribution: "BA Medicale patient guide; WHO, PAHO/WHO, and FDA references listed in the source PDF",
      publishedDate: "2026-09-25",
      updatedDate: "",
      sortOrder: 0,
      focalPosition: "50% 50%",
      originalPages: "assets/articles/front-of-pack-nutri-level-labeling-for-metabolic-disease-prevention/original-pages.json",
      cover: "assets/articles/nutri-level-metabolic-disease-prevention-cover.jpg",
      label: "Patient guide",
      intro: [
        "A front-of-pack ‘Nutri-Level’ grade is presented in this guide as a quick way to compare packaged foods and drinks. The illustrated A–E scale draws attention to nutrients of concern, particularly free sugars, sodium, and unhealthy fats. It is a comparison aid, not a diagnosis or a guarantee that a food is healthy. [1][2][8]",
        "Packaged foods and sweetened drinks can contribute to excess intake of these nutrients. Over time, diet is one part of the risk picture for type 2 diabetes, high blood pressure, cardiovascular disease, and other conditions. Labels are most useful alongside a balanced eating pattern, appropriate portions, regular activity, and medical care when needed. [1][2][4]"
      ],
      sections: [
        {
          title: "The big picture: what the label means",
          body: [
            "A front-of-pack label simplifies information that otherwise takes longer to find in the full nutrition panel. In the guide’s illustrative Nutri-Level system, grades A and B generally indicate lower amounts of nutrients of concern, while grades D and E prompt a closer look. Compare products within the same category rather than treating a grade as a complete judgment of a meal or diet. [2][8]",
            "Type 2 diabetes is a chronic condition in which the body becomes resistant to insulin or does not use it effectively, allowing blood sugar to rise. Primary hypertension is persistently high blood pressure that develops over time, often without one identifiable cause. Both may develop gradually; everyday habits, including diet, influence risk. [6][7]"
          ],
          bullets: [
            "A better grade does not mean unlimited portions. Serving size and how often a food is eaten still matter. [1][10]",
            "A product that looks healthy can still contain substantial sugar or sodium. Read the ingredient list and nutrition information when deciding what to buy. [2][8]",
            "A front-of-pack label supports informed choices; it does not replace individual medical advice or treatment. [2][8]"
          ]
        },
        {
          title: "Signs that deserve attention",
          body: [
            "Type 2 diabetes can cause increased thirst, frequent urination, unusual fatigue, blurred vision, slower wound healing, or numbness and tingling in the hands or feet. These signs can be subtle and have other causes; discuss recurring symptoms with a healthcare professional. [6]",
            "High blood pressure often causes no symptoms, so measurement matters even when someone feels well. A severe rise in blood pressure may be accompanied by headache, chest pain, shortness of breath, dizziness, or vision changes. Severe symptoms need urgent medical attention. [7]"
          ]
        },
        {
          title: "Hidden nutrients and everyday risk",
          body: [
            "Foods and drinks that are convenient or appealing can contain more free sugars, sodium, or unhealthy fats than expected. Frequent excess intake can add up over time. Too much free sugar can contribute to unhealthy weight gain and metabolic risk; high sodium intake can raise blood pressure; and industrial trans fats increase cardiovascular risk. [1][3][4][5][6][7]",
            "The guide pairs these nutrients with official intake benchmarks. They describe overall intake, not a target for any single packaged food. [3][4][5]"
          ],
          compare: [
            ["Nutrient", "Why it matters", "Official benchmark"],
            ["Free sugars", "Excess intake can contribute to unhealthy weight gain and metabolic risk.", "WHO recommends less than 10% of total energy from free sugars; below 5% brings additional benefits. [3]"],
            ["Sodium", "High intake increases blood-pressure risk.", "WHO recommends less than 2 g sodium per day, equivalent to less than 5 g salt. [4]"],
            ["Trans fat", "Intake increases cardiovascular risk and should be minimized.", "WHO recommends less than 1% of total energy from trans fat and elimination of industrial trans fats. [5]"]
          ]
        },
        {
          title: "How to use a front-of-pack grade",
          body: [
            "A simple A–E visual scale can help people compare options quickly. In the source guide, A and B generally signal lower amounts of sugars, sodium, and unhealthy fats; D and E signal higher amounts. The illustrated grades are examples for learning how to compare foods, not a substitute for the full nutrition facts. [2][8]"
          ],
          bullets: [
            "Compare similar products: yogurt with yogurt, or cereal with cereal, rather than unrelated foods. [2]",
            "Prefer the better grade more often when choosing packaged foods, while considering the whole meal. [2][8]",
            "Check serving size, ingredients, and the nutrition panel to understand what the grade cannot show. [1][10]"
          ]
        },
        {
          title: "Red flags and real-life shopping",
          body: [
            "Slow down when a product has a poorer grade or clear warnings for sugar, sodium, or unhealthy fats. Sweetened drinks, salty snacks, instant meals, desserts, and highly processed packaged foods often warrant a second look. People living with diabetes, high blood pressure, kidney disease, obesity, or strong family risk should discuss diet choices with a healthcare professional. [1][2][4][5][6][7][8]",
            "The guide’s shopping table uses illustrative examples: bottled iced tea with grade D has high sugar but low sodium and is better treated as an occasional choice; a plain yogurt drink with grade B has low or moderate sugar and low sodium and may be a better frequent choice; an instant noodle cup with grade E has low sugar but high sodium and calls for careful comparison and limited frequency. The examples show why one nutrient or one grade never tells the whole story. [2][8]"
          ],
          bullets: [
            "Compare similar products, not completely different foods. [2]",
            "Choose a better grade more often, especially for foods eaten regularly. [2][8]",
            "Check portion size, ingredients, and how often you eat the product. [1][10]",
            "Build most meals around minimally processed foods; use labels to make smarter packaged-food choices. [1]"
          ],
          subsections: [
            {
              title: "A label is a guide, not a health guarantee",
              body: [
                "The full nutrition facts, ingredients, and overall eating pattern still matter. A useful label supports better choices, but long-term prevention also depends on movement, sleep, and medical follow-up when needed. [1][6][7][10]"
              ]
            }
          ]
        },
        {
          title: "Prevention in practice",
          body: [
            "Front-of-pack labels work best as one part of a wider prevention approach: clearer food information, healthier shopping and meals, an active lifestyle, and clinical follow-up when appropriate. [1][2][6][7]"
          ],
          subsections: [
            {
              title: "Medical care when needed",
              body: [
                "People at risk of, or already diagnosed with, high blood pressure may need blood-pressure checks and follow-up. Blood glucose or HbA1c testing may be appropriate when clinically indicated. Individual counselling can address diet, weight, and cardiovascular risk. Prescribed medicines and ongoing follow-up remain part of care for people who need them. [1][6][7]"
              ]
            },
            {
              title: "Everyday actions",
              body: [
                "Choose better grades more often when buying packaged foods; cut back on sugary drinks and foods high in sodium or unhealthy fats; and build meals around vegetables, fruit, legumes, whole grains, and other minimally processed foods. Stay physically active, maintain a healthy body weight, do not smoke, and follow professional advice about alcohol and sleep. If you already live with diabetes or hypertension, follow your treatment plan and attend routine check-ups. [1][2][3][4][5][6][7][8]"
              ]
            }
          ]
        }
      ],
      takeaways: [
        "Better food information can support better choices, but a front-of-pack grade is only a quick guide. [1][2]",
        "Free sugars, sodium, and trans fats matter because excess intake can influence long-term metabolic and cardiovascular risk. [3][4][5]",
        "Compare similar products and check portions, ingredients, and the full nutrition panel. [2][8][10]",
        "Prevention works best when labels, daily habits, and appropriate medical care work together. [1][6][7]"
      ],
      referencesOrdered: true,
      references: [
        "World Health Organization. Healthy diet. WHO. Updated 26 Jan 2026.",
        "World Health Organization. Nutrition labelling. WHO Food Systems for Health. Accessed Sep 2026.",
        "World Health Organization. Guideline: Sugars intake for adults and children. WHO. 2015.",
        "World Health Organization. Sodium reduction. WHO. Updated 11 May 2026.",
        "World Health Organization. Trans fat. WHO. Updated 24 Jan 2024.",
        "World Health Organization. Diabetes. WHO Fact Sheet. Updated 14 Nov 2024.",
        "World Health Organization. Hypertension. WHO Fact Sheet. Updated 25 Sep 2025.",
        "Pan American Health Organization / World Health Organization. Front-of-package labelling. PAHO/WHO. Accessed Sep 2026.",
        "World Health Organization. Nutrition labelling: policy brief. WHO. 7 Jun 2022.",
        "U.S. Food and Drug Administration. How to Understand and Use the Nutrition Facts Label. FDA. Updated 5 Mar 2024."
      ],
      promotion: {
        hook: "What can a front-of-pack grade tell you—and what can it miss?",
        teaser: [
          "Compare packaged foods more quickly while keeping sugar, sodium, fats, and portion size in view.",
          "See how everyday shopping choices fit into a broader plan for metabolic health."
        ],
        cta: "Read the full guide at BAMedicale.com",
        hashtags: ["#FoodLabels", "#MetabolicHealth", "#BAMedicaleCom"]
      }
    },
    "tumor-vs-cancer-guide": {
      id: "tumor-vs-cancer-guide",
      slug: "tumor-vs-cancer-understanding-the-difference",
      title: "Tumor vs Cancer: Understanding the Difference",
      seoTitle: "Tumor vs Cancer: Understanding the Difference | BA Medicale",
      dek: "A clear, non-technical guide to two commonly confused terms: what a tumor is, what cancer means, and why appropriate evaluation matters.",
      excerpt: "A practical guide to benign and malignant tumor, cancer, metastasis, biopsy, and when a new or changing lump needs medical assessment.",
      primaryAudience: "PUBLIC",
      secondaryAudiences: ["DOCTOR", "HEALTHCARE WORKER"],
      publicCategories: ["public-tumor-cancer", "public-diagnosis"],
      author: { name: "BA Medicale", type: "Organization" },
      primaryTopic: "Tumor & Cancer Basics",
      tags: ["Benign Tumor", "Malignant Tumor", "Biopsy & Pathology"],
      primaryDiseaseGroup: "cancer-neoplastic",
      secondaryDiseaseGroups: [],
      diseaseCondition: "Tumor and cancer",
      diseaseSite: "All cancer sites",
      contentType: "Educational guide",
      sourceAttribution: "Submitted BA Medicale educational article",
      publishedDate: "2026-08-25",
      updatedDate: "",
      sortOrder: 2,
      focalPosition: "50% 50%",
      originalPages: "assets/articles/tumor-vs-cancer-understanding-the-difference/original-pages.json",
      cover: "assets/articles/tumor-vs-cancer-educational-guide.jpg",
      label: "Public education guide",
      intro: [
        "A tumor and cancer are related terms, but they do not mean exactly the same thing. A tumor is an abnormal mass of tissue that may be benign or malignant. Cancer is malignant disease, in which abnormal cells can invade nearby tissues and may spread to other parts of the body.",
        "Understanding the difference can reduce unnecessary fear while reinforcing the value of proper evaluation. The appearance, size, location, or growth rate of a lump alone cannot establish a diagnosis. Examination, imaging, and sometimes biopsy help healthcare professionals determine what an abnormal growth represents."
      ],
      sections: [
        {
          title: "What is a tumor?",
          body: [
            "The body is made of cells that normally grow, divide, perform specific functions, and die in a controlled way. When this regulation is disrupted, cells may grow or accumulate abnormally. A collection of these cells can form a mass called a tumor, also known as a neoplasm.",
            "Tumors are commonly described as benign or malignant. A benign tumor is non-cancerous and generally remains localized. Many benign tumors grow slowly and may never cause serious problems, but benign does not automatically mean harmless. A benign tumor can still matter if it grows large, presses on nerves or organs, causes bleeding, produces hormones, or develops in a confined space such as the brain."
          ],
          bullets: [
            "Examples of benign tumors include lipomas from fat tissue, adenomas from glandular tissue, uterine fibroids, some meningiomas, and hemangiomas involving blood vessels.",
            "A benign tumor does not invade surrounding tissues or spread to distant organs."
          ]
        },
        {
          title: "What is cancer?",
          body: [
            "Cancer is a broad term for diseases characterized by malignant cells. These cells have acquired biological changes that allow them to grow abnormally, invade nearby structures, and potentially spread.",
            "A malignant tumor is cancerous. Cancer cells can infiltrate surrounding tissue and may enter blood vessels or lymphatic channels. Some can travel to distant organs and establish new cancer deposits, a process called metastasis."
          ],
          bullets: [
            "Breast, lung, colon, and liver cancers commonly form solid malignant tumors.",
            "Not every cancer forms a solid lump. Leukemia is a cancer of blood-forming tissues and is generally not described as a single solid tumor."
          ]
        },
        {
          title: "The main differences",
          body: [
            "Biological behavior is more complex than a simple checklist, but several characteristics help explain the difference between benign tumors and malignant tumors."
          ],
          compare: [
            ["Clinical dimension", "Benign tumor", "Malignant tumor or cancer"],
            ["Nature", "Non-cancerous.", "Cancerous."],
            ["Local behavior", "Usually remains localized and may have relatively clear boundaries.", "Can invade nearby tissue and may have irregular or infiltrative borders."],
            ["Growth", "Often grows slowly, although growth rate alone cannot determine whether a mass is cancerous.", "May grow more rapidly or unpredictably, but growth rate alone is not diagnostic."],
            ["Spread", "Does not metastasize.", "May spread through blood or lymphatic pathways."],
            ["Health impact", "Can still cause important problems because of size or location.", "Can become life-threatening when it invades vital structures or spreads to distant organs."]
          ]
        },
        {
          title: "How normal cells can become cancerous",
          body: [
            "Cancer usually develops through an accumulation of changes in the genetic material and regulatory systems of cells. These changes can occur over time. Aging, inherited genetic factors, environmental exposures, infections, radiation, tobacco, alcohol, and other lifestyle or biological influences may contribute depending on the cancer type.",
            "The process is not simply normal cell, then benign tumor, then cancer in every person. Some cancers develop without a previously recognized benign tumor, and most benign tumors never become malignant. This sequence is best understood as a simplified educational model, not a universal pathway."
          ]
        },
        {
          title: "Why appearance alone is not enough",
          body: [
            "A lump that feels smooth or grows slowly is not automatically benign, and a rapidly growing or irregular mass is not automatically cancer. Symptoms, physical examination, imaging, laboratory tests, and the person's overall clinical context can provide important clues, but they may not establish the final diagnosis.",
            "When necessary, a biopsy allows tissue or cells to be examined by a pathologist. This microscopic evaluation can determine whether a lesion is benign, malignant, or has another diagnosis. Additional tests may help identify the tumor type, molecular characteristics, extent of disease, or stage."
          ]
        },
        {
          title: "Why early evaluation matters",
          body: [
            "Many lumps and abnormal findings are not cancer. Nevertheless, a new or changing mass should not be classified by appearance or assumption alone. Appropriate evaluation can identify benign conditions that need little or no treatment, benign tumors that need management because of size or location, and cancers for which earlier diagnosis may provide more treatment options."
          ],
          bullets: [
            "Seek medical assessment for a new persistent lump or an existing lump that changes in size or character.",
            "Unexplained bleeding, persistent swelling, unexplained weight loss, or symptoms that do not resolve can also justify assessment. These findings can have many causes and are not proof of cancer.",
            "The same organ can develop benign and malignant growths. The distinction depends on the cells and biological behavior of the lesion, not simply on where it appears."
          ]
        }
      ],
      takeaways: [
        "A tumor is an abnormal growth or mass and can be benign or malignant. Cancer is malignant disease.",
        "Not every tumor is cancer, and some cancers, such as leukemia, do not form a typical solid tumor.",
        "A diagnosis should be based on appropriate medical assessment rather than the appearance, size, location, or growth rate of a lump alone."
      ],
      references: [
        "Submitted source: BAMedicale_Tumor_vs_Cancer_Educational_Article.pdf.",
        "Educational scope: this guide supports general understanding and does not replace individualized medical evaluation, diagnosis, or treatment."
      ],
      promotion: {
        hook: "A tumor is not automatically cancer. Here is the difference that matters.",
        teaser: [
          "Benign and malignant growths can behave very differently, and a lump cannot be classified by appearance alone.",
          "Learn why examination, imaging, and sometimes biopsy guide the next step."
        ],
        cta: "Read the full guide at BAMedicale.com",
        hashtags: ["#TumorVsCancer", "#CancerEducation", "#BAMedicaleCom"]
      }
    },
    "thyroid-cancer-four-main-types": {
      id: "thyroid-cancer-four-main-types",
      slug: "thyroid-cancer-four-main-types",
      title: "Thyroid Cancer: Understanding the Four Main Types, How They Spread, and Their Prognosis",
      seoTitle: "Thyroid Cancer: Four Main Types, Spread and Prognosis | BA Medicale",
      dek: "Understanding these differences is essential because each type has distinct patterns of progression, metastatic behaviour, and prognosis.",
      excerpt: "An author-edited overview of papillary, follicular, medullary, and anaplastic thyroid carcinoma, including spread patterns and prognosis.",
      primaryAudience: "DOCTOR",
      secondaryAudiences: [],
      author: { name: "dr. Adlina Karisyah, SpB.", type: "Person" },
      primaryTopic: "Thyroid cancer",
      professionalCategory: "pathology",
      professionalArea: "Pathology & cytology",
      tags: ["Thyroid Cancer", "Pathology", "Prognosis"],
      primaryDiseaseGroup: "endocrine-metabolic",
      secondaryDiseaseGroups: ["cancer-neoplastic"],
      diseaseCondition: "Thyroid cancer",
      diseaseSite: "Thyroid gland",
      contentType: "Article",
      sourceAttribution: "Author-edited BA Medicale manuscript",
      publishedDate: "2026-10-21",
      updatedDate: "",
      sortOrder: 4,
      focalPosition: "50% 50%",
      cover: "assets/articles/thyroid-cancer-four-main-types/poster.jpg",
      sourceManifest: "assets/articles/thyroid-cancer-four-main-types/manuscript.json",
      label: "Doctor education article",
      intro: [],
      sections: [],
      takeaways: [],
      references: [],
      promotion: {
        hook: "Thyroid Cancer: Understanding the Four Main Types, How They Spread, and Their Prognosis",
        teaser: [
          "Understanding these differences is essential because each type has distinct patterns of progression, metastatic behaviour, and prognosis.",
          "The specific cancer type, stage, and extent of disease are critical factors in determining prognosis."
        ],
        cta: "Read the full article at BAMedicale.com",
        hashtags: ["#ThyroidCancer", "#MedicalEducation", "#BAMedicaleCom"]
      }
    },
    "thyroid-cancer-staging-risk-stratification": {
      id: "thyroid-cancer-staging-risk-stratification",
      slug: "thyroid-cancer-staging-risk-stratification",
      title: "Thyroid Cancer Staging & Risk Stratification",
      seoTitle: "Thyroid Cancer Staging & Risk Stratification (AJCC 8th) | BA Medicale",
      dek: "A comprehensive clinical framework for adult and pediatric differentiated, medullary, and anaplastic thyroid carcinoma.",
      excerpt: "A clinical guidance report on AJCC 8th edition TNM staging, stage grouping by subtype and age, pediatric ATA risk categories, and response-to-therapy assessment in thyroid cancer.",
      primaryAudience: "DOCTOR",
      secondaryAudiences: [],
      author: { name: "BA Medicale", type: "Organization" },
      primaryTopic: "Staging",
      professionalCategory: "staging",
      professionalArea: "Staging",
      tags: ["Thyroid Cancer", "TNM", "Risk Stratification", "Pediatric Thyroid Cancer"],
      primaryDiseaseGroup: "endocrine-metabolic",
      secondaryDiseaseGroups: ["cancer-neoplastic"],
      diseaseCondition: "Thyroid cancer",
      diseaseSite: "Thyroid gland",
      contentType: "Article",
      sourceAttribution: "BA Medicale clinical guidance report",
      publishedDate: "2026-11-21",
      updatedDate: "",
      sortOrder: 6,
      focalPosition: "50% 50%",
      cover: "assets/articles/thyroid-cancer-staging-risk-stratification/poster.jpg",
      sourceManifest: "assets/articles/thyroid-cancer-staging-risk-stratification/manuscript.json",
      label: "Doctor education article",
      intro: [],
      sections: [],
      takeaways: [],
      references: [],
      promotion: {
        hook: "Microscopic extrathyroidal extension no longer makes a thyroid tumor T3.",
        teaser: [
          "AJCC 8th edition raised the DTC age cutoff from 45 to 55 years and moved Level VII nodes into N1a.",
          "Staging predicts cancer-specific mortality, not recurrence: pair it with ATA risk stratification and response-to-therapy assessment."
        ],
        cta: "Read the clinical guidance report at BAMedicale.com",
        hashtags: ["#ThyroidCancer", "#AJCC8", "#BAMedicaleCom"]
      }
    },
    "low-back-pain-adults-25-to-49": {
      "id": "low-back-pain-adults-25-to-49",
      "slug": "low-back-pain-adults-25-to-49",
      "title": "Low Back Pain in Adults Aged 25 to 49",
      "seoTitle": "Low Back Pain in Adults Aged 25 to 49 | BA Medicale",
      "dek": "A leading cause of lost healthy life in working-age adults, and what actually helps",
      "excerpt": "Why low back pain matters at 25 to 49, the warning signs, and what guidelines say helps.",
      "primaryAudience": "PUBLIC",
      "secondaryAudiences": [],
      "author": {
        "name": "BA Medicale",
        "type": "Organization"
      },
      "primaryTopic": "Back health",
      "tags": [
        "Low Back Pain",
        "Back Pain",
        "Exercise",
        "Prevention"
      ],
      "primaryDiseaseGroup": "musculoskeletal",
      "secondaryDiseaseGroups": [],
      "diseaseCondition": "Low back pain",
      "contentType": "Article",
      "sourceAttribution": "BA Medicale Public Medical Education; reviewed by dr. Adlina Karisyah, SpB.",
      "publishedDate": "2026-12-13",
      "updatedDate": "",
      "sortOrder": 0,
      "focalPosition": "50% 50%",
      "cover": "assets/articles/low-back-pain-adults-25-to-49/poster.png",
      "sourceManifest": "assets/articles/low-back-pain-adults-25-to-49/manuscript.json",
      "label": "Patient guide",
      "intro": [],
      "sections": [],
      "takeaways": [],
      "references": [],
      "promotion": {
        "hook": "Low back pain at 25 to 49",
        "teaser": [
          "Most episodes improve with movement, heat and time.",
          "Know the warning signs that need care."
        ],
        "cta": "Read the full article at BAMedicale.com",
        "hashtags": [
          "#LowBackPain",
          "#BackHealth",
          "#BAMedicaleCom"
        ]
      }
    },
    "targeted-oncology-anti-egfr-therapeutics": {
      id: "targeted-oncology-anti-egfr-therapeutics",
      slug: "targeted-oncology-anti-egfr-therapeutics",
      title: "TARGETED ONCOLOGY: ANTI-EGFR THERAPEUTICS",
      seoTitle: "Anti-EGFR Therapeutics | BA Medicale",
      dek: "Mechanisms of Action, Clinical Indications, Toxicity Management & Resistance Pathways",
      excerpt: "An author-approved clinical monograph on anti-EGFR pharmacology, biomarker-driven indications, toxicity management, and resistance strategies.",
      primaryAudience: "DOCTOR",
      secondaryAudiences: [],
      author: { name: "dr. Adlina Karisyah, SpB.", type: "Person" },
      primaryTopic: "Systemic Therapy",
      professionalCategory: "therapeutics",
      professionalArea: "Therapeutics",
      tags: ["EGFR", "Targeted Therapy", "Lung Cancer", "Colorectal Cancer"],
      primaryDiseaseGroup: "cancer-neoplastic",
      contentType: "Article",
      sourceAttribution: "Author-approved BA Medicale clinical monograph",
      publishedDate: "2026-11-11",
      updatedDate: "",
      sortOrder: 5,
      focalPosition: "50% 50%",
      cover: "assets/articles/targeted-oncology-anti-egfr-therapeutics/poster.jpg",
      sourceManifest: "assets/articles/targeted-oncology-anti-egfr-therapeutics/manuscript.json",
      label: "Doctor education article",
      intro: [],
      sections: [],
      takeaways: [],
      references: [],
      promotion: {
        hook: "TARGETED ONCOLOGY: ANTI-EGFR THERAPEUTICS",
        teaser: [
          "Explore anti-EGFR pharmacology, biomarker-driven indications, toxicity management, and resistance strategies.",
          "Read the author-approved clinical monograph by dr. Adlina Karisyah, SpB."
        ],
        cta: "Read the full article at BAMedicale.com",
        hashtags: ["#TargetedOncology", "#EGFR", "#BAMedicaleCom"]
      }
    },
    "parotid-gland-metastasis-from-breast-cancer": {
      id: "parotid-gland-metastasis-from-breast-cancer",
      slug: "parotid-gland-metastasis-from-breast-cancer",
      title: "Parotid Gland Metastasis From Breast Cancer: A Case Report",
      seoTitle: "Parotid Gland Metastasis From Breast Cancer: A Case Report | BA Medicale",
      dek: "A published case report describing parotid gland metastasis from breast cancer, including diagnostic evaluation, local control, and systemic treatment planning.",
      excerpt: "A published case report of parotid gland metastasis from breast cancer, with imaging, cytology, surgery, pathology, radiotherapy, and systemic treatment considerations.",
      primaryAudience: "DOCTOR",
      secondaryAudiences: [],
      authors: [
        { name: "Dr. dr. Bob Andinata, Sp.B., Subsp. Onk(K)", type: "Person" },
        { name: "Dewi Iriani", type: "Person" },
        { name: "dr. Adlina Karisyah, SpB.", type: "Person" }
      ],
      primaryTopic: "Diagnostic advances",
      professionalCategory: "diagnosis",
      professionalArea: "Diagnostic advances",
      scientificWork: true,
      schemaType: "ScholarlyArticle",
      tags: ["Breast Cancer", "Parotid Gland", "Metastasis"],
      primaryDiseaseGroup: "breast",
      secondaryDiseaseGroups: ["cancer-neoplastic"],
      diseaseCondition: "Breast cancer with parotid gland metastasis",
      diseaseSite: "Breast and parotid gland",
      contentType: "Case report",
      sourceAttribution: "Indonesian Journal of Cancer, Vol 14(3), 97-100, September 2020",
      publishedDate: "2026-09-01",
      originalPublicationDateLabel: "September 2020",
      updatedDate: "",
      sortOrder: 3,
      focalPosition: "50% 50%",
      cover: "assets/articles/parotid-gland-metastasis-from-breast-cancer/poster.png",
      label: "Published case report",
      quickRead: false,
      inArticleNavigation: false,
      intro: [],
      paper: {
        sourceTitle: "Parotid Gland Metastasis From Breast Cancer: A Case Report",
        authorsText: "Bob Andinata¹, Dewi Iriani², Adlina Karisyah¹",
        publicationDetails: "Indonesian Journal of Cancer, Vol 14(3), 97-100, September 2020 · DOI: http://dx.doi.org/10.33371/ijoc.v14i3.723",
        affiliations: [
          "Department of Surgical Oncology, Dharmais Cancer Hospital - National Cancer Center, Jakarta, Indonesia",
          "Department of Anatomical Pathology, Dharmais Cancer Hospital - National Cancer Center, Jakarta, Indonesia"
        ],
        articleInfo: [
          ["Received", "16 March 2020"],
          ["Reviewed", "10 June 2020"],
          ["Accepted", "08 July 2020"]
        ],
        keywords: "breast cancer, metastasis, parotid gland, parotidectomy, systemic therapy",
        abstract: [
          "Introduction: Breast cancer metastasis at the parotid gland is uncommon. There were only 21 cases reported until the recent year, and none of them came from Indonesia. The reports showed that breast cancer metastasis is more often found at the liver, lung, bone, and brain. Therefore, any masses found on the parotid are usually considered as a double primer.",
          "Case Presentation: We report a case of a woman, firstly diagnosed with luminal A stage IIA breast cancer at 39 years old. The patient had undergone breast-conserving therapy (BCT), followed by adjuvant hormonal therapy before being diagnosed with bone metastasis four years later. She also complained about a painful mass on her left upper neck. Ultrasonography and CT-scan resulted in insignificant abnormality. After a year with increasing painful mass, we performed FNAB. The result showed metastatic adenocarcinoma with a suspicious breast cancer origin. We did total parotidectomy with facial nerve preservation to alleviate the pain. Pathology results showed a confirmed diagnosis of breast cancer metastasis. The patient was given radiotherapy as local control and was scheduled to receive chemotherapy as systemic therapy.",
          "Conclusions: Parotid mass with a clinical symptom in the patient with the history of breast cancer should be evaluated firstly by imaging and may be followed by cytology or pathology evaluation to confirm whether it is primary or secondary malignancy. If the parotid metastasis from breast cancer is confirmed, we should consider adding systemic therapy after completing the local control."
        ]
      },
      sections: [
        {
          title: "Introduction",
          body: [
            "Breast cancer is the most common malignancy found in women, not only in Indonesia but also around the world. Indonesian Ministry of Health in 2013 published a report mentioning the breast cancer prevalence in Indonesia of 0.5%. Breast cancer was the second most common malignancy in women after cervical cancer [1]. The number has been increasing over the years. GLOBOCAN in 2018 reported breast cancer as the first most common malignancy in women in Indonesia with 16.7% of new cases compared to cervical cancer with 9.3% of new cases [2,3].",
            "The high prevalence of breast cancer makes this malignancy one of the biggest health burdens in Indonesia. Patients who are diagnosed with breast cancer often neglect the mass until it enlarges, becomes painful, and even becomes an ulcer. They seek medical advice when their conditions have already become advanced with a high possibility of distant metastasis and an increased rate of mortality compared to the early stage [4]. Breast cancer metastasis is commonly found in regional axillary lymph nodes. It is also commonly found to metastasize to lungs, liver, brain, and bones [5,6]. Meanwhile, the parotid gland is a rare site for breast cancer metastasis. In salivary gland malignancies, metastases from other organs are counted less than 10%, which are often found from head and neck malignancies [7]. In this study, we report a case of parotid gland metastasis from breast cancer, a rare case with only 21 cases reported in the last 37 years."
          ]
        },
        {
          title: "Case presentation",
          body: [
            "A woman was firstly diagnosed with stage IIA (T2N0M0) breast cancer at 39 years old. Immunohistochemistry (IHC) results showed 30% positive ER, negative PR, negative HER2, and 3% of Ki67 detected. She came after completing breast-conserving surgery (BCS) in the previous hospital and was referred to our hospital for radiotherapy. After completing 25 sessions of radiotherapy, we gave her monthly injection of goserelin combined with 20 mg tamoxifen a day. We decided to do laparoscopic bilateral salpingo-oophorectomy (BSO) considering her age at that time which was still in the early 40s. Tamoxifen was switched to anastrozole after BSO. She continued oral hormonal therapy for the next three years without any significant complaint. Her first problem was pain in her right upper arm which was assessed as bone metastasis. We referred her to a radiooncologist to be given palliative radiotherapy. She was also given monthly bisphosphonate injection. We switched anastrozole to letrozole due to the progressivity of the disease. A few months later, she started complaining about a painful mass in her left upper neck. Initially, there was no facial asymmetry. We evaluated the mass using ultrasonography and CT-scan. The result showed parotid gland inflammation without any signs of malignancy.",
            "We decided to observe the progressivity of the mass while giving her a course of antibiotics. A year after diagnosed with bone metastasis in the humerus, the patient had other metastases to the sacrum and iliac bone. Biphosphonate injection was planned to be given for the next two years. Because the pain persisted after the course of antibiotics, we decided to do fine-needle aspiration biopsy (FNAB). The result indicated the presence of adenocarcinoma suspicious breast cancer metastasis. The tumor board recommended parotidectomy surgery. Figure 1 shows the parotid mass found during total parotidectomy, and Figure 2 shows the condition after total parotidectomy. The pathology result showed a confirmed diagnosis of breast cancer metastasis. Figure 4, 5 show the histopathological image under the microscope with 4x and 20x magnification. The patient was given radiotherapy as local control and was scheduled to receive chemotherapy as systemic therapy. The local condition a month after receiving the radiotherapy is shown in Figure 3."
          ],
          figures: [
            { src: "assets/articles/parotid-gland-metastasis-from-breast-cancer/figure-1.png", caption: "Figure 1. Parotid mass was found during total parotidectomy" },
            { src: "assets/articles/parotid-gland-metastasis-from-breast-cancer/figure-2.png", caption: "Figure 2. Post total thyroidectomy" },
            { src: "assets/articles/parotid-gland-metastasis-from-breast-cancer/figure-3.png", caption: "Figure 3. Tumor cells, some formed glandular structure, infiltrative in stroma (HE, 20x)" },
            { src: "assets/articles/parotid-gland-metastasis-from-breast-cancer/figure-4.png", caption: "Figure 4. Tumor cell infiltrating some of salivary gland (HE, 4x)" },
            { src: "assets/articles/parotid-gland-metastasis-from-breast-cancer/figure-5.png", caption: "Figure 5. A month after radiotherapy" }
          ]
        },
        {
          title: "Discussion",
          body: [
            "Parotid gland metastasis from other primary carcinoma contributed to less than 9-15% of the cases compared to primary carcinoma in parotid gland [7-9]. Furthermore, there is no valid data about the frequency of parotid gland metastases of breast cancer. Carcinoma can be metastasized through the lymphatic route, hematogenous, or direct invasion. Hematogenous metastases from infraclavicular primary carcinoma are usually found in the submandibular gland while, in the parotid gland, 2/3 cases of metastases are usually from head & neck cancer. Distant metastases from breast to parotid gland may occur through the thoracic duct or Batson’s paraspinal venous plexus avoiding pulmonary filter [7]. Ando et al. [10] in their study reported a relatively equal proportion of contralateral and ipsilateral parotid gland involvement in breast cancer metastasis cases. It supports the possibility of hematogenous spreading compared to the direct lymphatic route. Furthermore, Khurana et al. [11] in their case study also reported no axillary lymph node involvement in 25 lymph nodes dissected in the patient with parotid gland metastases of breast cancer. The patient in Khurana’s case also had been given infra and supraclavicular locoregional radiotherapy other than whole breast radiotherapy, so that she concluded that it was a hematogenous metastasis [11].",
            "In this patient with stage IIA breast cancer, the initial complaint indicating the problem in the parotid gland was a painful mass in the upper left neck. After the ultrasonography evaluation, we should evaluate the mass using a contrast CT scan of the skull base to clavicle and thorax. The next important examination is a fine-needle aspiration biopsy [12]. The study by Alath et al. [13] reported that 85% of FNA cytology could differentiate malignant from benign lesions and metastatic from primary malignancy in the parotid gland. The diagnostic process is indeed a challenge because of histopathology and IHC similarities between primary parotid malignancy and metastases of breast cancer. In IHC, primary salivary gland carcinoma shares similar positive results with breast cancer metastases for CK7, GCDFP-15, AR, HER2/neu staining, and, rarely, positive for ER (1%) and PR (5%). Therefore, Alath et al. [13] concluded that in the case of the positive history of malignancy in other organs, the parotid mass should be considered as metastatic from other primary until proven otherwise.",
            "The variety of biological characteristics in breast cancer brings out various clinical conditions. Thus, breast cancer treatment has to be tailored and individualized considering the stage, subtype, and personal medical condition [14]. We decided to do FNAB after evaluating a parotid CT scan in this patient. The result indicated the presence of adenocarcinoma suspicious breast cancer metastases. We treated the patient by doing total left parotidectomy. In addition, we referred the patient to do radiotherapy since there was visible residue left intraoperative. In the previous similar reports, single parotid gland metastasis from breast cancer was treated by doing superficial or total parotidectomy while preserving facial nerves to achieve a free margin [7,9,10]. Meanwhile, there is another distant metastasis reported by Cao et al. [8] in the study suggesting systemic therapy instead. The study recommended giving chemotherapy or hormonal therapy instead of surgery and radiotherapy for the patient with more than one distant metastasis [8]."
          ]
        },
        {
          title: "Conclusions",
          body: [
            "Parotid mass with a clinical symptom in the patient with the history of breast cancer should be evaluated firstly by imaging and may be followed by cytology or pathology evaluation to confirm whether it is primary or secondary malignancy. If parotid metastasis from breast cancer is confirmed, we should consider adding systemic therapy after completing local control."
          ]
        },
        {
          title: "Declarations",
          subsections: [
            { title: "Competing of Interest", body: ["The authors declare no competing interest in this study."] }
          ]
        }
      ],
      referencesTitle: "References",
      referencesOrdered: true,
      references: [
        "INFODATIN. Situasi Penyakit Kanker. Jakarta: Kementerian Kesehatan RI, 2015.",
        "Indonesia: Cancer Fact Sheet. United States: International Agency for Research on Cancer, 2018.",
        "Bray F, Ferlay J, Soerjomataram I, Siegel RL, Torre LA, Jemal A. Global Cancer Statistics 2018: GLOBOCAN Estimates of Incidence and Mortality Worldwide for 36 Cancers in 185 Countries. CA Cancer J Clin. 2018;68:394-424.",
        "Mardela AP, Manewat K, Sangchan H. Breast cancer awareness among Indonesian women at moderate-to-high risk. Nurs Health Sci. 2017;19:301-6.",
        "Barsky SH, Gradishar WJ, Recht A, Urist MM. The breast: comprehensive management of benign and malignant disease. Philadelphia: Elsevier Saunders; 2009.",
        "Dixon JM. ABC of breast disease. 3 ed. United Kingdom: Blackwell Publishing; 2006.",
        "Kmeid M, Kamar FG, Nasser S, Moukarzel N. Metachronous, Single Metastasis to the Parotid, from Primary Breast Cancer: A Case Report and Review of the Literature. Case Rep Oncol Med. 2015;2016:1-5.",
        "Cao X-S, Cong B-B, Yu Z-Y. Parotid gland metastasis from carcinoma of the breast detected by PET/CT. Medicine. 2018;97(21):1-4.",
        "Bohli M, Tebra S, Jaffel H, Bouaounia N. Parotid gland metastasis from breast origin. J Clin Case Rep. 2018;8(6):1-3.",
        "Ando K, Masumoto N, Sakamoto M, Teraoka K, Suzukia T, Kurihara T, et al. Parotid Gland Metastasis of Breast Cancer: Case Report and Review of the Literature. Breast Care. 2011;6:471-3.",
        "Khurana R, Azam M. An unusual case of solitary parotid metastasis from early stage breast carcinoma. Clinical Cancer Investigation Journal. 2016;5(3):250-2.",
        "NCCN clinical practice guidelines in oncology: head and neck cancers. Salivary gland tumors. United States: National Comprehensive Cancer Network; 2019.",
        "Alath P, Kapila K, Hussein S, Amanguno H, Hebbar HG, George SS, et al. Parotid gland metastasis of breast cancer diagnosed on fine needle aspiration cytology: case report and review of literature. Cuytopathology. 2014;25(5):346-8.",
        "Kurnia A, Brahma B, Hernowo B, Khambri D, Purwanto DJ, Suprabawati DGA, et al. Panduan petalaksanaan kanker payudara. Jakarta: PERABOI; 2015."
      ],
      promotion: {
        hook: "Parotid Gland Metastasis From Breast Cancer: A Case Report",
        teaser: [
          "Parotid mass with a clinical symptom in the patient with the history of breast cancer should be evaluated firstly by imaging and may be followed by cytology or pathology evaluation to confirm whether it is primary or secondary malignancy.",
          "If parotid metastasis from breast cancer is confirmed, we should consider adding systemic therapy after completing local control."
        ],
        cta: "Read the full case report at BAMedicale.com",
        hashtags: ["#BreastCancer", "#ParotidGland", "#BAMedicaleCom"]
      }
    }
  },
  ebooks: [
  {
    "id": "ebook-foundations-of-clinical-oncology",
    "slug": "foundations-of-clinical-oncology",
    "title": "Foundations of Clinical Oncology",
    "publishedDate": "2026-09-19",
    "publicationStatus": "coming-soon",
    "state": "Coming Soon",
    "demo": true,
    "primaryAudience": "DOCTOR",
    "primaryDiseaseGroup": "cancer-neoplastic",
    "topics": [],
    "contentType": "eBook",
    "cover": "",
    "author": null,
    "description": "Placeholder catalog preview. Content coming soon.",
    "pages": [],
    "access": "free",
    "commerceStatus": "not-for-sale"
  },
  {
    "id": "ebook-advanced-diagnostics-and-management-of-thyroid-nodules",
    "slug": "advanced-diagnostics-and-management-of-thyroid-nodules",
    "title": "Advanced Diagnostics and Management of Thyroid Nodules",
    "subtitle": "Ultrasonographic Evaluation, Bethesda Risk Stratification, and Targeted Therapeutic Strategies",
    "publishedDate": "2026-09-19",
    "publicationMonth": "2026-09",
    "publicationDateLabel": "September 2026",
    "publicationStatus": "published",
    "state": "Clinical Reference E-Book",
    "demo": false,
    "indexable": true,
    "sortOrder": 10,
    "primaryAudience": "DOCTOR",
    "primaryDiseaseGroup": "endocrine-metabolic",
    "diseaseCondition": "Thyroid nodules",
    "professionalCategory": "diagnosis",
    "topics": [
      "Diagnosis",
      "Treatment Planning"
    ],
    "tags": [
      "Ultrasonography",
      "ACR TI-RADS",
      "Bethesda System",
      "FNAB",
      "PEA",
      "RFA",
      "Targeted Therapy"
    ],
    "contentType": "eBook",
    "cover": "assets/ebooks/advanced-diagnostics-and-management-of-thyroid-nodules/cover.jpg",
    "coverAsPage": true,
    "author": {
      "name": "BA Medicale Editorial Team",
      "type": "Organization"
    },
    "publisher": "BA Medicale Medical Series",
    "description": "Ultrasonographic evaluation, Bethesda risk stratification, and targeted therapeutic strategies for thyroid nodules. A nine-page clinical reference from BA Medicale Medical Series.",
    "sourcePages": true,
    "pageAspect": 1.2941176470588236,
    "pageManifest": "assets/ebooks/advanced-diagnostics-and-management-of-thyroid-nodules/pages.json",
    "pages": [
      {
        "image": "assets/ebooks/advanced-diagnostics-and-management-of-thyroid-nodules/page-1.png",
        "title": "Source PDF page 1"
      },
      {
        "image": "assets/ebooks/advanced-diagnostics-and-management-of-thyroid-nodules/page-2.png",
        "title": "Source PDF page 2"
      },
      {
        "image": "assets/ebooks/advanced-diagnostics-and-management-of-thyroid-nodules/page-3.png",
        "title": "Source PDF page 3"
      },
      {
        "image": "assets/ebooks/advanced-diagnostics-and-management-of-thyroid-nodules/page-4.png",
        "title": "Source PDF page 4"
      },
      {
        "image": "assets/ebooks/advanced-diagnostics-and-management-of-thyroid-nodules/page-5.png",
        "title": "Source PDF page 5"
      },
      {
        "image": "assets/ebooks/advanced-diagnostics-and-management-of-thyroid-nodules/page-6.png",
        "title": "Source PDF page 6"
      },
      {
        "image": "assets/ebooks/advanced-diagnostics-and-management-of-thyroid-nodules/page-7.png",
        "title": "Source PDF page 7"
      },
      {
        "image": "assets/ebooks/advanced-diagnostics-and-management-of-thyroid-nodules/page-8.png",
        "title": "Source PDF page 8"
      },
      {
        "image": "assets/ebooks/advanced-diagnostics-and-management-of-thyroid-nodules/page-9.png",
        "title": "Source PDF page 9"
      }
    ],
    "access": "free",
    "commerceStatus": "not-for-sale"
  },
  {
    "id": "ebook-practical-cancer-screening",
    "slug": "practical-cancer-screening",
    "title": "Practical Cancer Screening",
    "publishedDate": "2026-09-19",
    "publicationStatus": "coming-soon",
    "state": "Coming Soon",
    "demo": true,
    "primaryAudience": "DOCTOR",
    "primaryDiseaseGroup": "cancer-neoplastic",
    "topics": [],
    "contentType": "eBook",
    "cover": "",
    "author": null,
    "description": "Placeholder catalog preview. Content coming soon.",
    "pages": [],
    "access": "free",
    "commerceStatus": "not-for-sale"
  },
  {
    "id": "ebook-essentials-of-breast-health",
    "slug": "essentials-of-breast-health",
    "title": "Essentials of Breast Health",
    "publishedDate": "2026-09-19",
    "publicationStatus": "coming-soon",
    "state": "Coming Soon",
    "demo": true,
    "primaryAudience": "DOCTOR",
    "primaryDiseaseGroup": "breast",
    "topics": [],
    "contentType": "eBook",
    "cover": "",
    "author": null,
    "description": "Placeholder catalog preview. Content coming soon.",
    "pages": [],
    "access": "free",
    "commerceStatus": "not-for-sale"
  },
  {
    "id": "ebook-principles-of-medical-imaging",
    "slug": "principles-of-medical-imaging",
    "title": "Principles of Medical Imaging",
    "publishedDate": "2026-09-19",
    "publicationStatus": "coming-soon",
    "state": "Coming Soon",
    "demo": true,
    "primaryAudience": "DOCTOR",
    "primaryDiseaseGroup": "cancer-neoplastic",
    "topics": [],
    "contentType": "eBook",
    "cover": "",
    "author": null,
    "description": "Placeholder catalog preview. Content coming soon.",
    "pages": [],
    "access": "free",
    "commerceStatus": "not-for-sale"
  }
],
  seminars: {
    "management-targeted-therapy-head-neck-cancer-2026": {
      "id": "management-targeted-therapy-head-neck-cancer-2026",
      "slug": "management-targeted-therapy-head-neck-cancer-2026",
      "detailUrl": "events/management-targeted-therapy-head-neck-cancer-2026.html",
      "contentType": "Seminar",
      "publishedDate": "2026-12-15",
      "primaryAudience": "DOCTOR",
      "primaryDiseaseGroup": "cancer-neoplastic",
      "secondaryDiseaseGroups": [],
      "diseaseCondition": "Head & Neck Cancer",
      "topics": [
        "Targeted Therapy",
        "Head & Neck Cancer"
      ],
      "title": "Management of Targeted Therapy in Head & Neck Cancer",
      "subtitle": "Head & Neck Academic Discussion",
      "summary": "Live Webinar, Zoom - Online. Free · SKP · Surgical Oncologists & General Surgeon.",
      "format": "Live webinar",
      "attendanceMode": "Online",
      "startDate": "2026-12-18T14:00:00+07:00",
      "endDate": "2026-12-18T16:00:00+07:00",
      "date": "Friday, 18 December 2026",
      "time": "14.00 to 16.00 WIB",
      "location": "Zoom - Online",
      "commercial": "Free",
      "isAccessibleForFree": true,
      "maximumAttendeeCapacity": 100,
      "quota": "Quota: 100 seats",
      "organizer": "BAMEDICALE x Kemenkes RSK Dharmais",
      "host": "Department of Head & Neck",
      "audience": [
        "Surgical Oncologists & General Surgeon"
      ],
      "sessions": [
        [
          "Comprehensive Management of Head and Neck Cancer with Cetuximab as Targeted Therapy",
          "Dr. dr. Bob Andinata, SpB., Subsp. Onk (K)"
        ],
        [
          "Presentation Case 1: Discussion of Head and Neck Cases",
          "Dr. dr. Denni Joko Purwanto, SpB., Subsp. Onk (K), MM"
        ],
        [
          "Presentation Case 2: Discussion of Head and Neck Cases",
          "dr. Mulawan Umar, SpB., Subsp. Onk (K)"
        ]
      ],
      "faculty": [
        [
          "Speaker",
          "Dr. dr. Bob Andinata, SpB., Subsp. Onk (K)"
        ],
        [
          "Presentation Case 1",
          "Dr. dr. Denni Joko Purwanto, SpB., Subsp. Onk (K), MM"
        ],
        [
          "Presentation Case 2",
          "dr. Mulawan Umar, SpB., Subsp. Onk (K)"
        ],
        [
          "Moderator",
          "Dr. dr. Daan Khambri, SpB., Subsp. Onk (K), M. Kes"
        ]
      ],
      "outcomes": [
        "SKP"
      ],
      "contact": "Contact: Melati 0821-236-6331 (WhatsApp) · support@bamedicale.com",
      "registrationUrl": "https://s.kemkes.go.id/Webinar-HeadAndNeck",
      "calendarIcs": "google",
      "approved": true,
      "popupFrom": "2026-12-15T11:50:00+07:00",
      "popupUntil": "2026-12-19T00:00:00+07:00",
      "promoArtwork": "assets/events/management-targeted-therapy-head-neck-cancer-2026-home-promo.webp",
      "promoArtworkWidth": 1500,
      "promoArtworkHeight": 2000,
      "artwork": "assets/events/management-targeted-therapy-head-neck-cancer-2026-official-poster.webp",
      "shareImage": {
        "width": 1500,
        "height": 2000
      },
      "artworkWidth": 1500,
      "artworkHeight": 2000,
      "artworkAspectRatio": "2400 / 3200",
      "promotion": {
        "hook": "Management of Targeted Therapy in Head & Neck Cancer",
        "teaser": [
          "Head & Neck Academic Discussion, Department of Head & Neck."
        ],
        "cta": "View the event details at BAMedicale.com",
        "hashtags": [
          "#HeadAndNeckCancer",
          "#TargetedTherapy",
          "#BAMedicaleCom"
        ]
      },
      "accreditationLabel": "Accreditation A Kemenkes RI",
      "accreditation": "HK.02.02/F/3868/2023",
      "quizOpenAt": "2026-12-18T13:30:00+07:00",
      "quizCloseAt": "2026-12-18T17:00:00+07:00",
      "secondsPerQuestion": 20,
      "quizTestPage": "quiz/management-targeted-therapy-head-neck-cancer-2026-t4k9xq7.html"
    },
    "management-thyroid-nodules-2026": {
    id: "management-thyroid-nodules-2026",
    slug: "management-thyroid-nodules-2026",
    primaryAudience: "DOCTOR",
    primaryDiseaseGroup: "endocrine-metabolic",
    secondaryDiseaseGroups: ["cancer-neoplastic"],
    diseaseCondition: "Thyroid nodules",
    topics: ["Diagnosis", "Imaging", "Pathology", "Treatment Planning"],
    contentType: "Seminar",
    publishedDate: "2026-08-22",
    format: "Live webinar",
    title: "Management of Thyroid Nodules — How to Make a Good Diagnosis?",
    previousTitles: ["Management of Thyroid Nodules — How to Make an Accurate Diagnosis?"],
    summary: "A past webinar for general practitioners and specialists across Indonesia on thyroid nodule diagnosis, TIRADS ultrasound classification, BETHESDA classification, and therapy selection.",
    startDate: "2026-09-19T09:00:00+07:00",
    endDate: "2026-09-19T11:00:00+07:00",
    date: "Saturday, 19 September 2026",
    time: "09.00–11.00 WIB",
    location: "Zoom Meeting",
    attendanceMode: "Online",
    accreditationLabel: "Accreditation A — Ministry of Health",
    accreditation: "HK.02.02/F/3868/2023",
    isAccessibleForFree: true,
    maximumAttendeeCapacity: 1000,
    registration: "s.kemkes.go.id/WebinarMTN",
    contact: "Melati: 0821-236-6331 · support@bamedicale.com",
    quota: "",
    organizer: "Department of Head and Neck",
    host: "Hosted by Dharmais National Cancer Center Hospital.",
    audience: ["For general practitioners and specialists across Indonesia."],
    faculty: [
      ["Keynote speech", "dr. Eniarti M.Sc., Sp.K.J., M.M.R., QHIA"],
      ["Speaker", "Dr. dr. Bob Andinata, Sp.B., Subsp. Onk(K)"],
      ["Speaker", "dr. Achmad Fachri, Sp.Rad(K)"],
      ["Speaker", "Dr. Vinesia Lestari Riddi, SpPA, MPH"],
      ["Moderator", "dr. Adlina Karisyah, SpB."]
    ],
    sessions: [
      ["Current Diagnostic Approach and Therapy Selection for Thyroid Nodules", "Dr. dr. Bob Andinata, Sp.B., Subsp. Onk(K)"],
      ["Ultrasound Imaging and TIRADS Classification in Thyroid Nodules", "dr. Achmad Fachri, Sp.Rad(K)"],
      ["Bethesda System for Reporting Thyroid Cytopathology", "Dr. Vinesia Lestari Riddi, SpPA, MPH"]
    ],
    outcomes: ["SKP credit — Ministry of Health", "Latest evidence-based topic", "Expert speakers", "Interactive Q&A session"],
    artwork: "assets/events/management-thyroid-nodules-2026-official-poster.jpeg",
    approved: true,
    popupFrom: "2026-08-22T00:00:00+07:00",
    popupUntil: "2026-09-19T00:00:00+07:00",
    promoArtwork: "assets/events/management-thyroid-nodules-2026-home-promo.jpeg",
    promoArtworkWidth: 1055,
    promoArtworkHeight: 1491,
    artworkWidth: 1055,
    artworkHeight: 1491,
    artworkAspectRatio: "1055 / 1491",
    detailUrl: "events/management-thyroid-nodules-2026.html",
    promotion: {
      hook: "What makes a thyroid nodule diagnosis accurate?",
      teaser: ["A focused doctor webinar on TIRADS ultrasound, BETHESDA classification, and therapy selection for thyroid nodules."],
      cta: "View the complete event program at BAMedicale.com",
      hashtags: ["#ThyroidNodules", "#MedicalEducation", "#BAMedicaleCom"]
    }
    }
  },
  profile: { name: "Dr. dr. Bob Andinata, Sp.B., Subsp. Onk(K)", role: "Surgical oncologist and BA Medicale physician educator", text: "BA Medicale provides clear, responsible medical education for informed public discussions and continued professional learning across medical disciplines.", image: "assets/medical/oncology-cellular-hero.png" }
};

// Published by the authenticated JUMI release workflow. Keep these markers stable.
window.BAMEDICALE_JUMI_PUBLICATIONS = {
  articles: {
    // JUMI_PUBLISHED_ARTICLES_START
    // JUMI_PUBLISHED_ARTICLES_END
  },
  ebooks: [
    // JUMI_PUBLISHED_EBOOKS_START
    {
      "id": "content_2e4b0308648641e4b4213ad29685a5a9",
      "slug": "the-silent-elevation-understanding-high-blood-pressure",
      "title": "The Silent Elevation: Understanding High Blood Pressure",
      "subtitle": "An End-to-End Clinical Educational Guide — BA Medicale Series",
      "publishedDate": "2026-09-22",
      "publicationMonth": "2026-09",
      "publicationDateLabel": "September 2026",
      "publicationStatus": "published",
      "state": "Clinical Reference E-Book",
      "demo": false,
      "indexable": true,
      "sortOrder": 100,
      "primaryAudience": "PUBLIC",
      "secondaryAudiences": [],
      "primaryDiseaseGroup": "cardiovascular",
      "diseaseCondition": "",
      "professionalCategory": "",
      "topics": [
        "Hypertension",
        "Blood Pressure"
      ],
      "tags": [
        "Hypertension",
        "Blood Pressure"
      ],
      "contentType": "eBook",
      "cover": "assets/ebooks/the-silent-elevation-understanding-high-blood-pressure/cover.png",
      "coverAsPage": true,
      "author": {
        "name": "BA Medicale Editorial Board",
        "type": "Organization"
      },
      "publisher": "BA Medicale (BAMEDICALE.COM)",
      "description": "This physician-led educational monograph translates complex vascular pathophysiology, clinical metrics, screening protocols, and dual-pillar treatment strategies into clear, digestible, and actionable health literacy.",
      "sourceAttribution": "BA Medicale Clinical Monograph Series",
      "sourcePublicationDate": "",
      "sourcePages": true,
      "pageAspect": 1.4142851383223918,
      "pageManifest": "assets/ebooks/the-silent-elevation-understanding-high-blood-pressure/pages.json",
      "pages": [
        {
          "image": "assets/ebooks/the-silent-elevation-understanding-high-blood-pressure/page-1.png",
          "title": "Source PDF page 1"
        },
        {
          "image": "assets/ebooks/the-silent-elevation-understanding-high-blood-pressure/page-2.png",
          "title": "Source PDF page 2"
        },
        {
          "image": "assets/ebooks/the-silent-elevation-understanding-high-blood-pressure/page-3.png",
          "title": "Source PDF page 3"
        },
        {
          "image": "assets/ebooks/the-silent-elevation-understanding-high-blood-pressure/page-4.png",
          "title": "Source PDF page 4"
        },
        {
          "image": "assets/ebooks/the-silent-elevation-understanding-high-blood-pressure/page-5.png",
          "title": "Source PDF page 5"
        },
        {
          "image": "assets/ebooks/the-silent-elevation-understanding-high-blood-pressure/page-6.png",
          "title": "Source PDF page 6"
        }
      ],
      "access": "free",
      "commerceStatus": "not-for-sale"
    },
    {
      "id": "content_f28370b4752128e2bbdf06433537f941",
      "slug": "feline-fungal-zoonoses-cat-transmitted-sporotrichosis",
      "title": "Feline Fungal Zoonoses & Cat-Transmitted Sporotrichosis",
      "subtitle": "An End-to-End Clinical Educational Guide on Sporothrix brasiliensis Transmission, Pathophysiology, Diagnosis, and One Health Management",
      "publishedDate": "2026-09-23",
      "publicationMonth": "2026-09",
      "publicationDateLabel": "September 2026",
      "publicationStatus": "published",
      "state": "Clinical Reference E-Book",
      "demo": false,
      "indexable": true,
      "sortOrder": 100,
      "primaryAudience": "DOCTOR",
      "secondaryAudiences": [
        "HEALTHCARE WORKER",
        "PUBLIC"
      ],
      "primaryDiseaseGroup": "infectious",
      "diseaseCondition": "Sporotrichosis",
      "professionalCategory": "diagnosis",
      "topics": [
        "Feline Sporotrichosis",
        "Fungal Zoonoses",
        "One Health"
      ],
      "tags": [
        "Feline Sporotrichosis",
        "Sporothrix brasiliensis",
        "Fungal Zoonoses",
        "One Health",
        "Infectious Diseases"
      ],
      "contentType": "eBook",
      "cover": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/cover.jpg",
      "coverAsPage": true,
      "author": {
        "name": "BA Medicale",
        "type": "Organization"
      },
      "publisher": "BA Medicale (BAMEDICALE.COM)",
      "description": "A clinical guide to cat-transmitted Sporothrix brasiliensis infection, covering pathogen biology, transmission, feline and human manifestations, diagnosis, treatment, and coordinated One Health prevention.",
      "sourceAttribution": "BA Medicale Clinical Educational Series — Monograph Vol. 12",
      "sourcePublicationDate": "",
      "sourcePages": true,
      "pageAspect": 1.4142851383223918,
      "pageManifest": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/pages.json",
      "pages": [
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-1.png",
          "title": "Source PDF page 1"
        },
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-2.png",
          "title": "Source PDF page 2"
        },
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-3.png",
          "title": "Source PDF page 3"
        },
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-4.png",
          "title": "Source PDF page 4"
        },
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-5.png",
          "title": "Source PDF page 5"
        },
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-6.png",
          "title": "Source PDF page 6"
        },
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-7.png",
          "title": "Source PDF page 7"
        },
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-8.png",
          "title": "Source PDF page 8"
        },
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-9.png",
          "title": "Source PDF page 9"
        },
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-10.png",
          "title": "Source PDF page 10"
        },
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-11.png",
          "title": "Source PDF page 11"
        },
        {
          "image": "assets/ebooks/feline-fungal-zoonoses-cat-transmitted-sporotrichosis/page-12.png",
          "title": "Source PDF page 12"
        }
      ],
      "access": "free",
      "commerceStatus": "not-for-sale"
    },
    // JUMI_PUBLISHED_EBOOKS_END
  ],
  seminars: {
    // JUMI_PUBLISHED_SEMINARS_START
    // JUMI_PUBLISHED_SEMINARS_END
  }
};
Object.assign(window.BAMEDICALE_DATA.articles, window.BAMEDICALE_JUMI_PUBLICATIONS.articles);
window.BAMEDICALE_DATA.ebooks.push(...window.BAMEDICALE_JUMI_PUBLICATIONS.ebooks);
Object.assign(window.BAMEDICALE_DATA.seminars, window.BAMEDICALE_JUMI_PUBLICATIONS.seminars);
// Only approved seminars are published.
window.BAMEDICALE_DATA.allSeminars = window.BAMEDICALE_DATA.seminars;
window.BAMEDICALE_DATA.seminars = Object.fromEntries(Object.entries(window.BAMEDICALE_DATA.allSeminars).filter(([, item]) => item.approved === true));

// Seminar presentations share the canonical registry, with source-locked full reads.
window.BAMEDICALE_DATA.presentations = {
  "current-diagnostic-approach-and-therapy-selection-for-thyroid-nodules": {
    id: "current-diagnostic-approach-and-therapy-selection-for-thyroid-nodules",
    slug: "current-diagnostic-approach-and-therapy-selection-for-thyroid-nodules",
    title: "Current Diagnostic Approach and Therapy Selection for Thyroid Nodules",
    author: { name: window.BAMEDICALE_DATA.profile.name, type: "Person" },
    eventId: "management-thyroid-nodules-2026",
    presentationDate: "2026-09-19",
    publishedDate: "2026-09-18",
    primaryAudience: "DOCTOR",
    primaryDiseaseGroup: "endocrine-metabolic",
    diseaseCondition: "Thyroid nodules",
    primaryTopic: "Diagnosis",
    professionalCategory: "diagnosis",
    topics: ["Diagnosis", "Treatment Planning"],
    contentType: "Seminar presentation",
    label: "Seminar presentation",
    publicationStatus: "published",
    indexable: true,
    canonicalUrl: "presentations/current-diagnostic-approach-and-therapy-selection-for-thyroid-nodules.html",
    cover: "assets/presentations/current-diagnostic-approach-and-therapy-selection-for-thyroid-nodules/infographic.png",
    video: "assets/presentations/current-diagnostic-approach-and-therapy-selection-for-thyroid-nodules/presentation-video.mp4",
    sourceManifest: "data/thyroid-presentation-source.json",
    sourceAttribution: "Original presentation supplied for the 19 September 2026 thyroid-nodule seminar",
    summary: "A 20-slide presentation covering thyroid-nodule diagnosis, molecular testing, ablative treatment, and surgical approaches.",
    quickRead: [
      { title: "Presentation objective", body: "Connect thyroid-nodule diagnostic assessment with the treatment approaches presented in the seminar.", pages: "1–3" },
      { title: "Diagnostic approach", body: "The presentation brings together physical examination, ultrasound/TIRADS, FNAB/Bethesda, and laboratory assessment. It discusses molecular analysis in Bethesda III and IV nodules.", pages: "5–8" },
      { title: "Management options", body: "For benign nodules, the slides describe conservative management, surgery, and ablative therapies. Separate slides address well-differentiated and poorly differentiated thyroid carcinoma.", pages: "9–14, 19" },
      { title: "Procedural focus", body: "The presentation illustrates ethanol ablation, radiofrequency ablation, endoscopic thyroidectomy (TOETVA), and transoral robotic thyroidectomy (TORT).", pages: "11–18" }
    ]
  },
  "ultrasound-imaging-and-tirads-classification-in-thyroid-nodules": {
  "id": "ultrasound-imaging-and-tirads-classification-in-thyroid-nodules",
  "slug": "ultrasound-imaging-and-tirads-classification-in-thyroid-nodules",
  "title": "Ultrasound Imaging and TIRADS Classification in Thyroid Nodules",
  "author": {
    "name": "dr. Achmad Fachri, Sp.Rad(K)",
    "type": "Person"
  },
  "eventId": "management-thyroid-nodules-2026",
  "presentationDate": "2026-09-19",
  "publishedDate": "2026-09-22",
  "primaryAudience": "DOCTOR",
  "primaryDiseaseGroup": "endocrine-metabolic",
  "diseaseCondition": "Thyroid nodules",
  "primaryTopic": "Diagnosis",
  "professionalCategory": "diagnosis",
  "topics": [
    "Diagnosis",
    "Thyroid nodules"
  ],
  "contentType": "Seminar presentation",
  "label": "Seminar presentation",
  "publicationStatus": "published",
  "indexable": true,
  "canonicalUrl": "presentations/ultrasound-imaging-and-tirads-classification-in-thyroid-nodules.html",
  "cover": "assets/presentations/ultrasound-imaging-and-tirads-classification-in-thyroid-nodules/infographic.jpg",
  "coverWidth": 1280,
  "coverHeight": 720,
  "infographic": true,
  "sourceFormat": "PPTX",
  "sourceManifest": "assets/presentations/ultrasound-imaging-and-tirads-classification-in-thyroid-nodules/pages.json",
  "sourceAttribution": "Original presentation supplied for the 19 September 2026 thyroid-nodule seminar",
  "summary": "A 25-slide presentation on ultrasound imaging, thyroid anatomy, ACR TI-RADS, risk stratification and source references.",
  "quickRead": [
    {
      "title": "Ultrasound imaging",
      "body": "Source slides introduce ultrasound principles, equipment, image optimization, benefits, limitations and thyroid anatomy.",
      "pages": "1–9"
    },
    {
      "title": "TI-RADS",
      "body": "Source slides cover ACR TI-RADS classification, biopsy thresholds, ultrasound examples and variability in evaluation.",
      "pages": "10–22"
    },
    {
      "title": "Further reading",
      "body": "Emerging technologies and the original reference list complete the presentation.",
      "pages": "23–25"
    }
  ]
},
  "bethesda-system-for-reporting-thyroid-cytopathology": {
  "id": "bethesda-system-for-reporting-thyroid-cytopathology",
  "slug": "bethesda-system-for-reporting-thyroid-cytopathology",
  "title": "Bethesda System for Reporting Thyroid Cytopathology",
  "author": {
    "name": "Dr. Vinesia Lestari Riddi, SpPA, MPH",
    "type": "Person"
  },
  "eventId": "management-thyroid-nodules-2026",
  "presentationDate": "2026-09-19",
  "publishedDate": "2026-09-22",
  "primaryAudience": "DOCTOR",
  "primaryDiseaseGroup": "endocrine-metabolic",
  "diseaseCondition": "Thyroid nodules",
  "primaryTopic": "Diagnosis",
  "professionalCategory": "diagnosis",
  "topics": [
    "Diagnosis",
    "Thyroid nodules"
  ],
  "contentType": "Seminar presentation",
  "label": "Seminar presentation",
  "publicationStatus": "published",
  "indexable": true,
  "canonicalUrl": "presentations/bethesda-system-for-reporting-thyroid-cytopathology.html",
  "cover": "assets/presentations/bethesda-system-for-reporting-thyroid-cytopathology/infographic.jpg",
  "coverWidth": 1280,
  "coverHeight": 720,
  "infographic": true,
  "sourceFormat": "PPTX",
  "sourceManifest": "assets/presentations/bethesda-system-for-reporting-thyroid-cytopathology/pages.json",
  "sourceAttribution": "Original presentation supplied for the 19 September 2026 thyroid-nodule seminar",
  "summary": "Standardized cytologic diagnosis for thyroid FNA",
  "quickRead": [
    {
      "title": "Reporting and adequacy",
      "body": "Source slides introduce the Bethesda reporting system, adequacy criteria and ultrasound-guided FNA.",
      "pages": "1–10"
    },
    {
      "title": "Cytologic categories",
      "body": "The complete slides show the reporting categories and their source cytology images.",
      "pages": "11–27"
    },
    {
      "title": "Source notes and reference",
      "body": "The closing slides retain the source notes and reference.",
      "pages": "28–29"
    }
  ]
},
  // JUMI_PUBLISHED_PRESENTATIONS_START
  // JUMI_PUBLISHED_PRESENTATIONS_END
};
