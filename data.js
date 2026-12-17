/* Karachi universities: departments, fees and admission criteria.
   Source: NAQSH Education & Career Hub list (IJT Karachi). Format for items: "Programme|Fee" (fee optional). */
const CATEGORIES = {
  business: "Business & Finance",
  engineering: "Engineering & Tech",
  medical: "Medical & Health Sciences",
  other: "Other Universities"
};
const UNVERIFIED = "Collected by the organisers; not independently verified";

const UNIVERSITIES = [
/* ---------------- Business & Finance ---------------- */
{ name: "Institute of Business Administration", short: "IBA", cat: "business", url: "https://iba.edu.pk/",
  source: "Official (Programme Announcement 2025–26)",
  groups: [
    ["School of Business Studies", ["BBA|Rs. 29,400 / credit hr", "BS Business Analytics|Rs. 29,400 / credit hr", "BS Accounting & Finance|Rs. 29,400 / credit hr"]],
    ["School of Mathematics & Computer Science", ["BS Computer Science|Rs. 29,400 / credit hr", "BS Mathematics|Rs. 29,400 / credit hr"]],
    ["School of Economics & Social Sciences", ["BS Economics|Rs. 29,400 / credit hr", "BS Economics & Mathematics|Rs. 29,400 / credit hr", "BS Economics & Data Science|Rs. 29,400 / credit hr", "BS Social Sciences & Liberal Arts|Rs. 29,400 / credit hr"]]
  ],
  fees: [["All BBA & BS programmes", ["Tuition|Rs. 29,400 / credit hr", "Student activity charges|Rs. 7,000", "Admission charges (one time)|Rs. 115,000"]]],
  req: ["IBA Aptitude Test, or the SAT/ACT route.", "Minimum 60% in HSSC (A-Level: at least 1 B and 2 Cs).", "Interview after the test."],
  status: "tbc", dates: ["Fall 2027 dates not announced yet.", "Last cycle: Round 1 opened 1 Jan 2026 (closed 21 Jan / 18 Feb); Round 2 ran 21 Apr – 10 Jun 2026.", "Last cycle's entry tests: 1 Feb, 1 Mar and 21 Jun 2026."] },

{ name: "Institute of Business Management", short: "IoBM", cat: "business", url: "https://iobm.edu.pk/",
  groups: [
    ["College of Business Management", ["BBA (Honours)|Rs. 186,400", "BS Economics & Finance|Rs. 186,400", "BS Accounting & Finance|Rs. 186,400", "BS Entrepreneurship|Rs. 186,400", "BS Supply Chain Management|Rs. 186,400", "BS Business Intelligence & Analytics|Rs. 186,400", "BS Digital & Neuro Marketing|Rs. 186,400"]],
    ["College of Computer Science & Information Systems", ["BS Computer Science|Rs. 245,200", "BS Software Engineering|Rs. 245,200", "BS Data Science", "BS Computer Engineering", "BS Actuarial Science & Risk Management", "BS Mathematics & Economics", "BS Statistics & Business Analytics"]],
    ["College of Engineering & Sciences", ["BS Technology Management"]],
    ["College of Economics & Social Development", ["BS Media Studies", "BS Economics", "BS Business Psychology", "BS Psychology", "B.Ed"]]
  ],
  fees: [["Per semester, full course load", ["Bachelor's programmes (BBA, BS A&F etc.)|Rs. 186,400", "BS Computer Science / Software Engineering (with labs)|Rs. 245,200"]], ["One time", ["Admission fee|Rs. 50,000"]]],
  req: ["IoBM Aptitude Test: 115 MCQs, 70 minutes, no negative marking.", "At least 55% in Matric and Intermediate.", "SAT exemption: 1100 total, with 550 in each section.", "Test fee Rs. 3,000, followed by an interview."],
  status: "closed", dates: ["Spring 2027 applications: 10 Oct – 7 Nov 2026.", "Entry test: 14 Nov 2026; interviews 30 Nov – 6 Dec; merit list 23 Dec."] },

{ name: "Karachi School of Business & Leadership", short: "KSBL", cat: "business", url: "https://www.ksbl.edu.pk/",
  groups: [
    ["Undergraduate", ["BS Management & Entrepreneurship|Rs. 23,595 / credit hr", "BS Accounting & Finance|Rs. 23,595 / credit hr", "BS Computer Science|Rs. 23,595 / credit hr", "BS Artificial Intelligence|Rs. 23,595 / credit hr"]],
    ["Graduate", ["MBA|Rs. 35,090 / credit hr", "MS Business Analytics|Rs. 35,090 / credit hr"]]
  ],
  fees: [["Undergraduate", ["Tuition (all inclusive)|Rs. 23,595 / credit hr", "Approx. per semester at 15 credit hrs (estimate)|Rs. 353,925", "Admission fee (one time)|Rs. 38,500", "Application fee (includes test)|Rs. 3,300"]], ["Graduate", ["Tuition|Rs. 35,090 / credit hr"]]],
  req: ["Undergraduate: KSBL admission test (KUAT) or a qualifying SAT score.", "Undergraduate: 12 years of education.", "MBA: 16 years of education, KMAT and interview."],
  status: "tbc", dates: ["Dates not announced yet.", "Spring classes normally begin in February."] },

/* ---------------- Engineering & Tech ---------------- */
{ name: "NED University of Engineering & Technology", short: "NED", cat: "engineering", url: "https://www.neduet.edu.pk/",
  source: "Official (Spring 2026 registration notice). Department list from Wikipedia; not every department necessarily offers a bachelor's degree.",
  groups: [
    ["Civil & Petroleum Engineering", ["Civil Engineering", "Urban & Infrastructure Engineering", "Petroleum Engineering", "Earthquake Engineering"]],
    ["Mechanical & Manufacturing Engineering", ["Mechanical Engineering", "Textile Engineering", "Industrial & Manufacturing Engineering", "Automotive & Marine Engineering"]],
    ["Electrical & Computer Engineering", ["Electrical Engineering", "Computer & Information Systems Engineering", "Electronic Engineering", "Telecommunications Engineering", "Bio-Medical Engineering"]],
    ["Information Sciences & Humanities", ["Software Engineering", "Computer Science & Information Technology", "Mathematics", "Physics", "Chemistry", "Humanities"]],
    ["Chemical & Process Engineering", ["Chemical Engineering", "Materials Engineering", "Metallurgical Engineering", "Polymer & Petrochemical Engineering", "Food Engineering", "Environmental Engineering"]],
    ["Architecture & Management Sciences", ["Architecture & Planning", "Economics & Management Sciences"]]
  ],
  fees: [["Tuition & exam fee per semester", ["BE, B.Arch and BS (except BS-CT)|Rs. 61,600", "BS Computer Science|Rs. 66,600", "TIEST (Thar)|Rs. 70,600"]]],
  feeNotes: ["An unofficial site lists higher Fall 2026 rates (Rs. 66,700 – 72,700); confirm which applies."],
  req: ["NED computer-based entry test: 100 MCQs.", "Minimum 50% to pass.", "Merit: 60% entry test + 40% HSC Part-I.", "The test is held twice; a separate fee applies to each attempt."] },

{ name: "Sir Syed University of Engineering & Technology", short: "SSUET", cat: "engineering", url: "https://www.ssuet.edu.pk/",
  source: "Unofficial (EduVision); check the SSUET fee page. Fees are per semester.",
  groups: [
    ["Engineering", ["Computer Engineering|Rs. 172,800", "Civil Engineering|Rs. 172,800", "Electrical Engineering|Rs. 172,800", "Electronic Engineering|Rs. 172,800", "Biomedical Engineering|Rs. 83,000", "Telecommunication Engineering|Rs. 96,000"]],
    ["Computing", ["Computer Science|Rs. 172,800", "Software Engineering|Rs. 172,800", "Information Technology|Rs. 172,800", "Cloud Computing|Rs. 172,800"]],
    ["Life Sciences", ["Biotechnology", "Bioinformatics"]],
    ["Other", ["Architecture|Rs. 223,500", "Business Administration (BBA)|Rs. 127,000", "Mathematics"]]
  ],
  fees: [["Per semester", ["Computer, Civil, Electrical, Electronics Engineering|Rs. 172,800", "CS, Software Eng., Data Science, Cyber Security, IT|Rs. 172,800", "Architecture|Rs. 223,500", "BBA|Rs. 127,000", "Telecommunication|Rs. 96,000", "Bio-medical|Rs. 83,000", "Electrical Technology|Rs. 81,000"]]],
  req: ["SSUET Aptitude Test; some other 2026 test scores were accepted for Fall 2026.", "Merit: 45% test + 50% HSC Part-I + 5% SSC.", "Architecture and Interior Design need a drawing test and interview.", "Test fee Rs. 3,900."] },

{ name: "Shaheed Zulfikar Ali Bhutto Institute of Science & Technology", short: "SZABIST", cat: "engineering", url: "https://admissions.szabist.edu.pk/",
  groups: [
    ["Management", ["BBA|Rs. 151,200", "BS Accounting & Finance", "BS Entrepreneurship", "BS Business Analytics"]],
    ["Computing & Engineering", ["BS Software Engineering|Rs. 156,000", "BS Artificial Intelligence|Rs. 139,000", "BS Computer Science", "BE Mechatronics"]],
    ["Social Sciences & Media", ["BS Psychology|Rs. 120,600", "BS Social Sciences|Rs. 120,600", "BS Media Sciences", "BS English"]],
    ["Life & Health Sciences", ["BS Biosciences|Rs. 82,620", "BS Biotechnology|Rs. 96,390", "BS Public Health|Rs. 88,060", "BS Food Science & Technology", "BS Computational Biology", "BS Nutrition & Dietetics"]],
    ["Law", ["LLB (University of London)"]]
  ],
  fees: [["Per semester", ["BBA|Rs. 151,200", "BS Artificial Intelligence|Rs. 139,000", "BS Software Engineering|Rs. 156,000", "BS Psychology|Rs. 120,600", "BS Sociology|Rs. 120,600", "BS Biotechnology|Rs. 96,390", "BS Public Health|Rs. 88,060", "BS Bio-science|Rs. 82,620"]], ["One time", ["Admission fee|Rs. 25,000", "Security deposit (refundable)|Rs. 15,000"]]],
  req: ["SZABIST computer-based entry test, or SAT exemption.", "Selection uses grades, test score and interview.", "Application fee about Rs. 2,000."] },

{ name: "Dawood University of Engineering & Technology", short: "DUET", cat: "engineering", url: "https://duet.edu.pk/",
  source: "Unofficial",
  groups: [
    ["Faculty of PMC", ["Petroleum & Gas Engineering|Rs. 3,700 / credit hr", "Metallurgy & Materials Engineering|Rs. 3,700 / credit hr", "Chemical Engineering|Rs. 3,700 / credit hr"]],
    ["Faculty of CEET", ["Computer Systems Engineering|Rs. 3,700 / credit hr", "Electronic Engineering|Rs. 3,700 / credit hr", "Telecommunication Engineering|Rs. 3,700 / credit hr"]],
    ["Faculty of CARP", ["Architecture & Planning|Rs. 3,700 / credit hr"]],
    ["Faculty of IMEE", ["Industrial Engineering & Management|Rs. 3,700 / credit hr", "Energy & Environment Engineering|Rs. 3,700 / credit hr"]],
    ["Faculty of ICS", ["Computer Science|Rs. 3,700 / credit hr", "Artificial Intelligence|Rs. 3,700 / credit hr", "Data Science|Rs. 3,700 / credit hr", "Cyber Security|Rs. 3,700 / credit hr", "Business Information Systems|Rs. 3,700 / credit hr"]],
    ["Faculty of BAS", ["Basic Sciences & Humanities|Rs. 3,700 / credit hr", "Mathematics|Rs. 3,700 / credit hr"]]
  ],
  fees: [["All BS / BE programmes", ["Tuition|Rs. 3,700 / credit hr", "Semester registration|Rs. 6,000", "Approx. per semester at 18 credit hrs (estimate)|Rs. 72,600", "Admission fee + refundable security (one time)|Rs. 5,000 + Rs. 5,000"]]],
  req: ["DUET computer-based pre-admission test, 100 marks.", "Minimum Intermediate: 60% for BE; 50% for BS and B.Arch.", "The test carries 60% weight in merit.", "Last cycle's (Fall 2026) test was on 12 July 2026."] },

{ name: "NUST Karachi Campus (PNEC)", short: "NUST PNEC", cat: "engineering", url: "https://pnec.nust.edu.pk/",
  source: "Unofficial report of NUST 2026–27 fees. Department list may be incomplete.",
  groups: [["Engineering disciplines", ["Mechanical Engineering|Rs. 216,750 / semester", "Electrical Engineering|Rs. 216,750 / semester", "Industrial & Manufacturing Engineering|Rs. 216,750 / semester"]]],
  fees: [["Engineering programmes", ["Tuition|Rs. 216,750 / semester", "Miscellaneous|Rs. 5,000 / semester", "Admission processing (one time)|Rs. 35,000", "Security deposit (refundable)|Rs. 10,000"]]],
  req: ["NUST Entry Test (NET): 200 MCQs, 3 hours, no negative marking.", "Four NET series per cycle; the best score counts.", "Merit: 75% NET + 15% HSSC + 10% SSC.", "Test fee Rs. 5,000 per series."] },

/* ---------------- Medical & Health Sciences ---------------- */
{ name: "Aga Khan University", short: "AKU", cat: "medical", url: "https://www.aku.edu/admissions/Pages/home.aspx",
  source: "Unofficial; confirm on aku.edu",
  groups: [["Undergraduate programmes", ["MBBS", "BSc Nursing (BScN)", "Post-RN BSc Nursing", "Post-RM BSc Midwifery", "Associate of Science in Dental Hygiene"]]],
  fees: [["MBBS", ["Annual tuition (estimate)|≈ Rs. 3,000,000", "Admission fee (one time)|Rs. 232,100", "Application fee|≈ Rs. 9,000"]], ["Nursing (BScN)", ["Annual tuition|≈ Rs. 750,000 – 850,000"]]],
  req: ["AKU Admission Test, then interview.", "MBBS also needs MDCAT.", "BScN test: English, maths reasoning and science.", "AKU offers need-based financial aid."] },

{ name: "Dow University of Health Sciences", short: "DUHS", cat: "medical", url: "https://www.duhs.edu.pk/",
  source: "Unofficial reports of DUHS fees",
  groups: [
    ["Medical & Dental Colleges", ["MBBS – Dow Medical College", "MBBS – Dow International Medical College", "BDS – Dow Dental College", "BDS – Dow International Dental College", "BDS – Ishrat-ul-Ebad Institute of Oral Health Sciences"]],
    ["Pharmacy & Biotechnology", ["Doctor of Pharmacy", "BS Biotechnology"]],
    ["Allied Health Sciences", ["Doctor of Physical Therapy", "Doctor of Optometry", "BS Medical Technology", "BS Radiologic Technology", "BS Psychology", "BS Public Health", "BS Nutrition & Food Sciences", "Dental Hygiene & Dental Technology"]],
    ["Nursing & Midwifery", ["BS Nursing", "Post-RN BS Nursing", "Post-RN BS Midwifery"]],
    ["Business & Health Management", ["BBA", "BS Accounting & Finance", "BS Healthcare Management & Leadership"]]
  ],
  fees: [["MBBS / BDS 2025–26, tuition per year", ["Open merit (admission Rs. 20,000)|Rs. 48,000", "Self-finance (admission Rs. 25,000)|Rs. 650,000"]], ["2026–27, tuition per year", ["Pharm-D: merit / self-finance|Rs. 200,000 / 350,000", "DPT: merit / self-finance|Rs. 200,000 / 330,000", "One-time admission, Pharm-D (merit / SF)|Rs. 50,000 / 60,000", "One-time admission, DPT (merit / SF)|Rs. 55,000 / 66,000"]]],
  req: ["MBBS / BDS: MDCAT.", "Pharm-D, DPT and Optometry: DUHS entry test.", "Processing fee Rs. 3,000 per programme."],
  status: "closed", dates: ["2026–27 forms closed on 4 December 2026."] },

{ name: "Jinnah Sindh Medical University", short: "JSMU", cat: "medical", url: "https://www.jsmu.edu.pk/",
  groups: [["Institutes", ["Sindh Medical College", "Sindh Institute of Oral Health Sciences", "APPNA Institute of Public Health", "Institute of Health & Business Management", "Institute of Pharmaceutical Sciences"]]],
  fees: [["MBBS, per year", ["Open merit (admission Rs. 20,000)|Rs. 48,000", "Self-finance (admission Rs. 25,000)|Rs. 650,000"]], ["BDS, per year", ["Open merit (admission Rs. 22,000)|Rs. 150,000", "Self-finance (admission Rs. 50,000)|Rs. 490,000"]]],
  req: ["MDCAT required.", "Merit: 50% MDCAT + 40% Intermediate + 10% Matric."] },

{ name: "Ziauddin University", short: "ZU", cat: "medical", url: "https://zu.edu.pk/",
  groups: [
    ["Health Sciences", ["Medical College (MBBS)", "College of Dentistry (BDS)", "Public Health", "Molecular Medicine"]],
    ["Allied Health Sciences", ["Physical Therapy", "Occupational Therapy", "Clinical Psychology", "Speech Language & Hearing Sciences", "Podiatric Medicine", "Medical Technology", "Human Nutrition & Dietetics"]],
    ["Pharmacy", ["Pharmacy", "Pharmaceutical Sciences"]],
    ["Engineering, Science, Technology & Management", ["Engineering & Technology", "Computing & Software Engineering", "Management & Applied Sciences"]],
    ["Liberal Arts & Human Sciences", ["Media Sciences", "Languages, Literature & Culture", "Education"]],
    ["Other faculties", ["Nursing & Midwifery", "Law, Politics & Governance", "Veterinary & Animal Sciences", "Eastern Medicine & Natural Sciences"]]
  ],
  fees: [["Approximate", ["MBBS|≈ Rs. 1.8 – 2 million / year or more", "Pharm-D|≈ Rs. 130,000 – 220,000 / semester", "DPT|≈ Rs. 130,000 – 220,000 / semester"]]],
  req: ["MBBS / BDS: MDCAT.", "Other programmes: university entry test.", "Pre-Medical with at least 60% for medical programmes."] },

{ name: "Karachi Metropolitan University (KMDC)", short: "KMDC", cat: "medical", url: "https://thekmu.edu.pk/karachi-medical-dental-college/",
  source: "Unofficial news report about 3 years old; the current fee may be higher",
  groups: [["Undergraduate programmes", ["MBBS", "BDS"]]],
  fees: [["MBBS / BDS, per year", ["Open merit tuition|Rs. 117,600", "Self-finance seat|Rs. 1,421,000"]]],
  req: ["MDCAT required.", "Check the university for domicile and seat rules."] },

{ name: "Baqai Medical University", short: "Baqai", cat: "medical", url: "https://baqai.edu.pk/",
  source: "Unofficial and sources disagree; confirm with the university",
  groups: [
    ["Colleges", ["Baqai Medical College", "Baqai Dental College", "College of Veterinary Sciences"]],
    ["Institutes", ["Pharmaceutical Sciences", "Physical Therapy", "Medical Technology", "Health Management Sciences", "Information Technology", "Hematology", "Diabetology & Endocrinology", "Chest Diseases", "Cardiovascular Diseases", "Reproduction & Developmental Sciences"]]
  ],
  fees: [["Approximate, per year", ["MBBS|≈ Rs. 1.9 – 2.5 million", "Pharm-D|≈ Rs. 176,000", "DPT|≈ Rs. 150,000"]]],
  req: ["MBBS: MDCAT required.", "Other programmes: university admission test."] },

{ name: "Sir Syed College of Medical Sciences (for girls)", short: "SSCMS", cat: "medical", url: "https://sscms.edu.pk/",
  source: "Official (MBBS Batch 2025–26 fee schedule)",
  groups: [
    ["Programmes", ["MBBS", "BDS"]],
    ["Medical departments", ["Anatomy", "Biochemistry", "Physiology", "Pharmacology", "General Pathology & Microbiology", "Forensic Medicine", "Community Health Sciences", "Medicine", "Surgery", "Paediatrics", "Obstetrics & Gynaecology", "ENT", "Ophthalmology", "Radiology", "Anaesthesia", "Dermatology", "Orthopaedics", "Psychiatry / Neurology"]]
  ],
  fees: [["MBBS tuition, local students", ["Year 1 (+ Rs. 50,000 admission)|Rs. 1,750,000", "Year 2|Rs. 1,830,000", "Year 3|Rs. 1,921,000", "Year 4|Rs. 2,017,000", "Year 5|Rs. 2,100,000", "Five-year total with admission|Rs. 9,668,000"]]],
  feeNotes: ["Extra: university charge 5.5%, taxes and exam fees."],
  req: ["Female students only.", "MDCAT required.", "Application processing fee Rs. 2,000."] },

/* ---------------- Other Universities ---------------- */
{ name: "Habib University", short: "Habib", cat: "other", url: "https://habib.edu.pk/", source: UNVERIFIED,
  groups: [
    ["School of Arts, Humanities & Social Sciences (AHSS)", ["Social Development & Policy", "Comparative Humanities", "Communication & Design"]],
    ["Dhanani School of Science & Engineering (DSSE)", ["Computer Science", "Electrical Engineering", "Computer Engineering", "Integrated Science & Mathematics"]]
  ],
  fees: [["Per semester, 2026–27", ["Tuition (all programmes)|Rs. 780,000", "Laboratory fee (DSSE)|Rs. 215,000", "Studio & laboratory fee (AHSS)|Rs. 160,000", "Semester registration (from 2nd semester)|Rs. 32,000"]], ["Estimated first semester (excl. registration)", ["AHSS|Rs. 940,000", "DSSE|Rs. 995,000"]]],
  feeNotes: ["Fees are subject to taxes and may increase every year.", "Scholarships and financial aid are available; about 85% of students receive some financial assistance."],
  req: ["Apply online, take the entrance test, then interview if shortlisted. Decisions are rolling.", "The entrance test is mandatory for undergraduate applicants without an exemption.", "Computer-adaptive test, up to 3.5 hours, no negative marking.", "Covers English Reading, English Writing, a 350–500 word persuasive essay and Mathematics."],
  status: "open", dates: ["January 2027 round: apply & scholarship deadline 21 Jan; entrance test 25–27 Jan; interviews from 2 Feb.", "February 2027 round: apply & scholarship deadline 16 Feb; entrance test 18, 19, 22, 23, 24 Feb; interviews from 25 Feb."] },

{ name: "Muhammad Ali Jinnah University", short: "MAJU", cat: "other", url: "https://jinnah.edu/", source: UNVERIFIED,
  groups: [
    ["Faculty of Computing", ["BS Computer Science", "BS Artificial Intelligence", "BS Software Engineering", "BS Cyber Security", "BE Computer Systems Engineering", "BE Software Engineering", "BS Business Computing", "BS Business Analytics", "MS Computer Science", "MS Data Science", "MS Software Engineering", "PhD Computer Science"]],
    ["Faculty of Life Sciences", ["BS Psychology", "BS Biotechnology", "MS Biotechnology", "MS Bioinformatics", "PhD Biosciences"]],
    ["Faculty of Business Administration", ["BBA", "BS FinTech", "BS Accounting & Finance", "MBA", "MBA (after 14 years of education)", "MS Management Science", "MS Project Management", "PhD Management Science"]],
    ["Other programmes", ["ADP Digital Media Communication"]],
    ["Bridge programmes (2 years)", ["BS Accounting & Finance", "BS Biotechnology", "BS Psychology", "BS FinTech"]]
  ],
  fees: [["One-time charges", ["Application processing fee|Rs. 3,000", "Admission fee|Rs. 20,000"]], ["Tuition per credit hour", ["Undergraduate|Rs. 10,000", "Graduate|Rs. 10,000", "PhD|Rs. 13,000"]]],
  feeNotes: ["Semester fees depend on the number of credit hours taken."],
  req: ["BS/BBA: minimum 45% for BS Business Computing, FinTech, Psychology and Biotechnology.", "BS/BBA: minimum 50% for BBA, Accounting & Finance and the computing programmes.", "Mathematics is required for Computer Science, Software Engineering, AI and Cyber Security.", "MS/MBA: 16 years of education and minimum 2.00 CGPA or 50% marks, depending on the programme.", "PhD: 18 years of education and minimum 3.00 CGPA out of 4.00.", "MAJU's own test: 60 MCQs, subjects depend on the programme. MS/MBA and PhD tests cover English, Analytical & Quantitative, and Specialization.", "A qualifying 50% NTS/SAT/GAT score may exempt you from the university test.", "Successful applicants must also pass an interview."],
  status: "closed", dates: ["Admissions usually open in November and run until December; tests in December; classes start in February."] },

{ name: "Jinnah University for Women", short: "JUW", cat: "other", url: "https://www.juw.edu.pk/", source: UNVERIFIED,
  groups: [["BS programmes (fee per semester)", ["Islamic Learning|Rs. 26,000", "Education|Rs. 35,000", "Economics|Rs. 28,000", "Economics & Finance|Rs. 40,000", "Psychology|Rs. 60,000", "English|Rs. 60,000", "Media Studies|Rs. 48,000", "Visual Arts|Rs. 81,000", "Biotechnology|Rs. 67,000", "Microbiology|Rs. 70,000", "Chemistry|Rs. 45,000", "Bio-Chemistry|Rs. 52,000", "Molecular Biology|Rs. 55,000", "Food Science & Technology|Rs. 84,000", "Human Nutrition & Dietetics|Rs. 84,000", "Botany, Biology, Mathematics & Zoology|Rs. 35,000", "Computer Science / Software Engineering / Data Science|Rs. 105,000", "Commerce|Rs. 43,000", "Accounting & Finance|Rs. 55,000", "Islamic Banking & Finance / Digital Marketing|Rs. 50,000", "Business Administration (BBA)|Rs. 82,000", "FinTech / Business Analytics / Project Management|Rs. 76,000", "Pharmacy (Pharm-D)|Rs. 150,000", "Doctor of Physical Therapy (DPT)|Rs. 115,000"]]],
  fees: [["One-time and other charges", ["Enrolment fee (one time)|Rs. 1,000", "Admission fee (one time)|Rs. 3,000 – 5,000", "Development fee (one time)|Rs. 2,000", "Security deposit (refundable)|Rs. 1,000", "Examination fee (refundable)|Rs. 1,000", "Admission processing fee|Rs. 2,500", "Clerkship fee|Rs. 18,000"]]],
  feeNotes: ["Tuition may increase by at least 10% every year.", "Refunds follow HEC rules; no fee is refunded if paid in instalments."],
  req: ["Create an account and register on the JUW website.", "Fill in the online admission form.", "Read the admission instructions sent by email.", "Visit the admission office with the required documents and pay the Rs. 2,500 processing fee.", "After document verification, the university issues an admit card for the admission test."] },

{ name: "Federal Urdu University of Arts, Sciences & Technology", short: "FUUAST", cat: "other", url: "https://fuuast.edu.pk/", source: UNVERIFIED + " (morning programmes)",
  groups: [
    ["Faculty of Arts", ["Arabic", "English", "General History", "International Relations", "Islamic History", "Mass Communication", "Political Science", "Pakistan Studies", "Psychology", "Social Work", "Sindhi", "Urdu"]],
    ["Faculty of Education", ["Education", "Special Education", "Teachers' Education"]],
    ["Faculty of Business Administration, Commerce & Economics", ["Business Administration", "Commerce", "Economics"]],
    ["Faculty of Law", ["Department of Law"]],
    ["Faculty of Pharmacy", ["Pharmacology", "Pharmacognosy", "Pharmaceutical Chemistry", "Pharmaceutics"]],
    ["Faculty of Science & Technology", ["Computer Science", "Environmental Science", "Geology", "Geography", "Mathematics", "Microbiology", "Statistics", "Zoology", "Physics", "Biochemistry", "Botany", "Chemistry", "Biotechnology"]],
    ["Faculty of Islamic Studies", ["Islamic Studies", "World Religions", "Quran wa Sunnah"]]
  ],
  fees: [["Total admission fee (semester 1 fee + Rs. 17,000 other charges)", ["Arts, Social Sciences & Islamic Studies|Rs. 42,000", "Economics, Economics & Finance, Data Science|Rs. 45,000", "Commerce|Rs. 50,350", "Education (B.Ed.) & Core Sciences|Rs. 58,700", "Business Administration (BBA/BSBA)|Rs. 75,400", "Computer Science (BSCS)|Rs. 77,500", "Biotechnology|Rs. 79,000", "Artificial Intelligence & Cyber Security|Rs. 83,000"]]],
  req: ["Arts, Islamic Studies and Education: Intermediate (HSSC), A-Level or equivalent with at least 45%.", "Other faculties: Intermediate (HSSC), A-Level or equivalent with at least 50%."],
  status: "closed", dates: ["Admissions closed in November."] },

{ name: "Indus University", short: "Indus", cat: "other", url: "https://indus.edu.pk/", source: UNVERIFIED + " (2027 rates, per credit hour)",
  groups: [
    ["Engineering & Technology", ["B.E. Tech Civil|Rs. 4,500 / credit hr", "B.E. Tech Mechanical|Rs. 4,500 / credit hr", "B.E. Tech Electrical|Rs. 4,500 / credit hr", "B.E. Tech Electronics|Rs. 4,500 / credit hr"]],
    ["Computing", ["BS Computer Science|Rs. 8,500 / credit hr", "BS Software Engineering|Rs. 8,500 / credit hr"]],
    ["Health Sciences", ["Doctor of Physical Therapy (DPT)|Rs. 7,500 / credit hr", "BS Psychology|Rs. 7,500 / credit hr", "BS Medical Technology|Rs. 7,500 / credit hr"]],
    ["Business & Management", ["BBA (4 years)|Rs. 7,779 / credit hr", "AD Business Analytics (2 years)|Rs. 7,408 / credit hr", "AD Data Analyst (2 years)|Rs. 7,408 / credit hr", "AD Digital Marketing (2 years)|Rs. 7,408 / credit hr", "AD Islamic Banking & Finance (2 years)|Rs. 7,408 / credit hr", "AD Supply Chain Management (2 years)|Rs. 7,408 / credit hr"]],
    ["Fashion & Design", ["Bachelor of Fashion Design|Rs. 7,000 / credit hr", "Bachelor of Textile Design|Rs. 7,000 / credit hr", "Bachelor of Interior Design|Rs. 7,000 / credit hr", "AD Fashion (2 years)|Rs. 7,000 / credit hr", "AD Textile Design (2 years)|Rs. 7,000 / credit hr", "AD Interior Design (2 years)|Rs. 7,000 / credit hr"]],
    ["Media & Communication", ["BS Media & Communication Studies|Rs. 7,408 / credit hr", "AD Media & Communication Studies (2 years)|Rs. 7,408 / credit hr"]]
  ],
  fees: [["Other payables", ["Registration fee|Rs. 9,500 / semester", "Verification of eligibility documents|Rs. 5,000", "Verification of documents|Rs. 3,500", "Provisional certificate fee|Rs. 2,500", "Detailed marks sheet certificate|Rs. 3,000", "Degree fee|Rs. 25,000"]]],
  req: ["Engineering & Technology: Intermediate (Pre-Engineering), A-Level or DAE with Mathematics, at least 50%. Entry test and interview.", "BS Computer Science: Inter Pre-Engineering, Pre-Medical with Additional Maths, A-Level or DAE with Maths, at least 50%.", "BS Software Engineering: same as BS CS, at least 50%. Entry test and interview.", "DPT: at least 60% in Intermediate (Pre-Medical) or equivalent.", "BS Psychology: at least 45%. BS Medical Technology: at least 50% (Pre-Medical).", "BBA: at least 50% in Intermediate / A-Level or equivalent.", "Fashion, Textile, Interior Design and Media: Intermediate / A-Level or equivalent; programme-specific requirements may apply.", "Associate degrees: Intermediate (HSSC) or equivalent."],
  status: "open", dates: ["Admissions are open for Spring 2027."] },

{ name: "Sindh Madressatul Islam University", short: "SMIU", cat: "other", url: "https://www.smiu.edu.pk/", source: UNVERIFIED + ". Shown as fee per credit hour · first-semester total.",
  groups: [
    ["Computer Science", ["BS Computer Science (Morning)|Rs. 3,000 · Rs. 78,750", "BS Computer Science (Evening)|Rs. 3,000 · Rs. 74,500"]],
    ["Software Engineering", ["BS Software Engineering (Morning)|Rs. 3,000 · Rs. 85,500", "BS Software Engineering (Evening)|Rs. 3,000 · Rs. 81,000", "BS Data Science|Rs. 2,300 · Rs. 67,550"]],
    ["AI & Mathematical Sciences", ["BS Artificial Intelligence|Rs. 2,300 · Rs. 67,050", "BS Mathematics|Rs. 1,500 · Rs. 56,500"]],
    ["Business Administration", ["BBA (Morning)|Rs. 2,500 · Rs. 73,500", "BBA (Evening)|Rs. 2,500 · Rs. 69,000", "BBA (2 years, Morning)|Rs. 2,500 · Rs. 76,000", "BBA (2 years, Evening)|Rs. 2,500 · Rs. 76,000", "BS Entrepreneurship|Rs. 1,500 · Rs. 58,000", "BS Public Administration|Rs. 1,500 · Rs. 51,250", "BS Economics|Rs. 1,500 · Rs. 56,500"]],
    ["Accounting, Banking & Finance", ["BS Accounting & Finance|Rs. 2,200 · Rs. 70,600", "BS Banking & Finance|Rs. 1,500 · Rs. 56,500", "BS Commerce|Rs. 1,500 · Rs. 58,000"]],
    ["Media, English & Social Studies", ["BS Media Studies|Rs. 2,000 · Rs. 65,500", "BS English|Rs. 1,500 · Rs. 56,500", "BS Sociology|Rs. 1,500 · Rs. 56,500", "BS Development Studies|Rs. 1,500 · Rs. 56,500"]],
    ["Education", ["BS Education|Rs. 1,500 · Rs. 56,500", "B.Ed. (4 years)|Rs. 1,500 · Rs. 56,500", "B.Ed. (2 years)|Rs. 1,500 · Rs. 63,250", "B.Ed. (1.5 years)|Rs. 1,500 · Rs. 58,000"]],
    ["Environmental Sciences", ["BS Environmental Sciences|Rs. 1,500 · Rs. 58,500", "BS Food Science & Technology|Rs. 2,200 · Rs. 71,100", "BS Climate Change|Rs. 1,500 · Rs. 58,500"]],
    ["Graduate & Postgraduate", ["MBA (2.5 years)|Rs. 4,000 · Rs. 111,500", "MBA (1.5 years)|Rs. 4,000 · Rs. 85,500", "MS Management Sciences|Rs. 4,000 · Rs. 85,500", "MS Public Administration|Rs. 4,000 · Rs. 85,500", "MS Computer Science|Rs. 4,000 · Rs. 72,500", "MS Mathematics|Rs. 4,000 · Rs. 85,500", "MS Environmental Sciences|Rs. 4,000 · Rs. 85,500", "MS Media Studies|Rs. 4,000 · Rs. 85,500", "M.Phil. Education|Rs. 4,000 · Rs. 85,500", "MS Linguistics|Rs. 4,000 · Rs. 85,500", "MS Development Studies|Rs. 4,000 · Rs. 85,500", "PhD Computer Science|Rs. 5,000 · Rs. 99,000", "PhD Artificial Intelligence|Rs. 5,000 · Rs. 99,000", "PhD Mathematics|Rs. 5,000 · Rs. 99,000", "PhD Environmental Sciences|Rs. 5,000 · Rs. 99,000", "PhD Management Sciences|Rs. 5,000 · Rs. 99,000", "PhD Education|Rs. 5,000 · Rs. 99,000", "PhD Media Studies"]]
  ],
  fees: [["Additional fees", ["Admission fee (once only)|Rs. 8,000 – 10,000", "Security deposit (once only)|Rs. 10,000", "Registration, lab/library, student activity, exam fees|Programme-dependent"]]],
  req: ["Undergraduate: Intermediate pass with minimum 45% to 60% marks, depending on the programme.", "Graduate (MS / MBA / M.Phil): 16 years of education with minimum 60% or 2.5 CGPA, plus 50% in NTS GAT."],
  status: "closed", dates: ["Admissions ran 1 – 27 November 2026; entry test 2 – 4 December 2026.", "Classes start 1 February 2027."] },

{ name: "DHA Suffa University", short: "DSU", cat: "other", url: "https://www.dsu.edu.pk/", source: UNVERIFIED + ". Shown as fee per credit hour · first-semester total.",
  groups: [
    ["Engineering", ["Mechanical Engineering|Rs. 6,000 · Rs. 184,750", "Electrical Engineering|Rs. 6,000 · Rs. 158,000", "Computer Engineering|Rs. 6,270 · Rs. 154,510", "Computer Engineering Technology|Rs. 3,375 · Rs. 123,875"]],
    ["Computing", ["Computer Science|Rs. 6,270 · Rs. 144,510", "Software Engineering|Rs. 6,270 · Rs. 163,320", "Data Science|Rs. 6,270 · Rs. 163,320", "Artificial Intelligence|Rs. 6,270 · Rs. 163,320", "Cyber Security|Rs. 6,270 · Rs. 163,320"]],
    ["Humanities & Social Sciences", ["International Relations|Rs. 5,310 · Rs. 122,650", "English|Rs. 5,310 · Rs. 122,650", "Psychology|Rs. 5,310 · Rs. 122,650"]],
    ["Management Sciences", ["BBA|Rs. 6,000 · Rs. 133,000", "Business Analytics & Programming|Rs. 6,000 · Rs. 133,000", "Accounting & Finance|Rs. 6,000 · Rs. 133,000", "Financial Technology|Rs. 6,000 · Rs. 133,000"]],
    ["Graduate & Postgraduate", ["MBA (2 years)|Rs. 10,000 / credit hr", "MS / ME / MBA|Rs. 10,000 / credit hr", "MPhil|Rs. 10,000 / credit hr", "PhD|Rs. 12,000 / credit hr"]]
  ],
  fees: [["Additional charges", ["Admission fee (UG / graduate)|Rs. 15,000 / 20,000", "Caution money|Rs. 10,000", "IT charges|Rs. 6,000", "Miscellaneous charges|Rs. 7,000", "Examination fee|Rs. 1,000 / course", "Lab charges|Programme-dependent"]]],
  req: ["Management Sciences and Humanities & Social Sciences merit: DSU test / interview 50%, Intermediate / A-Level 25%, Matric / O-Level 15%, departmental interview 10%.", "Engineering and computing entry criteria: confirm with the university."],
  status: "open", dates: ["Spring 2027 application deadline: 22 December 2026."] },

{ name: "Benazir Bhutto Shaheed University Lyari", short: "BBSUL", cat: "other", url: "https://www.bbsul.edu.pk/", source: UNVERIFIED + ". Shown as 1st semester · 2nd semester (morning unless stated).",
  groups: [
    ["Computing", ["BS Computer Science (Morning)|Rs. 42,800 · Rs. 31,000", "BS Computer Science (Evening)|Rs. 44,800 · Rs. 33,000", "BS Artificial Intelligence|Rs. 42,800 · Rs. 41,000", "BS Information Technology (Morning)|Rs. 42,800 · Rs. 31,000", "BS Information Technology (Evening)|Rs. 44,800 · Rs. 33,000"]],
    ["Pharmacy & Health", ["Doctor of Pharmacy (Pharm-D)|Rs. 80,800 · Rs. 69,000", "Doctor of Physical Therapy (DPT)|Rs. 80,800 · Rs. 69,000", "BS Health & Physical Education|Rs. 35,800 · Rs. 24,000"]],
    ["Business & Commerce", ["BBA|Rs. 48,800 · Rs. 37,000", "BBA (5th semester entry)|Rs. 53,800 · Rs. 42,000", "BS Commerce|Rs. 36,800 · Rs. 25,000", "BS Commerce (5th semester entry)|Rs. 53,800 · Rs. 42,000", "BS Accounting & Finance|Rs. 36,800 · Rs. 25,000", "BS Accounting & Finance (5th semester entry)|Rs. 53,800 · Rs. 42,000", "BS Entrepreneurship|Rs. 48,800 · Rs. 37,000", "BS Public Administration|Rs. 48,800 · Rs. 37,000"]],
    ["Education", ["BS Education|Rs. 34,800 · Rs. 23,000", "B.Ed. (Honours)|Rs. 34,800 · Rs. 23,000", "BS Education (5th semester entry)|Rs. 52,800 · Rs. 41,000", "B.Ed. (2.5 years)|Rs. 52,800 · Rs. 41,000", "B.Ed. (1.5 years)|Rs. 105,800 · Rs. 94,000"]],
    ["Humanities & Social Sciences", ["BS English|Rs. 36,800 · Rs. 25,000", "BS English (5th semester entry)|Rs. 58,800 · Rs. 47,000", "BS International Relations|Rs. 35,800 · Rs. 24,000", "BS Islamic Studies|Rs. 31,800 · Rs. 20,000", "BS Media & Communication Studies|Rs. 37,800 · Rs. 23,000"]],
    ["Graduate & Postgraduate", ["M.Phil. Education|Rs. 105,800 · Rs. 94,000", "MS / MPhil Management Sciences|Rs. 105,800 · Rs. 94,000"]]
  ],
  fees: [],
  feeNotes: ["Other charges were not available; confirm with the university."],
  req: ["BS Computer Science, IT, AI: Intermediate in a relevant group, generally 50%.", "BBA, BS Accounting & Finance: Intermediate, minimum 50%.", "BS Commerce, Education, B.Ed. (Hons), English, Entrepreneurship, IR, Islamic Studies, Media, Public Administration, Health & PE: Intermediate, minimum 45%.", "Pharm-D: F.Sc. Pre-Medical, minimum 60%, and at least 50% in the entry test.", "Undergraduate applicants may be required to take the university's pre-entry test.", "MS/MPhil Education: NTS GAT-General with at least 50%.", "Admission depends on eligibility, test results, merit and seats; some programmes need an interview."] },

{ name: "Salim Habib University", short: "SHU", cat: "other", url: "https://shu.edu.pk/", source: UNVERIFIED + ". The fee period is not stated.",
  groups: [
    ["Biomedical Engineering", ["BE Biomedical Engineering|Rs. 133,100 + Rs. 10,000 lab", "BS Biomedical Engineering Technology|Rs. 75,000", "BS Robotics & Intelligent Systems|Rs. 80,000", "BS Computer Networks & Security|Rs. 80,000", "ADP Biocomputing & AI|Rs. 70,000", "ADP Robotics & Intelligent Systems|Rs. 70,000"]],
    ["Computer Science", ["BS Computer Science|Rs. 146,400", "BS Software Engineering|Rs. 133,100", "BS Artificial Intelligence|Rs. 133,100", "BS Cyber Security|Rs. 121,000", "BS Data Science|Rs. 121,000", "BS Software Engineering Technology|Rs. 121,000", "BS AI Technology|Rs. 75,000", "BS Data Science Technology|Rs. 75,000", "BS Cyber Security Technology|Rs. 90,000", "ADP Computer Science|Rs. 70,000", "ADP Software Engineering|Rs. 70,000", "ADP Data Science & Analytics|Rs. 70,000", "ADP Cyber Security & Digital Forensics|Rs. 70,000"]],
    ["Faculty of Pharmacy", ["Doctor of Pharmacy (Pharm-D)|Rs. 183,700 + Rs. 10,000 lab", "BS Dermatology & Aesthetic Sciences|Rs. 140,000 + Rs. 10,000 lab"]],
    ["Biosciences", ["BS Biotechnology|Rs. 72,000 + Rs. 10,000 lab", "BS Food Science & Technology|Rs. 70,000", "BS Human Nutrition & Dietetics|Rs. 77,000", "BS Biosciences", "ADP Biotechnology|Rs. 70,000", "ADP Food Science & Technology|Rs. 70,000", "ADP Agritech|Rs. 70,000"]],
    ["Business Administration", ["BBA|Rs. 146,400", "BS Accounting & Finance|Rs. 146,400", "BS Business Analytics|Rs. 121,000", "BS FinTech|Rs. 133,100", "BS Supply Chain Management|Rs. 133,100", "BS Economics with AI & Data Science|Rs. 110,000", "MBA|Rs. 7,442 / credit hr"]],
    ["Social Sciences, Humanities & Psychology", ["BS English|Rs. 90,000", "BS Social Development Studies|Rs. 100,000", "BS Economics|Rs. 100,000", "BS Psychology|Rs. 115,500", "MS Clinical Psychology|Rs. 120,000"]],
    ["AI Digital Arts & Creative Design (first semester)", ["BS AI Digital Arts & Creative Design|Rs. 165,000", "BS Fine Arts|Rs. 165,000", "BS Content Creation for Digital Media|Rs. 165,000", "BS TV & Film Production|Rs. 165,000", "ADP AI Digital Arts & Creative Design|Rs. 165,000", "ADP Content Creation for Digital Media|Rs. 165,000", "ADP TV & Film Production|Rs. 165,000"]],
    ["Sports & Fitness (first semester)", ["BS Sports & Fitness|Rs. 150,000", "ADP Sports & Fitness|Rs. 150,000"]],
    ["Other associate degrees", ["ADP Freelancing & Digital Entrepreneurship|Rs. 70,000", "ADP Digital Marketing|Rs. 70,000", "ADP Supply Chain Management|Rs. 75,000"]]
  ],
  fees: [["Additional university charges", ["Admission fee (one time)|Rs. 15,000", "Security deposit (refundable)|Rs. 10,000", "Examination fee|Rs. 5,000 / semester", "Student activity fund|Rs. 5,000 / semester", "Lab fee (where applicable)|Rs. 10,000"]]],
  feeNotes: ["Some programmes have no clearly published fee or admission requirement; confirm with admissions."],
  req: ["BE Biomedical Engineering: minimum 60% in HSC Pre-Engineering, Pre-Medical or Computer Science.", "BS Computer Science, Software Engineering, AI, Cyber Security, and BS Biomedical / Robotics / Networks: minimum 50%.", "Students without Mathematics may be admitted conditionally and take deficiency courses.", "Pharm-D: minimum 60% in FSc Pre-Medical.", "Business programmes and BS Psychology: minimum 50%. Biosciences, Economics, Arts, Media and Sports programmes: minimum 45%.", "Process: online application → SHU aptitude test (English, analytical, subject knowledge) → interview where required → merit."] },

{ name: "Iqra University Karachi", short: "IU", cat: "other", url: "https://iqra.edu.pk/", source: UNVERIFIED + ". Many fees are not officially confirmed.",
  groups: [
    ["Business Administration", ["BBA|Rs. 189,000 / semester", "BS Accounting & Finance|Rs. 189,000 / semester", "BS Entrepreneurship", "BS Finance & Technology", "MBA", "MS programmes"]],
    ["Computer Science & Software Engineering", ["BS Computer Science|Rs. 189,000 / semester", "BS Artificial Intelligence|Rs. 189,000 / semester", "BS Cyber Security", "BS Applied Computing|Rs. 189,000 / semester", "BS Software Engineering", "MS Computer Science", "MS Artificial Intelligence", "MS Data Science", "MS Software Engineering"]],
    ["Engineering & Law", ["BE Electrical Engineering", "LLB"]],
    ["Psychology & Media", ["BS Psychology|Rs. 144,000 (reported)", "MS / MPhil Psychology", "BS Media Studies|Rs. 189,000 (reported)", "MS Media Sciences", "MPhil Media Studies"]],
    ["Fashion & Design", ["BS Fashion Design", "BS Textile Design", "BS Fashion Merchandising"]],
    ["Health Sciences", ["BS Human Nutrition & Dietetics", "BS Microbiology", "BS Food Science & Technology", "Doctor of Pharmacy (Pharm-D)", "Doctor of Physical Therapy (DPT)", "BS Nursing"]],
    ["Education & English", ["B.Ed.", "MPhil Education", "BS English", "MPhil English"]]
  ],
  fees: [],
  feeNotes: ["Other charges were not available; confirm with the university.", "Class schedule: Spring March–June, Summer July–September, Fall October–February."],
  req: ["BBA, BS Accounting & Finance: minimum 50% in Intermediate. MBA: 16 years with minimum 2.5 CGPA.", "BS CS, AI, Cyber Security, Software Engineering: minimum 50% with Mathematics.", "BE Electrical Engineering: minimum 60% in FSc Pre-Engineering.", "Pharm-D and DPT: minimum 60% in FSc Pre-Medical. BS Nursing, BS Microbiology: minimum 50% Pre-Medical.", "BS Psychology, Media Studies, Fashion, Textile, B.Ed., English: minimum 45% in Intermediate.", "MS / MPhil: 16 years of relevant education with minimum 2.5 CGPA.", "A-Level students must submit an IBCC equivalence certificate. A university test and interview may be required."] },

{ name: "University of Karachi", short: "KU", cat: "other", url: "https://www.uok.edu.pk/", source: UNVERIFIED + ". Fees are per semester.",
  groups: [
    ["Faculty of Arts & Social Sciences", ["Digital Media Marketing|Rs. 37,500", "Economics|Rs. 37,500", "Economics & Finance|Rs. 37,500", "English|Rs. 37,500", "International Relations|Rs. 37,500", "Mass Communication|Rs. 37,500", "Psychology|Rs. 37,500", "Sociology|Rs. 37,500", "Chinese|Rs. 34,000", "History|Rs. 34,000", "Library & Information Science|Rs. 34,000", "Pakistan Studies|Rs. 34,000", "Political Science|Rs. 34,000", "Social Work|Rs. 34,000", "Women's Studies|Rs. 34,000", "Arabic|Rs. 28,500", "Bengali|Rs. 28,500", "Islamic History|Rs. 28,500", "Persian|Rs. 28,500", "Philosophy|Rs. 28,500", "Sindhi|Rs. 28,500", "Urdu|Rs. 28,500", "Criminology|Rs. 64,000", "Visual Studies|Rs. 94,500"]],
    ["Faculty of Education", ["Teacher Education|Rs. 37,500", "Education|Rs. 34,000", "Special Education|Rs. 34,000"]],
    ["Faculty of Engineering", ["Chemical Engineering|Rs. 86,000"]],
    ["Faculty of Islamic Studies", ["Islamic Learning|Rs. 28,500", "Usool-ud-Din|Rs. 28,500", "Qur'an & Sunnah|Rs. 28,500"]],
    ["Faculty of Law", ["School of Law|Rs. 101,000"]],
    ["Faculty of Pharmacy & Pharmaceutical Sciences", ["Doctor of Pharmacy (Morning)|Rs. 86,000", "Doctor of Pharmacy (Evening)|Rs. 142,000"]],
    ["Faculty of Management & Administrative Sciences", ["Karachi University Business School|Rs. 123,000", "Commerce|Rs. 50,500", "Public Administration|Rs. 66,000", "Sports Business Management|Rs. 90,500"]],
    ["Faculty of Science", ["Applied Chemistry & Chemical Technology|Rs. 47,500", "Biochemistry|Rs. 47,500", "Biotechnology|Rs. 47,500", "Chemistry|Rs. 47,500", "Food Science & Technology|Rs. 47,500", "Institute of Space Science & Technology|Rs. 47,500", "Microbiology|Rs. 47,500", "Physiology|Rs. 47,500", "Poultry Science|Rs. 47,500", "Public Health|Rs. 47,500", "Applied Physics|Rs. 42,000", "Botany|Rs. 42,000", "Genetics|Rs. 42,000", "Geography|Rs. 42,000", "Geology|Rs. 42,000", "Health, Physical Education & Sports Sciences|Rs. 42,000", "Mathematics|Rs. 42,000", "Marine Science|Rs. 42,000", "Physics|Rs. 42,000", "Statistics|Rs. 42,000", "Zoology|Rs. 42,000", "Agriculture & Agribusiness Management|Rs. 86,000", "Actuarial Science & Risk Management|Rs. 76,000", "Computer Science (BSCS)|Rs. 94,500", "Software Engineering (BSSE)|Rs. 94,500", "Artificial Intelligence (BSAI)|Rs. 99,000", "Environmental Studies|Rs. 76,000", "Petroleum Technology|Rs. 105,000", "BS Financial Mathematics|Rs. 57,000", "BS Computational Mathematics|Rs. 57,000", "Human Nutrition & Dietetics|Rs. 57,000", "Doctor of Physical Therapy (DPT)|Rs. 223,000"]]
  ],
  fees: [],
  feeNotes: ["Other charges were not available; confirm with the university."],
  req: ["Two admission categories: Open Merit (academic marks) and Entry Test Based.", "Entry test: 100 MCQs, no negative marking, minimum 50% to pass.", "Test subjects depend on your Intermediate group (Pre-Medical, Pre-Engineering, Commerce, Humanities, etc.).", "You must meet the minimum Intermediate eligibility for your programme.", "Passing the test does not guarantee admission; selection depends on final merit."],
  status: "closed", dates: ["Admission for 2027 is closed.", "Admission for 2028 starts in October 2027."] }
];
