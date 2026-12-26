/* When adding a topic card, also append a logbook entry in the same commit. */
(function (g) {
  g.LLB = g.LLB || {};
  /* Newest first. paper: K-3001…K-3005 or "site". topicId must match a real card id (empty for site-only). */
  g.LLB.logbook = [
    { date: "2026-12-26", type: "added", paper: "site", topicId: "", title: "Phone cards, topic tests, and a seal score", note: "Open #/phone for high-priority definition cards. Each topic on the website, and each phone card, can start an assessment: objective questions, then a written answer marked against the model answer. A score of 80% or more offers Seal this topic. Deep link: #/phone." },
    { date: "2026-12-26", type: "updated", paper: "site", topicId: "", title: "Seal checklist — open a point for the full-mark answer", note: "Every seal-checklist point on all five Sem-3 papers now opens on click. The opened answer is the full writeable answer for that point: definition, ingredients, the case or section, and the conclusion. Deep link: #/k3003/a-writs." },
    { date: "2026-12-21", type: "updated", paper: "K-3003", topicId: "", title: "Admin Law — 10 and 20 mark hall answers", note: "Each Admin Law card now ends with sharp 10-marker and 20-marker answers: a margin diagram, bullets, and a close line. Deep link: #/k3003/a-writs." },
    { date: "2026-12-21", type: "updated", paper: "K-3003", topicId: "a-lokpal", title: "Lokpal — establishment rail, 2013 Act, UP 1975", note: "Full-scope card: WHY/WHAT/HOW/WHEN, establishment from Sweden and the 1966 ARC through UP 1975, the 2013 Act, and the first Lokpal in 2019. Complaint path, compare with writs / CAT / CBI, and year-rail with Learn more. Recite O-C-S-E. Deep link: #/k3003/a-lokpal." },
    { date: "2026-12-21", type: "updated", paper: "K-3003", topicId: "", title: "Admin Law — all nine cards made crisp", note: "Intro, Rule of Law, SOP, natural justice, writs, PIL, Lokpal, and CAT now open with WHY/WHAT/HOW/WHEN, a hall spine, diagrams, and year-rails. Delegated legislation was already deepened. Case cards keep the LLB-I brief. Deep link: #/k3003/a-writs." },
    { date: "2026-12-21", type: "updated", paper: "site", topicId: "", title: "Case cards now follow the LLB-I brief", note: "Every landmark names parties, the original dispute, the issue, who won, and the law used. Plaintiff / defendant / petitioner / appellant are defined once on Resources. Statute rows say they are not a lawsuit. Delegated-legislation cards add a sixth line: why the parent had to leave details to the executive on those facts. Deep link: #/k3003/a-delegated." },
    { date: "2026-12-21", type: "updated", paper: "K-3003", topicId: "a-delegated", title: "Delegated legislation — chain, sub-delegation, year-rail", note: "Full-scope card: WHY/WHAT/HOW/WHEN, the parent→delegate→baton chain as a picture, four-box compare (DL / conditional / sub-delegation / individual order), a grid of when DL was needed on the facts, A.K. Roy and Sahni Silk as the baton pair, and a 1932–1994 rail with Learn more pictures. Recite N-L-SUB-PPJ. Deep link: #/k3003/a-delegated." },
    { date: "2026-12-05", type: "updated", paper: "K-3001", topicId: "m-shahbano", title: "Maintenance overlay — Shah Bano to the new Code", note: "Each year on this rail now has a picture and a plain Learn more: 1939 court divorce, 1985 Shah Bano, 1986 Act, 2001 Danial Latifi, and the BNSS label you must still verify. Deep link: #/k3001/m-shahbano." },
    { date: "2026-12-05", type: "updated", paper: "K-3001", topicId: "m-divorce", title: "Triple talaq — from form to prohibition", note: "Picture stories for ahsan / hasan / biddat, Shamim Ara 2002, Shayara Bano 2017, and the 2019 Act. Deep link: #/k3001/m-divorce." },
    { date: "2026-12-05", type: "updated", paper: "K-3005", topicId: "e-history", title: "From colonial grades to the Advocates Act", note: "1879, 1926, 1953, and 1961 each open with a picture and a say-it-back line. Deep link: #/k3005/e-history." },
    { date: "2026-12-05", type: "updated", paper: "K-3005", topicId: "e-strike", title: "No-strike crystallisation", note: "Harish Uppal 2003 is drawn as a court that keeps sitting. Deep link: #/k3005/e-strike." },
    { date: "2026-12-05", type: "updated", paper: "K-3003", topicId: "a-tribunals", title: "CAT and the return of Article 226", note: "323A, CAT, Sampath Kumar, and L. Chandra Kumar as a path: tribunal first, High Court stays. Deep link: #/k3003/a-tribunals." },
    { date: "2026-12-05", type: "updated", paper: "K-3002", topicId: "p-sea", title: "From baselines to belts", note: "1951 straight baselines, 1969 shelf, 1982 belts of 12, 24, and 200. Deep link: #/k3002/p-sea." },
    {
      date: "2026-09-17",
      type: "added",
      paper: "site",
      topicId: "",
      title: "Content wave 1 — all five papers expanded",
      note: "Original exam-ready explainers, diagrams, mnemonics, case hooks, and CCS-theme outlines for every K-3001–K-3005 syllabus card (50 topics). Spine = official CCS books (Mulla/Fyzee; Starke/Kapoor/Aggarwal; Massey/Takwani; Mulla TPA; Kailash Rai/Gupta/Sirohi + bare Acts). Unique/Nitin remains drill-only. Uncertain cites flagged VERIFY. Resources shelf rewritten to the official list."
    },
    {
      date: "2026-09-17",
      type: "added",
      paper: "K-3005",
      topicId: "e-contempt",
      title: "K-3005 Professional Ethics — six doctrine cards",
      note: "History 1879→1961; enrolment ss. 6–7–24–30; nature of the profession; Contempt Act civil/criminal + SCBA; Harish Uppal no-strike; professionalization C-M-B-A-S. Project File still a separate print pack."
    },
    {
      date: "2026-09-17",
      type: "added",
      paper: "K-3004",
      topicId: "pr-transfer",
      title: "K-3004 Property & Easement — TPA ladder + easements",
      note: "Ss. 1–4 toolkit; 5–53A (lis pendens, 53A shield); sale vs contract for sale; six mortgages; lease vs licence; exchange; TPA gift vs hiba; actionable claims; Easements Act s. 4 / prescription / extinction."
    },
    {
      date: "2026-09-17",
      type: "added",
      paper: "K-3003",
      topicId: "a-delegated",
      title: "K-3003 Administrative Law — Massey/Takwani spine",
      note: "Scope; Dicey in India; functional SOP; delegated legislation N-L-PPJ; natural justice B-H-R-L; HMPCQ writs; PIL standing; Lokpal + UP Lokayukta; CAT after L. Chandra Kumar."
    },
    {
      date: "2026-09-17",
      type: "added",
      paper: "K-3002",
      topicId: "p-sources",
      title: "K-3002 Public International Law — Art. 38 to UNCLOS",
      note: "Austin/consent; Art. 38 + jus cogens; monism/dualism/Vishaka; territory (Palmas); recognition/succession; Nicaragua intervention; Nottebohm; VCDR; extradition vs asylum; Art. 33 ladder; special cluster; 12-24-200 sea belts."
    },
    {
      date: "2026-09-17",
      type: "added",
      paper: "K-3001",
      topicId: "m-shahbano",
      title: "K-3001 Muslim Law — Mulla/Fyzee + statutory overlay",
      note: "Sources/schools/applicability; nikah valid-void-irregular; mahr; talaq after Shayara Bano; Shah Bano–MWA–Danial Latifi; wasiyat 1/3; hiba DAP; wakf; shufa; Imambandi guardianship. 2019 Act and BNSS 125-successor flagged VERIFY."
    },
    {
      date: "2026-09-17",
      type: "added",
      paper: "site",
      topicId: "",
      title: "Sem-3 study-site shell created",
      note: "Day-1: LL.B. Semester-3 Study Bench for Bhawana Chaudahry (HLM / CCS). Stub cards for K-3001–K-3005, Overview seal meters, Strategy, Resources, Logbook. localStorage prefix llb3-. Full explainers pending — now landed in content wave 1."
    }
  ];
})(window);
