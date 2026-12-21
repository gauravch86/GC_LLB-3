(function (g) {
  g.LLB = g.LLB || {};
  g.LLB.papers = g.LLB.papers || {};
  g.LLB.papers.k3003 = {
    id: "k3003",
    code: "K-3003",
    title: "Administrative Law",
    short: "Admin Law",
    blurb: "Evolution and scope, Rule of Law, separation of powers, delegated legislation and its controls, natural justice, five writs, PIL, Lokpal/UP Lokayukta, tribunals/CAT — original cards on the Massey + Takwani spine.",
    shelf: {
      primary: "I.P. Massey, Administrative Law + C.K. Takwani, Lectures on Administrative Law. Constitution Arts. 14, 21, 32, 226, 136, 323A–B; CAT statute; Lokpal Act 2013; UP Lokayukta Act 1975"
    },
    youtube: [
      { title: "Delegated legislation controls", search: "Delegated legislation judicial control India" },
      { title: "Natural justice principles", search: "Natural justice audi alteram partem bias" },
      { title: "Writs HMPCQ", search: "Five writs habeas mandamus certiorari" },
      { title: "Lokpal establishment", search: "Lokpal and Lokayuktas Act 2013 establishment" }
    ],
    topics: [
      {
        id: "a-intro",
        seq: 1,
        readAs: "Unit I · intro",
        unit: 1,
        yield: "high",
        tags: ["definition", "scope", "evolution", "droit administratif"],
        title: "Evolution, definition and scope of Administrative Law",
        summary: "Administrative law is the law of control of public power: organisation, powers, procedure, and remedies. Recite four headings — definition, nature, scope, growth — then Dicey vs France, then India’s writ model.",
        explainer: `<div class="dl-5w" role="list">
          <div role="listitem"><b>Why</b> The welfare State grew. Departments now make rules, decide cases, and use discretion. Without control, discretion becomes a pocket-tyranny.</div>
          <div role="listitem"><b>What</b> Public law of the organisation, powers, duties, procedure, and remedies of administrative authorities. It is the law of <em>control</em>, not a list of ministries.</div>
          <div role="listitem"><b>How</b> Constitution (Arts. 14, 21, 32, 226) + statutes + delegated legislation + judge-made doctrines (NJ, reasonableness, legitimate expectation).</div>
          <div role="listitem"><b>When</b> Whenever a public authority acts and a right or a legal duty is touched. India reviews through ordinary superior courts, plus later tribunals.</div>
          <div role="listitem"><b>History</b> Night-watchman State → wars, planning, welfare. Dicey feared a French-style privileged official. India kept one court-kernel and added writs, then CAT, then Lokpal.</div>
        </div>
        <p><strong>Definition (write this first).</strong> Administrative law is that branch of public law which deals with the organisation, powers, and duties of administrative authorities, the procedure they must follow, and the remedies against their excess. Massey and Takwani both insist: it is not “what the department does.” It is the law that <em>polices</em> what the department does.</p>
        <p><strong>Four headings CCS actually asks in one 20-marker:</strong> definition · nature · scope · reasons for growth. Do not melt them into one foggy paragraph.</p>
        <p><strong>Why it grew (list, with one picture each).</strong></p>
        <ul>
          <li><strong>From night-watchman to welfare State.</strong> Police, tax, army → rationing, planning, environment, telecom, service rules.</li>
          <li><strong>Legislature has no time and no lab.</strong> So the executive legislates (delegated legislation).</li>
          <li><strong>Courts drown.</strong> So specialised tribunals adjudicate (CAT).</li>
          <li><strong>Discretion explodes.</strong> Licences, transfers, blacklists. Administrative law cages that discretion.</li>
          <li><strong>India’s extra layer.</strong> A written Constitution with fundamental rights. Administrative law here is constitutional law in working clothes.</li>
        </ul>
        <p><strong>Nature.</strong> Public law. Uncodified in the English/Indian sense — there is no single Administrative Procedure Act for the whole Union, though particular statutes have procedure codes. Sources: Constitution, Acts, rules, and judge-made doctrines.</p>
        <p><strong>France vs India (the Dicey problem).</strong> France built <em>droit administratif</em> and the Conseil d’État — a specialised administrative court. Dicey thought that privileged officials and threatened the Rule of Law. Modern comparative work is kinder to the French model. <strong>Indian landing:</strong> we did not copy a separate court caste. We poured control into the ordinary superior courts through writs (Arts. 32, 226), then added tribunals (Arts. 323A/323B) and an ombudsman (Lokpal / UP Lokayukta).</p>
        <p><strong>Scope map of this paper (recite in order).</strong> (1) delegated legislation; (2) discretion and its abuse; (3) natural justice; (4) State liability — lighter here; (5) writs; (6) PIL; (7) Lokpal / Lokayukta; (8) tribunals / CAT. This is not the whole of constitutional law, and not every CCS service rule.</p>
        <p><strong>Who is controlled?</strong> The “State” under Art. 12, and bodies that discharge public functions. <em>Ajay Hasia</em> (1981) is the instrumentality footnote: deep and pervasive government control can make a society “State.” Use it as a scope line, not as a separate paper.</p>
        <p><strong>Close.</strong> Administrative law exists because administration exists at scale. The rest of K-3003 is the toolkit of control. Recite <strong>G-D-S-C</strong>.</p>`,
        analogy: {
          title: "SRE for the executive process",
          body: "The welfare State is a huge production system. Departments write config (delegated legislation), run jobs (discretion), and decide tickets (adjudication). Administrative law is SRE: SLOs (Rule of Law, NJ), incident review (writs), on-call umpires (Lokpal), and specialised queues (CAT). Dicey wanted every process on the same kernel; France built a second kernel. India kept one superior-court kernel and added queues."
        },
        diagram: { type: "tree", title: "What this paper actually covers", root: "Administrative law = control", branches: ["Delegated legislation", "Discretion + NJ", "Writs / PIL", "Lokpal + CAT"] },
        diagrams: [
          { type: "vflow", title: "20-marker spine — definition paper", steps: ["Definition: control of admin power", "Nature: public, uncodified, mixed sources", "Growth: welfare State list", "Scope: the eight-topic map", "France vs India: writs, not a second court caste", "Close: discretion without control is tyranny"] },
          { type: "compare", title: "France and India — two ways to control the executive", headers: ["", "France", "India"], rows: [["Court", "Conseil d’État — specialised", "Ordinary SC / HC via writs"], ["Dicey’s fear", "Privileged official", "Answered by Art. 14 + review"], ["Later add-ons", "Still a separate order", "CAT, Lokpal, PIL — still under 226/32"]] },
          { type: "tree", title: "Scope map", root: "K-3003 toolkit", branches: ["DL", "NJ", "Writs", "PIL", "Lokpal", "CAT"] }
        ],
        mnemonic: { name: "G-D-S-C", hook: "Growth · Definition as control · Scope map · Contrast with droit administratif.", recite: "Four headings. India: writs + tribunals, not a French court caste. Arts. 14/21/32/226 are the sockets." },
        cases: [
          { name: "Constitutional sockets", citation: "Arts. 14, 21, 32, 226", point: "Indian administrative law is review of public power through rights and writs, not a code titled Administrative Law." },
          { name: "Ajay Hasia v. Khalid Mujib Sehravardi", citation: "(1981) 1 SCC 722", point: "Instrumentality tests expand who is ‘State’ for Art. 12 — scope of public-law control." }
        ],
        pyqs: [
          { year: "theme", section: "C", marks: "20", q: "Define administrative law. Discuss its nature, scope, and the reasons for its growth.", outline: ["Working definition (organisation, power, procedure, remedies).", "Welfare-State growth list.", "Scope map of this paper.", "Dicey vs droit administratif; Indian writ model.", "Close: control of discretion is the point."] }
        ],
        check: ["Can define administrative law as control, not as a list of departments.", "Can list four reasons for growth.", "Can contrast the French model with Indian writs.", "Can recite this paper’s eight-topic scope map."]
      },
      {
        id: "a-rol",
        seq: 2,
        readAs: "Unit I · rule of law",
        unit: 1,
        yield: "high",
        tags: ["rule of law", "dicey", "article 14"],
        title: "Rule of Law",
        summary: "Dicey’s three limbs, then the Indian rewrite: Art. 14 equality, Art. 21 fair procedure (Maneka), judicial review as a basic feature. Limb three does not travel. Jabalpur is the cautionary tale.",
        explainer: `<div class="dl-5w" role="list">
          <div role="listitem"><b>Why</b> If the executive may do anything not forbidden in a secret file, this paper is useless. Rule of Law is the on-switch.</div>
          <div role="listitem"><b>What</b> Government under law. No punishment except for a breach established in court. Officials and citizens under the same ordinary law. Discretion exists, but it is caged.</div>
          <div role="listitem"><b>How</b> Dicey’s three limbs → Indian critique → Arts. 14, 21, 32 → Maneka’s fair, just, reasonable procedure.</div>
          <div role="listitem"><b>When</b> Every time a public power is used. Administrative law operationalises Rule of Law through DL controls, NJ, and writs.</div>
          <div role="listitem"><b>History</b> Dicey 1885. India: written Constitution. Kesavananda / Indira Gandhi: Rule of Law as basic-structure flavour. Jabalpur 1976 failed liberty. Maneka 1978 rebuilt due process.</div>
        </div>
        <p><strong>Dicey’s three meanings — write them numbered.</strong></p>
        <ul>
          <li><strong>1. Supremacy of law / no arbitrary power.</strong> No person is punishable except for a distinct breach of law established in the ordinary courts. Dicey distrusted discretion. Modern administrative law keeps discretion and cages it: purpose, relevant considerations, reasonableness, natural justice.</li>
          <li><strong>2. Equality before the law.</strong> Official and citizen stand before the same ordinary courts. This was Dicey’s shot at French <em>droit administratif</em>. India writes it as <strong>Art. 14</strong>. Later reading: arbitrariness is the opposite of equality (<em>E.P. Royappa</em> 1974; <em>Maneka</em>).</li>
          <li><strong>3. Constitution as the result of ordinary law.</strong> Dicey said English rights come from judicial decisions, not from a bill of rights. <strong>This limb does not transplant.</strong> India has a written Constitution, and courts can even review amendments (basic structure). Say that out loud. A Dicey photocopy fails the Indian paper.</li>
        </ul>
        <p><strong>Modern restatement (one line each).</strong> Government under law. Published rules. Fair procedure. Independent courts. No punishment without law. “Thick” Rule of Law adds human rights; “thin” Rule of Law is legality. CCS is happy with Dicey + Indian critique + one case.</p>
        <p><strong>Indian cases — working doctrine, not slogans.</strong></p>
        <ul>
          <li><em>Kesavananda Bharati</em> (1973): limited amending power; Rule of Law / limited government as basic-structure flavour.</li>
          <li><em>Indira Nehru Gandhi v. Raj Narain</em> (1975): Rule of Law treated as a basic feature. Article 329A(4), inserted by the 39th Amendment, tried to validate one election by a tailor-made clause and to treat the High Court judgment as void. The Court struck that clause: a constituent amendment still has to apply a legal norm. The legislature cannot sit as a court on a pending election dispute.</li>
          <li><em>ADM Jabalpur</em> (1976): Emergency; majority shut habeas corpus. Justice Khanna dissented. Later consensus, the 44th Amendment, and <em>Puttaswamy</em> reject Jabalpur as the meaning of liberty. <strong>VERIFY</strong> the later citation you use. Do not praise Jabalpur.</li>
          <li><em>Maneka Gandhi</em> (1978): passport impounded without a hearing. Procedure under Art. 21 must be fair, just, and reasonable. Arts. 14, 19 and 21 read together. This is Rule of Law in administrative clothes.</li>
        </ul>
        <p><strong>Administrative-law landing.</strong> Rule of Law does not abolish discretion. It demands that discretion be authorised, purposeful, equal, and reviewable. Delegated legislation, NJ, and writs are how that demand is enforced. A 20-marker that never leaves 1885 Dicey fails.</p>
        <p><strong>Close.</strong> Recite <strong>S-E-C → 14-21-32</strong>. Limb 3 does not travel. Maneka operationalises. Jabalpur warns.</p>`,
        analogy: {
          title: "No root without an audit log",
          body: "Limb 1: you cannot kill a process except by a published rule. Limb 2: the same kernel for officials and users. Limb 3 (English): rights accrue from case law. India’s kernel is written, and the court can reject a kernel patch that wrecks the basic structure. Jabalpur was a production outage. Maneka added due-process checks to every Art. 21 syscall."
        },
        diagram: { type: "compare", title: "Dicey in England vs India", headers: ["Limb", "Dicey", "India"], rows: [["No arbitrary power", "Suspicion of discretion", "Discretion exists; must be caged and reviewed"], ["Equality", "Ordinary courts for officials", "Art. 14 + anti-arbitrariness (Royappa / Maneka)"], ["Source of rights", "Judge-made, unwritten", "Written Constitution + basic-structure review"]] },
        diagrams: [
          { type: "compare", title: "Dicey in England vs India", headers: ["Limb", "Dicey", "India"], rows: [["No arbitrary power", "Suspicion of discretion", "Discretion exists; must be caged and reviewed"], ["Equality", "Ordinary courts for officials", "Art. 14 + anti-arbitrariness"], ["Source of rights", "Judge-made, unwritten", "Written Constitution + basic structure"]] },
          { type: "vflow", title: "Indian Rule of Law — recite in this order", steps: ["Dicey three limbs", "Limb 3 does not travel", "Art. 14 equality / Royappa arbitrariness", "Maneka: fair, just, reasonable procedure", "Kesavananda / Indira Gandhi: limited government", "Jabalpur: what Rule of Law is not"] }
        ],
        mnemonic: { name: "S-E-C → 14-21-32", hook: "Supremacy · Equality · Constitution-from-courts (critique). Then Arts. 14, 21, 32.", recite: "Third Dicey limb does not travel. Maneka operationalises due process. Jabalpur is the cautionary tale." },
        cases: [
          { name: "Maneka Gandhi v. Union of India", citation: "(1978) 1 SCC 248", point: "Fair, just, reasonable procedure; Art. 21 as a control of administrative action (passport impoundment)." },
          { name: "E.P. Royappa v. State of T.N.", citation: "(1974) 4 SCC 3", point: "Arbitrariness is the antithesis of equality under Art. 14. The new equality is dynamic." },
          { name: "Kesavananda Bharati v. State of Kerala", citation: "(1973) 4 SCC 225", point: "Limited government / basic structure — Rule of Law as more than a slogan." },
          { name: "Indira Nehru Gandhi v. Raj Narain", citation: "1975 Supp SCC 1", point: "Rule of Law as a basic feature. Art. 329A(4) of the 39th Amendment could not validate one election by a tailor-made clause." },
          { name: "ADM Jabalpur v. Shivkant Shukla", citation: "(1976) 4 SCC 362", point: "Negative illustration. Later culture, 44th Amendment, and Puttaswamy reject it as the meaning of liberty. VERIFY the later cite." }
        ],
        pyqs: [
          { year: "theme", section: "C", marks: "20", q: "Explain Dicey’s concept of Rule of Law. How has it been adopted and modified in India?", outline: ["Three limbs, accurately.", "Critique: discretion is inevitable; French model misunderstood.", "Art. 14/21/32; third limb fails.", "Maneka + one basic-structure cite. Jabalpur as caution.", "Admin-law close: authorised, equal, reviewable discretion."] }
        ],
        check: ["Can recite Dicey’s three limbs without mixing them.", "Can explain why limb three does not fit India.", "Can name Maneka as operational Rule of Law.", "Does not praise Jabalpur.", "Can name Royappa for arbitrariness = inequality."]
      },
      {
        id: "a-sop",
        seq: 3,
        readAs: "Unit I · separation of powers",
        unit: 1,
        yield: "high",
        tags: ["separation of powers", "montesquieu", "checks"],
        title: "Separation of Powers",
        summary: "Montesquieu wanted three organs. India has functional separation with checks, not a US wall. Delegated legislation and tribunals strain the picture — they do not make all DL void. Delhi Laws is the bridge.",
        explainer: `<div class="dl-5w" role="list">
          <div role="listitem"><b>Why</b> Concentrated power threatens liberty. Power must check power.</div>
          <div role="listitem"><b>What</b> Three functions: legislative, executive, judicial. India separates them functionally, with overlap and checks.</div>
          <div role="listitem"><b>How</b> Arts. 245–246 legislate; Arts. 53/154 execute; Arts. 32/226/136 judge. Parliament still holds the executive. The executive still makes rules. Tribunals still adjudicate.</div>
          <div role="listitem"><b>When</b> Use SOP as a legitimacy test, not as a magic wand that voids every rule or every tribunal.</div>
          <div role="listitem"><b>History</b> Montesquieu. US hard wall. UK fusion. India: parliamentary executive + Delhi Laws 1951 + Ram Jawaya 1955 + Chandra Kumar 1997.</div>
        </div>
        <p><strong>The spine sentence.</strong> Montesquieu: three functions, three organs, so that power checks power. The US Constitution is the hard-wall cousin. England is fusion. <strong>India is functional separation with checks, not a Chinese wall.</strong></p>
        <p><strong>Constitutional map.</strong> Legislature: Arts. 245–246. Executive: Arts. 53, 154. Judiciary: Arts. 32, 226, 136, and independence. Overlaps you must admit: the executive sits in the legislature; the executive makes subordinate legislation; the President promulgates ordinances (Art. 123); tribunals adjudicate.</p>
        <p><strong>Cases on the page.</strong></p>
        <ul>
          <li><em>In re Delhi Laws Act</em> 1951 — some delegation is inevitable; abdication of the essential legislative function is not. SOP does <em>not</em> mean “all DL is void.” That is a student error.</li>
          <li><em>Ram Jawaya Kapur</em> 1955 — in a parliamentary system executive power is residual. The executive may act without a prior statute in some administration, still under the Constitution, and still needing a law when rights require it. <strong>VERIFY</strong> the exact proposition you need.</li>
          <li><em>Kesavananda / Indira Gandhi</em> neighbourhood — SOP / Rule of Law as basic-structure flavour. The legislature cannot dress a judicial decision as a statute to win one case.</li>
          <li><em>L. Chandra Kumar</em> 1997 — a tribunal cannot oust High Court review. That is modern SOP: specialised queue yes; last word on the Constitution, no.</li>
        </ul>
        <p><strong>Why this paper cares.</strong> The same department may draft the regulation, enforce it, and hear the first appeal. That fusion is why we insist on (i) a parent-Act standard, (ii) natural justice when the hat is adjudicatory, (iii) an independent second look. SOP is the <em>reason</em> for those controls.</p>
        <p><strong>Close.</strong> Recite <strong>L-E-J + NO WALL</strong>. Delegation allowed. Abdication not. Tribunals allowed. Ouster of 226 not.</p>`,
        analogy: {
          title: "Least-privilege roles, not three air-gapped companies",
          body: "Montesquieu wanted three air-gapped firms. India is one company with role-based access: Parliament writes the charter, the executive holds production credentials, courts have break-glass review. Delegated legislation is the executive committing config — allowed if the charter set the policy. Tribunals are extra queues that still cannot fire the court’s review job."
        },
        diagram: { type: "tree", title: "SOP as checks, not walls", root: "Indian separation (functional)", branches: ["Legislature sets policy", "Executive implements + DL", "Courts / tribunals adjudicate", "Each checks the others"] },
        diagrams: [
          { type: "compare", title: "Three pictures of separation", headers: ["", "USA", "UK", "India"], rows: [["Picture", "Hard wall", "Fusion: executive sits in Parliament", "Functional + checks"], ["DL", "Non-delegation anxiety", "Crown/ministers make rules", "Allowed if policy stays (Delhi Laws)"], ["Courts", "Strong review", "Parliamentary sovereignty tradition", "Writs + basic structure; tribunals under 226"]] },
          { type: "vflow", title: "SOP 20-marker spine", steps: ["Montesquieu three functions", "US wall vs UK fusion vs India checks", "Indian overlaps: DL, ordinances, tribunals", "Delhi Laws: no abdication", "Ram Jawaya: residual executive power", "Chandra Kumar: review stays"] }
        ],
        mnemonic: { name: "L-E-J + NO WALL", hook: "Legislative · Executive · Judicial. India: checks, not a US wall.", recite: "Delegation is allowed; abdication is not (Delhi Laws). SOP explains NJ and the tribunal-review fight." },
        cases: [
          { name: "In re Delhi Laws Act", citation: "1951 SCR 747", point: "Delegation permissible; essential legislative function cannot be abdicated. SOP → DL card." },
          { name: "Ram Jawaya Kapur v. State of Punjab", citation: "AIR 1955 SC 549 — VERIFY pin", point: "Executive power is residual in a parliamentary system, still under the Constitution." },
          { name: "L. Chandra Kumar v. Union of India", citation: "(1997) 3 SCC 261", point: "Tribunal laws cannot oust Arts. 226/227 and 32. Modern SOP: specialised first instance, court review stays." }
        ],
        pyqs: [
          { year: "theme", section: "C", marks: "20", q: "Explain the doctrine of separation of powers. How far is it embodied in the Indian Constitution?", outline: ["Montesquieu vs checks-and-balances.", "Indian overlaps (parliamentary executive, ordinances, DL).", "Delhi Laws on non-abdication.", "Tribunals + judicial review as modern SOP.", "Close: functional, not rigid."] }
        ],
        check: ["Can contrast US wall vs Indian functional SOP.", "Can name Delhi Laws as the delegation bridge.", "Does not argue that all DL is unconstitutional because of SOP.", "Can connect SOP to NJ and tribunal independence."]
      },
      {
        id: "a-delegated",
        seq: 4,
        readAs: "Unit II · delegated legislation",
        unit: 2,
        yield: "high",
        tags: ["delegated legislation", "sub-delegation", "excessive delegation", "controls", "delegatus"],
        title: "Delegated Legislation — necessity, constitutionality, controls, sub-delegation",
        summary: "Why legislatures delegate, the constitutional limit (no abdication of the essential legislative function), when a delegate may pass the baton (sub-delegation), and the three controls — parliamentary, procedural, and judicial. Recite WHY → WHAT → GATE → PPJ. This is a perennial 20-marker.",
        youtube: [
          { title: "Delhi Laws and the constitutional limit", search: "In re Delhi Laws Act 1951 delegated legislation India" },
          { title: "Sub-delegation / delegatus", search: "delegatus non potest delegare India A.K. Roy Sahni Silk" },
          { title: "Three controls over DL", search: "parliamentary procedural judicial control delegated legislation India" }
        ],
        explainer: `<div class="dl-5w" role="list">
          <div role="listitem"><b>Why</b> Parliament has no time, no lab, and no municipal office. Necessity is the fuel, never a blank cheque.</div>
          <div role="listitem"><b>What</b> The executive (or another delegate) makes general, prospective norms under a parent Act — rules, regulations, bye-laws, notifications, schemes.</div>
          <div role="listitem"><b>How</b> Act sets policy + a standard → delegate gazettes the instrument → three controls (PPJ) keep it legitimate.</div>
          <div role="listitem"><b>When</b> After the parent is passed, and only inside its four corners. Sub-delegation only if that parent authorises the extra hop.</div>
          <div role="listitem"><b>History</b> Dicey feared it; Donoughmore (1932) named the safeguards; Delhi Laws (1951) is the Indian fountain; A.K. Roy / Sahni Silk police the baton.</div>
        </div>
        <p><strong>What it is.</strong> Delegated (subordinate) legislation is law made by the executive or another delegate under a parent Act. Forms: rules, regulations, bye-laws, notifications, schemes, orders of general application. Test: is the instrument <em>general, prospective, and norm-creating</em>? If yes, treat it as DL. A demolition notice to one building, a licence refusal to one trader, a transfer order to one officer — those are individual administrative acts, not DL. Article 13’s definition of “law” includes order, bye-law, rule, regulation, notification — so DL is “law” for fundamental-rights purposes. There is no separate Constitution article that “creates” DL; it is inferred from legislative power (Arts. 245–246) plus practical necessity.</p>
        <p><strong>Why legislatures delegate (necessity — always list, always with an example).</strong></p>
        <ul>
          <li><strong>Time.</strong> A Finance Bill cannot hard-code every form, every exemption circular, every procedural date.</li>
          <li><strong>Technicality.</strong> Emission limits, spectrum, food standards, tax computation — the House is not a laboratory. Example: Environment (Protection) Act 1986 sets the policy (protect and improve the environment); the Central Government writes the rules on hazardous waste, coastal regulation, environmental clearances.</li>
          <li><strong>Experiment and update.</strong> A speed limit, a fee, a list of notifiable diseases can move without a new Act every session.</li>
          <li><strong>Emergency.</strong> Epidemic Diseases Act 1897-style regulations, disaster-management directions — the parent is already there; the delegate fills the hour. (Quote the actual parent on the facts you are given.)</li>
          <li><strong>Local variation.</strong> Municipal bye-laws and university ordinances: the same State Act, different towns and campuses.</li>
        </ul>
        <p>The alternative is a 2,000-page Act every session, or a frozen statute. Necessity explains the <em>practice</em>. It does not save a parent that gave away the essential legislative function.</p>
        <p><strong>How it happens — the chain (draw this in the margin).</strong> People elect a legislature → the legislature passes a <em>parent Act</em> containing a rule-making clause (“the Central Government may, by notification, make rules to carry out the purposes of this Act”) → that first delegate (Centre, State, a Board, a municipality, a university) gazettes the instrument → <em>optionally</em> a further officer is asked to make more norms or to exercise the same power → Parliament, procedure, and the court each take a look. The year-rail below is the history of that chain. The first diagram is the same chain as a picture.</p>
        <p><strong>When / conditions for a valid first delegation.</strong></p>
        <ul class="dl-cond">
          <li><b>1. Competence.</b> The legislature itself must have the subject (Union / State / Concurrent list). You cannot delegate what you do not own.</li>
          <li><b>2. Policy + intelligible principle.</b> The parent must set the policy and a standard the court can read — preamble, long title, other sections, the scheme. <em>In re Delhi Laws Act</em> 1951 (fountain); <em>Harishankar Bagla</em> 1954 and <em>Gwalior Rayon</em> 1974 (a visible standard saves the clause). No standard → excessive delegation → void (<em>Hamdard Dawakhana</em> 1960, “or any other disease”).</li>
          <li><b>3. No abdication / no rewriting the Act.</b> Henry VIII clauses (power to modify the parent itself) are read tightly. <em>Rajnarain Singh</em> 1954: you may extend an Act to a new area; you may not modify its essential features.</li>
          <li><b>4. Intra vires twice.</b> The instrument must sit inside the parent <em>and</em> inside the Constitution (especially Arts. 14, 19, 21). DL is law; it can violate a fundamental right the same way a section can.</li>
          <li><b>5. Extra caution zones.</b> Tax, penalty, and essential policy choices. Teaching rule: penal and taxing DL needs clear parent authority, not a hopeful implication. <em>Avinder Singh</em> 1979 neighbourhood on tax — <strong>VERIFY</strong> the exact sentence you quote.</li>
          <li><b>6. Mandatory procedure.</b> Where the parent or General Clauses Act s. 23 requires previous publication, skipping it can kill the rule. Directory formalities may not. <em>Govindlal Chhaganlal Patel</em> 1976 — “shall be published” in the named paper was treated as mandatory on those facts. Do not recite “publication is always mandatory” without the parent’s words.</li>
          <li><b>7. Sub-delegation only with authority.</b> See the gate below. <em>Delegatus non potest delegare.</em></li>
        </ul>
        <p><strong>Sub-delegation — the baton.</strong> The first delegate has already received a power the Constitution gave to the legislature. The maxim <em>delegatus non potest delegare</em> means: a delegate cannot further delegate, <em>unless</em> the parent Act authorises it (express words or a necessary implication). The anxiety is abdication twice over — Parliament already stepped back; the Minister cannot vanish as well.</p>
        <p>Ask four questions every time:</p>
        <ul>
          <li><strong>Did the parent allow a further hop?</strong> “The Government may authorise any officer” is a green light for that officer. Silence is usually a red light for <em>legislative</em> power.</li>
          <li><strong>Did it name a person?</strong> If the Act says “the Director General” or “a person authorised by the Government,” that named/authorised mind must be applied. They cannot mint a third receiver. <em>A.K. Roy v. State of Punjab</em> 1986 (Prevention of Food Adulteration Act — written consent to prosecute; the authorised officer could not pass the consent power to a Food Inspector). <em>Sahni Silk Mills v. ESI Corporation</em> 1994 (Corporation may authorise the Director General or an officer; DG then authorised Regional Directors — one hop too many).</li>
          <li><strong>Is the second hop legislative or merely administrative?</strong> Making a further general rule is strict. Filling a form, inspecting a factory, serving a notice, a ministerial act — courts imply staffing more readily. Do not collapse the two. A favourite 10-marker is exactly this distinction.</li>
          <li><strong>Has the first delegate kept residual control?</strong> Even where sub-delegation is allowed, an open-ended “do whatever you like, I have left the building” smells of abdication. Guidelines, a right to resume the power, and staying within the same parent limits matter.</li>
        </ul>
        <p><strong>Worked examples (say them in the hall).</strong></p>
        <ul>
          <li><strong>Environment.</strong> EPA 1986 → Central Government rules → CPCB / SPCB functions the Act or rules actually confer. If a Chairman of a Board then writes a new criminal offence no parent ever authorised, that is not “administration”; that is a void second legislature.</li>
          <li><strong>University.</strong> State Universities Act → Executive Council ordinances → Registrar’s office hours. The last hop is administrative. A Registrar inventing a new disqualification for a degree, if the Act reserved that to the Council, is legislative sub-delegation without authority.</li>
          <li><strong>Municipal bye-law.</strong> Municipalities Act → Council bye-law on street hawking. A zonal officer “clarifying” the bye-law by a circular that bans a trade the bye-law never banned is a quiet, illegal sub-delegate.</li>
          <li><strong>Food / ESI.</strong> A.K. Roy and Sahni Silk are the two names to tattoo: named officer, one authorised hop, no further baton.</li>
        </ul>
        <p><strong>Conditional legislation vs DL vs sub-delegation.</strong> Conditional legislation: the legislature has already made the law; the executive only finds a fact or pulls a trigger (“this Act shall come into force on a date the Government notifies”; “extend this Act to the notified area”). Teaching: less objectionable than true DL, because the policy is already on the page. DL: the delegate is still writing norms. Sub-delegation: a delegate who already holds DL (or a named power) tries to hand that power on. Keep the three boxes separate; CCS loves a mix-up.</p>
        <p><strong>Controls — always three boxes, one illustration each.</strong></p>
        <ul>
          <li><strong>Parliamentary.</strong> Laying on the table (simple laying; negative procedure — rule lives unless the House votes it down; affirmative — rule lives only if the House approves). Scrutiny committees. Question hour. Repeal of the parent or the rule. <em>Trick:</em> laying is not a condition of validity unless the parent Act says so.</li>
          <li><strong>Procedural.</strong> Previous publication, consultation, gazetting. Mandatory skip can kill; directory skip may not. Govindlal on named-paper publication.</li>
          <li><strong>Judicial.</strong> Ultra vires the parent; ultra vires the Constitution; mala fide; unreasonableness / Art. 14 arbitrariness; failure of mandatory procedure; unauthorised sub-delegation. Courts do not sit as a second legislature on policy wisdom. <em>State of T.N. v. P. Krishnamurthy</em> (2006) 4 SCC 517 is the modern checklist — <strong>VERIFY</strong> the exact heads before you number them in the hall. English ancestor for bye-law unreasonableness: <em>Kruse v. Johnson</em>.</li>
        </ul>
        <p><strong>History in one breath</strong> (the rail below is the same story with pictures). 19th-century Dicey treated wide ministerial law-making as a threat to the Rule of Law. The UK Donoughmore Committee on Ministers’ Powers (1932) did not kill DL; it named the safeguards (publication, laying, review). Independent India, a welfare and planning State, exploded the practice. The Constitution never banned it; Art. 13 folded it into “law.” <em>In re Delhi Laws Act</em> 1951 is the 7-judge fountain: delegation of ancillary power, yes; abdication of the essential legislative function, no. 1954 splits the two tools (Bagla saves a wide essential-supplies clause because policy is in the Act; Rajnarain blocks modification of essential features). Hamdard 1960 is the failed-standard specimen. Gwalior Rayon 1974 coins the exam phrase “intelligible principle.” 1986 and 1994 are the sub-delegation pair.</p>
        <p><strong>When was DL actually needed — read the case cards.</strong> Each landmark below now names the parties, the original dispute, the issue, who won, and the law used. For this topic a sixth line tells you <em>why the parent had to leave details to the executive on those facts</em> — Part C territories (Delhi Laws), essential supplies (Bagla), a growing town (Rajnarain), a shifting disease list (Hamdard), inter-State tax schedules (Gwalior Rayon), local food prosecutions (A.K. Roy), regional ESI recoveries (Sahni Silk), a local market notification (Govindlal), State mineral concessions (Krishnamurthy). Necessity explains the clause. It never saves a blank, a rewrite of essential features, or a second hop the Act did not write. The compare table under Diagrams is the same list as a grid.</p>
        <p><strong>Close / 20-marker architecture.</strong> Necessity is not a blank cheque. The parent supplies policy. Sub-delegation needs a statutory green light. Three controls supply legitimacy. Name Delhi Laws, one failed-standard case (Hamdard), one sub-delegation case (A.K. Roy or Sahni Silk), and one control illustration. Recite <strong>N-L-SUB-PPJ</strong>.</p>`,
        analogy: {
          title: "Config files under a charter — and who may mint another config",
          body: "The parent Act is the charter. Rules are config.yaml. Necessity: charters cannot hard-code every timeout. Constitution: the charter must still state the policy (no empty ‘executive may do whatever’). Sub-delegation: a module that received write-access cannot mint another module’s write-access unless the charter says so — that is delegatus non potest delegare. A named officer is a named key; they cannot photocopy the key for a junior. Parliamentary control is code review; publication is the changelog; judicial review is CI rejecting a config that exceeds the charter, skips a mandatory hook, or passes the baton without authority."
        },
        diagram: {
          type: "vflow",
          title: "20-marker spine — recite in this order",
          steps: [
            "WHY — necessity list + one example",
            "WHAT — general / prospective / norm-creating",
            "LIMIT — essential legislative function (Delhi Laws)",
            "GATE — sub-delegation only with authority (delegatus)",
            "PPJ — parliamentary, procedural, judicial",
            "CLOSE — necessity is not a blank cheque"
          ]
        },
        diagrams: [
          {
            type: "html",
            title: "How delegation and sub-delegation happen — the chain",
            html: `<div class="dl-chain" aria-label="How delegated legislation and sub-delegation happen">
            <div class="dl-stage">
              <span class="who">Step 1 · Who starts it</span>
              <h4>People → Parliament / State Legislature</h4>
              <p>Passes the <em>parent Act</em>. Must keep the <strong>policy</strong> and an <strong>intelligible principle</strong>. This is the essential legislative function. It cannot be given away.</p>
            </div>
            <div class="dl-arrow" aria-hidden="true">↓ charter / rule-making clause</div>
            <div class="dl-stage">
              <span class="who">Step 2 · What the Act says</span>
              <h4>“The Government may, by notification, make rules to carry out this Act”</h4>
              <p>Names the first delegate and the form: rules, regulations, bye-laws, notifications, schemes. Henry VIII extra: power to <em>modify the Act itself</em> — read it tightly (Rajnarain).</p>
            </div>
            <div class="dl-split">
              <div class="dl-stage ok">
                <span class="who">Valid first hop</span>
                <h4>Policy is on the page</h4>
                <p>Bagla / Gwalior Rayon: a standard the court can see. Necessity (time, tech, emergency, local) explains why the hop exists.</p>
              </div>
              <div class="dl-stage no">
                <span class="who">Void first hop</span>
                <h4>Blank cheque</h4>
                <p>Hamdard: “or any other disease” — no standard. Excessive delegation. The clause dies, and often the instrument dies with it.</p>
              </div>
            </div>
            <div class="dl-arrow" aria-hidden="true">↓ the first delegate fills the details</div>
            <div class="dl-stage">
              <span class="who">Step 3 · First delegate (this is DL)</span>
              <h4>Central / State Government, a Board, a University, a Municipality</h4>
              <p>Gazettes a general, prospective instrument. Example: Environment (Protection) Act 1986 → Central Government rules. Example: Motor Vehicles Act → Central Motor Vehicles Rules.</p>
              <p class="ex">Not DL: a licence refused to one driver, a demolition notice to one house. Those are individual orders.</p>
            </div>
            <div class="dl-arrow" aria-hidden="true">↓ may that delegate pass the baton?</div>
            <div class="dl-stage gate">
              <span class="who">Step 4 · Sub-delegation gate · delegatus non potest delegare</span>
              <h4>A delegate cannot further delegate unless the parent authorises it</h4>
              <p>Ask: Did the Act allow a further hop? Did it name a person (that mind must be applied)? Is the second hop legislative (strict) or merely administrative (staffing, forms, inspection — easier)? Has the first delegate kept residual control?</p>
            </div>
            <div class="dl-split">
              <div class="dl-stage ok">
                <span class="who">Allowed second hop</span>
                <h4>Act says “or any officer authorised”</h4>
                <p>The Government may authorise that officer. Filling forms, inspections, serving notices can usually be staffed. Residual control stays with the first delegate.</p>
              </div>
              <div class="dl-stage no">
                <span class="who">Struck second hop</span>
                <h4>Named officer hands the power on</h4>
                <p><strong>A.K. Roy 1986</strong> — consent to prosecute; authorised officer could not pass that consent to a Food Inspector. <strong>Sahni Silk 1994</strong> — Corporation → DG → Regional Director. One hop too many.</p>
              </div>
            </div>
            <div class="dl-arrow" aria-hidden="true">↓ legitimacy — even a valid instrument still faces three controls</div>
            <div class="dl-ppj">
              <div class="dl-stage">
                <span class="who">P · Parliamentary</span>
                <h4>Laying / committees / repeal</h4>
                <p>Simple, negative, or affirmative laying. Laying ≠ validity unless the Act says so.</p>
              </div>
              <div class="dl-stage">
                <span class="who">P · Procedural</span>
                <h4>Publish / consult / Gazette</h4>
                <p>Previous publication where required. Mandatory skip can kill (Govindlal on those facts).</p>
              </div>
              <div class="dl-stage">
                <span class="who">J · Judicial</span>
                <h4>Ultra vires / Art. 14 / baton</h4>
                <p>Parent, Constitution, mala fide, unreasonableness, procedure, unauthorised sub-delegation.</p>
              </div>
            </div>
          </div>`
          },
          {
            type: "compare",
            title: "Do not mix the four boxes",
            headers: ["", "Delegated legislation", "Conditional legislation", "Sub-delegation", "Individual order"],
            rows: [
              ["Who writes the norm?", "Delegate, under a parent", "Legislature already wrote it", "A delegate tries to hand the power on", "One officer, one person"],
              ["What is left to the executive?", "Details, rates, forms, standards inside the policy", "A trigger / a fact (date, area)", "A second hop — only if the parent allows it", "Application of an existing rule to one case"],
              ["Specimen", "EPA rules; MV Rules; municipal bye-laws", "“This Act comes into force on a notified date”; extend the Act to an area (Rajnarain)", "A.K. Roy (consent); Sahni Silk (ESI DG → RD)", "Licence refused; demolition notice"],
              ["Constitutional worry", "Abdication / no intelligible principle (Hamdard)", "Usually small — policy is already on the page", "Abdication twice; named mind not applied", "Natural justice / ultra vires of that order"],
              ["Exam label", "DL / subordinate legislation", "Conditional legislation — not a blank DL", "Delegatus non potest delegare", "Administrative action, not DL"]
            ]
          },
          {
            type: "compare",
            title: "When was delegated law-making actually needed on the facts?",
            headers: ["Case", "Why the parent could not hard-code everything", "What the court did with that need"],
            rows: [
              ["Delhi Laws 1951", "New Part C territories needed a working statute-book at once. Parliament could not rewrite every provincial Act in one session.", "Need accepted. Policy + standard must still stay with the legislature."],
              ["Bagla 1954", "Essential supplies (cotton, food, movement) change week by week. A frozen schedule would starve the control.", "Need accepted. Wide “necessary or expedient” lived because the Act already stated the policy."],
              ["Rajnarain 1954", "A growing town needs a municipal Act extended to a new pocket without a fresh Act each time.", "Trigger (extend) allowed. Rewriting essential features not allowed."],
              ["Hamdard 1960", "The list of diseases in magic-remedy ads needs updating as quackery shifts.", "Need did not save a blank “or any other disease.” No intelligible standard."],
              ["Gwalior Rayon 1974", "Inter-State sales-tax rates and local schedules are too technical for a yearly rewrite of the Central Act.", "Need accepted if an intelligible principle can be read from the Act."],
              ["A.K. Roy 1986", "Food adulteration is local. Prosecutions must be launched by officers on the ground, not by Parliament.", "First hop (authorised officer) is the need. A further hop of the consent power is not."],
              ["Sahni Silk 1994", "ESI recoveries run across regions. The Corporation cannot sit in one room and chase every mill.", "The Act listed who may receive the power. A Regional Director was one hop too many."],
              ["Govindlal 1976", "A market area is local. Traders must be able to read the notification in the paper they actually use.", "Need for local DL accepted. Skipping the named publication killed that notification."],
              ["Krishnamurthy 2006", "Mineral-concession detail (who may quarry, on what terms) is State-level and technical.", "Need does not immunise the rule. Court listed the heads on which subordinate legislation can still fall."]
            ]
          },
          {
            type: "decision",
            title: "Sub-delegation — the baton test",
            q: "May the first delegate pass this power on?",
            yes: "Only if the parent Act authorises it (express or necessarily implied), the named person still applies their own mind, and residual control is not abandoned. Administrative staffing is easier than writing a further general rule.",
            no: "Delegatus non potest delegare. A.K. Roy 1986 / Sahni Silk 1994. The second hop is void. The first instrument may still stand."
          },
          {
            type: "vflow",
            title: "20-marker spine — recite in this order",
            steps: [
              "WHY — necessity list + one example",
              "WHAT — general / prospective / norm-creating",
              "LIMIT — essential legislative function (Delhi Laws)",
              "GATE — sub-delegation only with authority (delegatus)",
              "PPJ — parliamentary, procedural, judicial",
              "CLOSE — necessity is not a blank cheque"
            ]
          }
        ],
        mnemonic: {
          name: "N-L-SUB-PPJ",
          hook: "Necessity · Limit · Sub-delegation · Parliamentary · Procedural · Judicial.",
          recite: "Policy stays with the legislature (Delhi Laws). The baton moves only if the Act says so (A.K. Roy / Sahni Silk). Laying is not always a validity condition. Recite WHY → WHAT → GATE → PPJ."
        },
        cases: [
          { name: "In re Delhi Laws Act", citation: "1951 SCR 747 · AIR 1951 SC 332", point: "7-judge fountain. Delegation of ancillary power, yes; abdication of the essential legislative function, no. Legislature keeps policy + standard." },
          { name: "Harishankar Bagla v. State of M.P.", citation: "AIR 1954 SC 465", point: "Essential Supplies clause (“necessary or expedient”) saved — policy was already in the Act / preamble. Wide words ≠ automatic excess." },
          { name: "Rajnarain Singh v. Chairman, Patna Administration Committee", citation: "AIR 1954 SC 569", point: "Executive may extend an Act to an area (conditional / trigger). It may not modify essential features. Henry VIII read tightly." },
          { name: "Hamdard Dawakhana v. Union of India", citation: "AIR 1960 SC 554", point: "“Or any other disease” — no intelligible standard. Excessive-delegation specimen (also a speech/trade overlay). VERIFY the exact head you attribute." },
          { name: "Gwalior Rayon Silk Mfg. (Wvg.) Co. v. Asst. CST", citation: "AIR 1974 SC 1660", point: "Intelligible-principle language. If the court can read a policy/standard from the Act, the delegation lives." },
          { name: "A.K. Roy v. State of Punjab", citation: "AIR 1986 SC 2160", point: "Sub-delegation. Written consent to prosecute under the food law had to come from the authorised mind. That officer could not pass the consent power to a Food Inspector." },
          { name: "Sahni Silk Mills (P) Ltd. v. ESI Corpn.", citation: "(1994) 5 SCC 346", point: "Sub-delegation. Statute allowed the Corporation to authorise the DG or an officer. DG then authorised Regional Directors — one hop too many. Delegatus." },
          { name: "Govindlal Chhaganlal Patel v. APMC", citation: "AIR 1976 SC 263", point: "Procedural control. “Shall be published” in the named Gujarati paper treated as mandatory on those facts — VERIFY before you generalise." },
          { name: "State of T.N. v. P. Krishnamurthy", citation: "(2006) 4 SCC 517", point: "Modern heads for challenging subordinate legislation (parent, Constitution, mandatory procedure, mala fide, unreasonableness / Art. 14). VERIFY the numbered list." }
        ],
        pyqs: [
          {
            year: "theme",
            section: "C",
            marks: "20",
            q: "What is delegated legislation? Discuss its constitutionality and the controls over it.",
            outline: [
              "Definition + forms vs individual orders (Art. 13 “law”).",
              "Necessity list with one example each (time, tech, emergency, local).",
              "Delhi Laws / intelligible principle / Hamdard as the failed-standard contrast.",
              "Sub-delegation in a short paragraph (delegatus; A.K. Roy or Sahni Silk) — even if the question did not use the word.",
              "Three controls with one illustration each. Close: laying ≠ always validity; necessity is not a blank cheque."
            ]
          },
          {
            year: "theme",
            section: "C",
            marks: "20",
            q: "Explain sub-delegation of legislative power. When is it permissible?",
            outline: [
              "Maxim: delegatus non potest delegare. Why — abdication twice.",
              "Conditions: parent authority (express / necessary implication); named mind; legislative vs administrative hop; residual control.",
              "A.K. Roy 1986 — consent to prosecute cannot be passed down.",
              "Sahni Silk 1994 — Corporation → DG → Regional Director, one hop too many.",
              "Contrast a permitted administrative staffing example (inspection, forms). Close with the baton test."
            ]
          },
          {
            year: "theme",
            section: "B",
            marks: "10",
            q: "Distinguish delegated legislation from conditional legislation. Illustrate.",
            outline: [
              "DL: delegate still writes norms inside a parent policy.",
              "Conditional: legislature has done the law; executive finds a fact / pulls a trigger (date, area).",
              "Rajnarain: extension yes, modification of essential features no.",
              "Do not call every notification “conditional.” Tax rate-fixing inside a cap is usually DL, not a mere trigger."
            ]
          },
          {
            year: "theme",
            section: "B",
            marks: "10",
            q: "What is excessive delegation? How do Indian courts test it?",
            outline: [
              "Abdication of essential legislative function — no policy, no standard.",
              "Hamdard as the specimen; Bagla / Gwalior Rayon as the save.",
              "Henry VIII / Rajnarain on modifying the parent.",
              "Tax and penalty extra caution. Close: the court reads the whole Act, not one scary phrase in isolation."
            ]
          }
        ],
        check: [
          "Can define DL and distinguish it from an individual order and from conditional legislation.",
          "Can draw the chain: parent (policy + standard) → first delegate → optional sub-delegate → PPJ.",
          "Can state the essential-legislative-function limit and name Delhi Laws + Hamdard.",
          "Can recite delegatus non potest delegare and the four baton questions, with A.K. Roy or Sahni Silk.",
          "Can fill the three-control table and knows laying is not automatically a condition of validity.",
          "Can give one necessity example (EPA / MV Rules / epidemic / municipal bye-law) that is not a blank cheque."
        ]
      },
      {
        id: "a-nj",
        seq: 5,
        readAs: "Unit II · natural justice",
        unit: 2,
        yield: "high",
        tags: ["natural justice", "bias", "audi alteram", "legitimate expectation"],
        title: "Natural Justice — bias, audi alteram, reasoned decisions, legitimate expectation",
        summary: "Two classical maxims plus two Indian upgrades. Recite B-H-R-L. Kraipak dropped the administrative / quasi-judicial wall. Exceptions are narrow. Breach usually makes the order quashable.",
        explainer: `<div class="dl-5w" role="list">
          <div role="listitem"><b>Why</b> A person facing civil consequences must not be condemned unheard, or judged by a person with an interest.</div>
          <div role="listitem"><b>What</b> Implied procedural fairness. Two maxims: nemo judex (no bias) and audi alteram partem (hear the other side). Plus reasons, plus legitimate expectation.</div>
          <div role="listitem"><b>How</b> Notice → real hearing → unbiased decision-maker → speaking order. Form is flexible. Substance is not optional when consequences follow.</div>
          <div role="listitem"><b>When</b> Administrative action that affects rights or visits civil consequences (Kraipak). Statutes are read in this light unless clearly excluded.</div>
          <div role="listitem"><b>History</b> English common law. Ridge v. Baldwin 1964 revived NJ for dismissal. Kraipak 1969 applied it to Indian administrative selection. Maneka 1978 made fair procedure constitutional.</div>
        </div>
        <p><strong>1. Nemo judex in causa sua — no one a judge in his own cause (bias).</strong> Types: <em>pecuniary</em> (even a small money interest — <em>Dimes</em> teaching; automatic disqualification); <em>personal / subject-matter</em>; <em>official / policy</em> (harder — a minister may have a policy). Modern test: would a fair-minded observer think there is a real possibility of bias? <em>A.K. Kraipak</em> 1969: a selection-board member was himself in the zone of interest. NJ applies even to administrative action if rights are affected. The old wall — “NJ only for quasi-judicial acts” — fell.</p>
        <p><strong>2. Audi alteram partem — hear the other side.</strong> Notice of the case. A real chance to answer. Sometimes evidence, cross-examination, a lawyer — not always a right to counsel. The hearing must not be a ritual. <em>Ridge v. Baldwin</em> 1964: a Chief Constable dismissed without a hearing; the House of Lords revived NJ. <em>Maneka Gandhi</em> 1978: even a passport impoundment needs fair procedure. A post-decisional hearing is a poor substitute, used only where a prior hearing would defeat the object (and even then the later hearing must be prompt and real — <em>Maneka</em> / <em>Swadeshi Cotton</em> neighbourhood).</p>
        <p><strong>3. Reasoned decisions / speaking orders.</strong> Reasons enable review and discipline the authority. Not every file noting needs a judgment. <em>S.N. Mukherjee v. Union of India</em> (1990): an administrative authority exercising judicial or quasi-judicial functions must record clear reasons, unless the statute expressly or by necessary implication dispenses with them. Reasons need not be as long as a court’s judgment.</p>
        <p><strong>4. Legitimate expectation.</strong> A regular practice or a clear promise can create an expectation of a benefit or a procedure. The authority should not dash it without a hearing or a good reason. It is <em>not</em> a vested right, and it cannot estop a statute. Pick one Takwani illustration you have actually read.</p>
        <p><strong>When NJ is reduced (exceptions — list, then say they are narrow).</strong> General legislative action. Emergency (epidemic, imminent danger) with later review. Confidentiality / national security (courts still peek). Academic evaluation of a script. Large-class policy. Exclusion in a statute is tightly construed.</p>
        <p><strong>Effect of breach.</strong> The order is liable to be quashed. Do not spend the 20-marker on the void / voidable metaphysics unless asked.</p>
        <p><strong>Close.</strong> Recite <strong>B-H-R-L</strong>. If time is short, Kraipak is the one-case landing: NJ for administrative action with civil consequences.</p>`,
        analogy: {
          title: "You cannot be the CI, the submitter, and the silent judge",
          body: "Nemo judex: a reviewer who owns the PR cannot merge it. Audi: you cannot fail a build without showing the logs. Speaking orders: CI must print why it failed. Legitimate expectation: if nightly tests always ran a suite, you do not delete the suite without a note. Emergency: hot-patch first, then hold the postmortem — but you still hold it."
        },
        diagram: { type: "tree", title: "NJ toolkit", root: "Natural justice", branches: ["No bias (nemo judex)", "Hear the other side (audi)", "Reasons / speaking order", "Legitimate expectation"] },
        diagrams: [
          { type: "tree", title: "B-H-R-L toolkit", root: "Natural justice", branches: ["Bias — nemo judex", "Hearing — audi", "Reasons", "Legitimate expectation"] },
          { type: "compare", title: "Bias types — 10-mark compare", headers: ["Type", "Picture", "How strict"], rows: [["Pecuniary", "Decision-maker has a money interest (Dimes)", "Very strict; even a small interest"], ["Personal / subject", "Friendship, enmity, or a stake in the result (Kraipak flavour)", "Real possibility of bias"], ["Official / policy", "Minister applies a published policy", "Harder; policy itself is not bias"]] },
          { type: "vflow", title: "NJ 20-marker spine", steps: ["Two maxims + two upgrades (B-H-R-L)", "Bias types + Kraipak", "Audi components + Ridge / Maneka", "Reasons + LE in four lines", "Exceptions list (narrow)", "Breach → quashable order"] }
        ],
        mnemonic: { name: "B-H-R-L", hook: "Bias · Hearing · Reasons · Legitimate expectation.", recite: "Kraipak: NJ for administrative action with civil consequences. Maneka: fair procedure. Exceptions are narrow. LE is not a property right." },
        cases: [
          { name: "A.K. Kraipak v. Union of India", citation: "(1969) 2 SCC 262", point: "NJ applies to administrative action affecting rights; bias on a selection board vitiated the process." },
          { name: "Ridge v. Baldwin", citation: "[1964] AC 40", point: "Dismissal of a constable without hearing — NJ revival in England; comparative support." },
          { name: "Maneka Gandhi v. Union of India", citation: "(1978) 1 SCC 248", point: "Procedure under Art. 21 must be fair; hearing before civil consequences, with tight exceptions." },
          { name: "Dimes v. Grand Junction Canal", citation: "(1852) 3 HLC 759", point: "Pecuniary bias: a judge with a money interest is disqualified. Teaching ancestor." },
          { name: "S.N. Mukherjee v. Union of India", citation: "(1990) 4 SCC 594", point: "An authority exercising judicial or quasi-judicial functions must record clear reasons, unless the statute dispenses with them." },
          { name: "Swadeshi Cotton Mills v. Union of India", citation: "(1981) 1 SCC 664", point: "Prior hearing is the rule; post-decisional hearing is the exception, and must still be real." }
        ],
        pyqs: [
          { year: "theme", section: "C", marks: "20", q: "Explain the principles of natural justice. Discuss the rule against bias and the right of hearing with cases.", outline: ["Two maxims + reasons + LE as upgrades.", "Bias types + Kraipak.", "Audi components + Maneka / Ridge.", "Exceptions list.", "Effect of breach: quashable order."] },
          { year: "theme", section: "B", marks: "10", q: "Legitimate expectation.", outline: ["Promise or regular practice.", "Hearing or reason before dash.", "Not a vested right; cannot estop a statute.", "One illustration."] }
        ],
        check: ["Can define both classical maxims and the two upgrades.", "Can explain Kraipak in three lines.", "Can list four exceptions without swallowing the doctrine.", "Knows LE is not a property right.", "Can distinguish pecuniary bias from policy bias."]
      },
      {
        id: "a-writs",
        seq: 6,
        readAs: "Unit III · writs",
        unit: 3,
        yield: "high",
        tags: ["writs", "hmpcq", "judicial review", "article 226"],
        title: "Writs — the five (HMPCQ)",
        summary: "Habeas corpus, mandamus, prohibition, certiorari, quo warranto. Art. 32 = SC + fundamental rights. Art. 226 = HC + FRs + any other purpose. Prohibition stops; certiorari quashes. Write the table from memory.",
        explainer: `<div class="dl-5w" role="list">
          <div role="listitem"><b>Why</b> Administrative action needs a fast public-law remedy. Ordinary suits are slow. Writs are the constitutional toolkit.</div>
          <div role="listitem"><b>What</b> Five prerogative writs: Habeas corpus, Mandamus, Prohibition, Certiorari, Quo warranto. Hook: <strong>HMPCQ</strong>.</div>
          <div role="listitem"><b>How</b> Art. 32 → Supreme Court, for fundamental rights (32 is itself an FR). Art. 226 → High Court, for FRs <em>and</em> any other purpose. Art. 136 is special leave, not a sixth writ.</div>
          <div role="listitem"><b>When</b> Detention (H). Public duty sitting idle (M). Quasi-judicial body mid-stream without jurisdiction (P). Same body after the order (C). Usurper of a public office (Q).</div>
          <div role="listitem"><b>History</b> English prerogative writs. India constitutionalised them. 226 is wider than 32. ADM Jabalpur tried to bury habeas; later law refused that burial.</div>
        </div>
        <p><strong>32 vs 226 — two lines.</strong> Art. 32: Supreme Court; fundamental rights only; itself a fundamental right. Art. 226: High Court; FRs <em>and</em> any other legal purpose; may reach outside the State if the cause of action partly arises inside (226(2)). Art. 136: SC special leave over courts and tribunals — residual supervision, not a writ.</p>
        <p><strong>The five — write this table in the hall.</strong></p>
        <ul>
          <li><strong>Habeas corpus</strong> — “produce the body.” Tests legality of detention. Fast. Can reach some private detention. Preventive-detention statutes try to narrow it. <em>ADM Jabalpur</em> is the cautionary tale. <em>Kanu Sanyal</em> (1973): under Art. 32 the Court may hear and decide habeas without physically producing the detenu. Production is procedure, not a condition of jurisdiction.</li>
          <li><strong>Mandamus</strong> — “we command.” A public authority must perform a public duty. No mandamus to enforce a mere private contract, or against a body with no public duty. <em>Praga Tools</em> (1969): a company that is neither statutory nor charged with a public duty does not attract mandamus for a workmen’s dispute. Classical English demand-and-refusal is often relaxed in India when futile. Traditionally cautious against the President / Governor in person — flag that as traditional, not as a modern essay by itself.</li>
          <li><strong>Prohibition</strong> — “stop.” Issued to a judicial / quasi-judicial body <em>while the proceeding is still going</em>, if it acts without or in excess of jurisdiction, or in breach of natural justice (NJ). Prospective.</li>
          <li><strong>Certiorari</strong> — “quash.” Issued <em>after</em> the decision, to bring up the record and quash it. <em>Hari Vishnu Kamath</em> (1955) lists the teaching grounds: want or excess of jurisdiction; breach of natural justice; error of law apparent on the face of the record. Certiorari is supervisory, not an appeal on facts. Indian courts have extended it to some administrative decisions.</li>
          <li><strong>Quo warranto</strong> — “by what authority?” The office must be public, of a substantive character, created by statute or Constitution. The holder must be a usurper without legal authority. Relator need not show a personal injury in the strict sense. Not for a private company post. <em>University of Mysore v. C.D. Govinda Rao</em>: the High Court had issued quo warranto against a Reader’s appointment; the Supreme Court set that aside because the Durham Master’s degree could be treated as equivalent, and courts defer to academic expert opinion on qualifications.</li>
        </ul>
        <p><strong>What “NJ breach” means.</strong> NJ = natural justice. A breach is a failure of procedural fairness: the decision-maker was biased (<em>nemo judex</em>), or the person was not heard (<em>audi alteram partem</em>). After <em>Kraipak</em>, that breach is a ground for prohibition while the case is live, and for certiorari after the order. The order is liable to be quashed.</p>
        <p><strong>Prohibition vs certiorari (the 10-marker).</strong> Same target (judicial / quasi-judicial body). Same grounds (jurisdiction, natural justice). Different timing: prohibition stops a live proceeding; certiorari quashes a finished order. Often both are prayed in the alternative.</p>
        <p><strong>Grounds of review (cross-cut).</strong> Illegality. Irrationality / Wednesbury, and proportionality talk in rights cases. Procedural impropriety. Mala fide. Irrelevant considerations. Indian overlay: Art. 14 anti-arbitrariness. Kraipak: a natural-justice breach is a certiorari flavour.</p>
        <p><strong>Discretionary bars.</strong> 226 is discretionary. Delay / laches. Alternative statutory remedy is a usual self-restraint, not an ouster (Chandra Kumar: 226 cannot be ousted). Disputed facts may send you to a suit. Art. 32 is less polite when an FR is live.</p>
        <p><strong>Close.</strong> Recite <strong>HMPCQ</strong>. 32 = SC + FR. 226 = HC + FR + any other purpose. Prohibition stops. Certiorari quashes.</p>`,
        analogy: {
          title: "Five kernel syscalls against public processes",
          body: "Habeas: show me the process you jailed. Mandamus: execute the public-duty function. Prohibition: stop that quasi-judicial job, you are out of namespace. Certiorari: delete the output file. Quo warranto: paste the credentials for this public role. Art. 32 is SC-only for FR; Art. 226 is the HC’s broader admin toolkit."
        },
        diagram: { type: "compare", title: "HMPCQ cheat sheet", headers: ["Writ", "Against", "Does what"], rows: [["Habeas corpus", "Detainer (State / sometimes private)", "Tests legality of detention"], ["Mandamus", "Public authority with a public duty", "Commands performance"], ["Prohibition", "Inferior judicial/q-j body, mid-stream", "Forbids continuing (stop)"], ["Certiorari", "Same, after decision", "Quashes the record (undo)"], ["Quo warranto", "Usurper of a public office", "Asks: by what authority?"]] },
        diagrams: [
          { type: "compare", title: "HMPCQ cheat sheet", headers: ["Writ", "Against", "Does what", "Timing"], rows: [["Habeas corpus", "Detainer", "Tests detention", "Urgent, any time detention lasts"], ["Mandamus", "Public authority", "Commands a public duty", "After duty is refused / neglected"], ["Prohibition", "Q-j body", "Stops the proceeding", "Before the order"], ["Certiorari", "Q-j / some admin bodies", "Quashes the order", "After the order"], ["Quo warranto", "Holder of public office", "By what warrant?", "While the office is held"]] },
          { type: "compare", title: "Art. 32 vs Art. 226", headers: ["", "Art. 32", "Art. 226"], rows: [["Court", "Supreme Court", "High Court"], ["For what", "Fundamental rights only", "FRs and any other purpose"], ["Nature", "Itself a fundamental right", "Constitutional remedy, discretionary"], ["Width", "Narrower subject, higher court", "Wider subject"]] },
          { type: "vflow", title: "Writs 20-marker spine", steps: ["32 vs 226 vs 136", "HMPCQ table", "Certiorari vs prohibition", "Grounds: illegality, irrationality, NJ, mala fide, Art. 14", "Discretion: delay, alternative remedy", "Close: 226 cannot be ousted"] }
        ],
        mnemonic: { name: "HMPCQ", hook: "Habeas · Mandamus · Prohibition · Certiorari · Quo warranto.", recite: "32 = SC + FR. 226 = HC + FR + any other purpose. Prohibition stops; certiorari quashes. Mandamus needs a public duty." },
        cases: [
          { name: "Arts. 32 and 226", citation: "Constitution", point: "The jurisdictional sockets. 226 is wider." },
          { name: "ADM Jabalpur v. Shivkant Shukla", citation: "(1976) 4 SCC 362", point: "Habeas during Emergency — negative illustration. Later law refuses that result." },
          { name: "A.K. Kraipak v. Union of India", citation: "(1969) 2 SCC 262", point: "A natural-justice breach is a certiorari ground. Administrative action with civil consequences." },
          { name: "Hari Vishnu Kamath v. Syed Ahmad Ishaque", citation: "AIR 1955 SC 233", point: "Certiorari: jurisdiction, natural justice, error of law apparent on the face. Supervisory, not an appeal on facts." },
          { name: "University of Mysore v. C.D. Govinda Rao", citation: "AIR 1965 SC 491", point: "Quo warranto needs a public office and a usurper. On these facts the Reader’s appointment stood; academic equivalence was for the Board." },
          { name: "Praga Tools Corporation v. C.A. Imanual", citation: "AIR 1969 SC 1306", point: "Mandamus needs a public or statutory duty. A non-statutory company with no public duty does not attract it." },
          { name: "Kanu Sanyal v. District Magistrate, Darjeeling", citation: "(1973) 2 SCC 674", point: "Art. 32 habeas may be heard without producing the detenu in person. Production is not a jurisdictional condition." }
        ],
        pyqs: [
          { year: "theme", section: "C", marks: "20", q: "Discuss the writ jurisdiction of the High Courts. Distinguish certiorari and prohibition.", outline: ["Art. 226 vs 32.", "HMPCQ table.", "Certiorari vs prohibition: timing, purpose, overlapping prayers.", "Discretion: delay, alternative remedy.", "One ground-of-review paragraph."] },
          { year: "theme", section: "B", marks: "10", q: "Write a note on mandamus / habeas corpus / quo warranto.", outline: ["When it lies.", "Against whom.", "One limit (public duty / detention / public office).", "One case name you can actually describe."] }
        ],
        check: ["Can write the HMPCQ table from memory.", "Can distinguish Art. 32 from Art. 226 in two lines.", "Can distinguish certiorari from prohibition.", "Knows mandamus needs a public duty.", "Knows quo warranto needs a public office, not a private post."]
      },
      {
        id: "a-pil",
        seq: 7,
        readAs: "Unit III · PIL",
        unit: 3,
        yield: "high",
        tags: ["pil", "locus standi", "epistolary"],
        title: "Public Interest Litigation",
        summary: "PIL loosened standing so voiceless victims could reach the court. Tools: letter petition, commissions, continuing mandamus. Second half is mandatory: misuse, bona fides, and separation of powers. Recite L-E-C-M.",
        explainer: `<div class="dl-5w" role="list">
          <div role="listitem"><b>Why</b> Classical standing — only the injured right-holder may sue — cannot see under-trials, bonded labour, or a poisoned river.</div>
          <div role="listitem"><b>What</b> A public-spirited petitioner, or the court itself, agitates a public wrong. The respondent is almost always a public authority that failed its duty.</div>
          <div role="listitem"><b>How</b> Arts. 32 and 226. Liberal locus. Epistolary petition (a letter). Non-adversarial fact-finding. Continuing mandamus. Art. 21 is the favourite engine.</div>
          <div role="listitem"><b>When</b> Public injury + victims who cannot sue. Not a private fight in a public costume. Not a service-promotion quarrel.</div>
          <div role="listitem"><b>History</b> Late 1970s–80s: Hussainara, S.P. Gupta, Bandhua. Then environment (Mehta), livelihood (Olga Tellis), guidelines (Vishaka). 2010 Chaufal: filter the fakes.</div>
        </div>
        <p><strong>Definition.</strong> PIL is the technique by which a person, acting bona fide for a public injury, or the court suo motu, moves the constitutional court for people who cannot move it themselves. It is administrative law because the usual wrong is administrative failure.</p>
        <p><strong>Doctrinal moves (L-E-C-M).</strong></p>
        <ul>
          <li><strong>Locus loosened.</strong> <em>S.P. Gupta</em> 1981: for public injury, a member of the public may have standing. Later cases tightened this. Use the standing slice; Gupta is also a judges-transfer case — keep that slice off this paragraph.</li>
          <li><strong>Epistolary jurisdiction.</strong> A letter can be treated as a writ petition. <em>Bandhua Mukti Morcha</em> 1984 is the bonded-labour picture.</li>
          <li><strong>Continuing mandamus.</strong> The court keeps the case alive to monitor compliance. <em>Vineet Narain</em> (judgment 18 December 1997; (1998) 1 SCC 226): Jain-diary hawala. CBI and revenue agencies had not investigated. The Court monitored the investigation until a chargesheet, and issued directions to insulate CBI / CVC.</li>
          <li><strong>Misuse filter.</strong> <em>State of Uttaranchal v. Balwant Singh Chaufal</em> (2010) 3 SCC 402: courts must check bona fides, insist on material facts, and may impose costs on camouflaged PILs. Quote any numbered guideline only from the judgment.</li>
        </ul>
        <p><strong>Illustrations — pick two you can actually describe.</strong></p>
        <ul>
          <li><em>Hussainara Khatoon</em> 1979 — under-trial prisoners; speedy trial as Art. 21.</li>
          <li><em>Bandhua Mukti Morcha</em> 1984 — bonded labour; letter petition; Arts. 21 and 23.</li>
          <li><em>Olga Tellis</em> 1985 — pavement dwellers; livelihood as Art. 21 neighbourhood.</li>
          <li><em>M.C. Mehta</em> lines — environment; absolute liability in the Oleum leak; continuing monitoring of pollution.</li>
          <li><em>Vishaka</em> 1997 — workplace harassment guidelines in a statutory vacuum.</li>
        </ul>
        <p><strong>Limits / misuse — mandatory second half.</strong> The court is not a second government. PIL is not for private disputes, service promotions, or corporate wars. Courts can order the State to perform a legal duty. They should not design budgets and scientific policy as a first-choice legislature. Delay and unimplementable orders kill the tool.</p>
        <p><strong>Close.</strong> PIL makes administrative law usable by people who will never file a certified-copy writ. It does not skip duty, NJ, or statute. Recite <strong>L-E-C-M</strong>.</p>`,
        analogy: {
          title: "Paging SRE on behalf of users who cannot open tickets",
          body: "Ordinary locus: only the ticket owner may page. PIL lets a bystander page when the outage is public and the users are locked out. Epistolary jurisdiction is a letter treated as a ticket. Continuing mandamus is a standing incident channel until the duty is done. Misuse is paging production for a promotion or a headline — the court now asks for bona fides."
        },
        diagram: { type: "flow", title: "PIL as a review path", steps: ["Public injury + voiceless victims", "Liberal standing / letter petition", "Court fact-finding", "Orders against admin (often continuing)", "Watch for bona fides / SOP limits"] },
        diagrams: [
          { type: "vflow", title: "PIL path", steps: ["Public injury + voiceless victims", "Standing / letter (Gupta, Bandhua)", "Fact-finding: commission, amicus", "Order, often continuing mandamus", "Filter: bona fides (Chaufal)", "SOP: duty yes, budget-writing no"] },
          { type: "compare", title: "Ordinary writ vs PIL", headers: ["", "Ordinary writ", "PIL"], rows: [["Who moves", "Person aggrieved", "Public-spirited person / suo motu"], ["Injury", "Personal legal right", "Public wrong; victims unheard"], ["Procedure", "Adversarial", "Often inquisitorial; commissions"], ["Risk", "Access denied to the poor", "Publicity, collusion, court-as-government"]] }
        ],
        mnemonic: { name: "L-E-C-M", hook: "Locus loosened · Epistolary · Continuing mandamus · Misuse filter.", recite: "S.P. Gupta for standing. Bandhua for the letter. Vineet Narain for continuing mandamus. Chaufal for the filter. Art. 21 is the engine." },
        cases: [
          { name: "S.P. Gupta v. Union of India", citation: "1981 Supp SCC 87", point: "Liberal standing for public injury. Use the standing slice only." },
          { name: "Hussainara Khatoon v. State of Bihar", citation: "AIR 1979 SC 1360; (1980) 1 SCC 81", point: "Under-trials; speedy trial as part of Art. 21. Early PIL picture. Release on personal bond." },
          { name: "Bandhua Mukti Morcha v. Union of India", citation: "(1984) 3 SCC 161", point: "Bonded labour. Letter treated as a petition. Arts. 21 and 23." },
          { name: "Olga Tellis v. Bombay Municipal Corporation", citation: "(1985) 3 SCC 545", point: "Pavement dwellers. Livelihood as Art. 21 neighbourhood. No right to encroach; procedure still matters." },
          { name: "M.C. Mehta v. Union of India", citation: "(1987) 1 SCC 395 — Oleum leak", point: "Absolute liability of a hazardous enterprise. Rylands exceptions do not apply. Name this order, not a later Ganga matter." },
          { name: "Vineet Narain v. Union of India", citation: "(1998) 1 SCC 226", point: "Continuing mandamus. Court monitored CBI investigation of the Jain diaries until chargesheet." },
          { name: "Vishaka v. State of Rajasthan", citation: "(1997) 6 SCC 241", point: "Guidelines in a statutory vacuum. PIL + Art. 21 + CEDAW." },
          { name: "State of Uttaranchal v. Balwant Singh Chaufal", citation: "(2010) 3 SCC 402", point: "Filter frivolous PILs. Quote guidelines only from the judgment." }
        ],
        pyqs: [
          { year: "theme", section: "C", marks: "20", q: "What is public interest litigation? Discuss its contribution and the dangers of its misuse.", outline: ["From personal locus to public injury.", "Tools: letter, commission, continuing mandamus.", "Two illustrations with facts.", "Misuse + bona fides + SOP.", "Close: admin-law remedy, not a fourth organ."] }
        ],
        check: ["Can define PIL without saying ‘anyone can file anything’.", "Can name standing + epistolary + continuing mandamus.", "Can describe two illustrations (parties, issue, who won).", "Can state one misuse control.", "Knows Art. 32/226 are the sockets."]
      },
      {
        id: "a-lokpal",
        seq: 8,
        readAs: "Unit III · Lokpal & UP Lokayukta",
        unit: 3,
        yield: "high",
        tags: ["lokpal", "lokayukta", "up", "ombudsman", "establishment"],
        title: "Lokpal and UP Lokayukta — establishment, structure, jurisdiction",
        summary: "Ombudsman at the Centre (2013 Act) and in Uttar Pradesh (1975 Act). Recite the establishment rail from the Swedish idea to the first Lokpal in 2019. Lokpal is not a court, not CBI, and not CAT. Inquiry is not a conviction.",
        youtube: [
          { title: "Lokpal Act 2013 skeleton", search: "Lokpal and Lokayuktas Act 2013 jurisdiction inquiry prosecution" },
          { title: "UP Lokayukta", search: "Uttar Pradesh Lokayukta Act 1975" },
          { title: "Ombudsman vs writ vs CAT", search: "Lokpal vs Lokayukta vs CBI India" }
        ],
        explainer: `<div class="dl-5w" role="list">
          <div role="listitem"><b>Why</b> Corruption and maladministration often never reach a writ court. The citizen needs an independent door that can inquire, not only a lawsuit.</div>
          <div role="listitem"><b>What</b> An ombudsman: a high independent office that receives complaints against public functionaries, inquires, and recommends or triggers prosecution. Lokpal = Union. Lokayukta = State. In this paper: UP.</div>
          <div role="listitem"><b>How</b> Complaint → preliminary inquiry → investigation → prosecution sanction / report. Lokpal has inquiry and prosecution wings. It does not itself send a person to jail. The criminal court does.</div>
          <div role="listitem"><b>When</b> Allegations of corruption (Prevention of Corruption Act flavour) against persons the Act covers — including the PM with safeguards. UP: specified public servants under the 1975 Act. Quote the Act; do not guess CM coverage.</div>
          <div role="listitem"><b>History</b> Sweden 1809. India: 1st ARC 1966. Maharashtra Lokayukta 1971. UP 1975. Lokpal Bills from 1968 kept lapsing. 2011 agitation. Act 2013. First Lokpal March 2019.</div>
        </div>
        <p><strong>What an ombudsman is.</strong> An independent high official who receives grievances of maladministration or corruption against public functionaries, investigates, and recommends — or, in the Indian statutes, triggers prosecution machinery. It is administrative law because it is a <em>non-writ</em> control of the executive. Cousin of CAG and the vigilance commission. Not a substitute High Court. Not a criminal court.</p>
        <p><strong>Establishment — write this rail. Examiners ask “trace the establishment.”</strong></p>
        <ul class="dl-cond">
          <li><b>1809 · Sweden.</b> The modern ombudsman idea: a parliamentary officer who watches the administration.</li>
          <li><b>1966 · First Administrative Reforms Commission (India).</b> Recommended a Lokpal at the Centre and Lokayuktas in the States. This is the Indian policy birth.</li>
          <li><b>1968 onwards · Lokpal Bills.</b> A Central Bill was introduced in 1968. Later Bills lapsed with the Lok Sabha. Recite “from 1968, several Bills failed,” not a guessed list of every year.</li>
          <li><b>1971 · Maharashtra.</b> First State Lokayukta in India. Teaching contrast only. CCS wants <em>UP</em> law, not Maharashtra law as if it were UP.</li>
          <li><b>1975 · Uttar Pradesh.</b> Uttar Pradesh Lokayukta and Up-Lokayuktas Act, 1975 (U.P. Act 42 of 1975), as amended. Presidential assent 7 September 1975. This is the State statute for a Meerut paper.</li>
          <li><b>2011 · Public agitation.</b> The India Against Corruption / Jan Lokpal movement put the stalled Central law back on the street. Describe as history, not as a campaign speech.</li>
          <li><b>2013–14 · The Act.</b> Lokpal and Lokayuktas Act, 2013 (Act 1 of 2014). Presidential assent 1 January 2014. In force 16 January 2014 (S.O. 119(E)). Section 63: every State shall establish a Lokayukta, if it has none, within one year of commencement.</li>
          <li><b>2019 · First Lokpal.</b> Justice Pinaki Chandra Ghose appointed Chairperson on 19 March 2019; he assumed charge on 23 March 2019. Until then the office existed on paper more than in a chair. That gap is the critique.</li>
        </ul>
        <p><strong>Lokpal and Lokayuktas Act, 2013 — hall skeleton. Quote India Code when polishing. Do not memorise a number you have not verified.</strong></p>
        <ul>
          <li><strong>Composition (s. 3).</strong> Chairperson + not more than eight Members. Fifty per cent of the Members shall be Judicial Members. Not less than fifty per cent of the Members shall be from SC / ST / OBC / minorities / women. Chairperson: a person who is or has been CJI or an SC judge, or an eminent person who meets the non-judicial eligibility in s. 3(3)(b).</li>
          <li><strong>Selection committee (s. 4).</strong> Prime Minister (Chairperson), Speaker of the Lok Sabha, Leader of Opposition in the Lok Sabha, Chief Justice of India or an SC judge nominated by the CJI, and one eminent jurist. A vacancy in the committee does not by itself invalidate an appointment (s. 4(2)). Political capture of this committee is the critique paragraph. <em>Common Cause</em> (2017) 7 SCC 158: a truncated committee, with no Leader of Opposition then recognised, could still recommend.</li>
          <li><strong>Jurisdiction (s. 14).</strong> Prime Minister; Union ministers; MPs; Group A–D Union public servants as the section lists; certain bodies financed or controlled by the Centre; certain societies / trusts. PM coverage is real, and it is safeguarded: no inquiry on international relations, external and internal security, public order, atomic energy and space; a full bench must consider the complaint and at least two-thirds of the Members must approve; the inquiry is in camera. Do not write “PM is outside Lokpal.” Do not write “PM is covered like a clerk.” Write: <em>covered, with safeguards</em>.</li>
          <li><strong>Two wings (ss. 11–12).</strong> Inquiry Wing, headed by the Director of Inquiry. Prosecution Wing, headed by the Director of Prosecution. Complaint of corruption → preliminary inquiry → investigation → prosecution in the Special Court.</li>
          <li><strong>CBI (s. 25).</strong> In matters referred by Lokpal, Lokpal has superintendence over, and may give directions to, the Delhi Special Police Establishment (CBI). It shall not direct the agency to dispose of a case in a particular manner. Lokpal is not “the CBI with a new name.”</li>
          <li><strong>Time-frames (s. 20).</strong> Preliminary inquiry: ordinarily 90 days, extendable by 90 days for recorded reasons. Investigation: 6 months, extendable by up to 6 months at a time for recorded reasons.</li>
        </ul>
        <p><strong>Uttar Pradesh Lokayukta.</strong> CCS is a Meerut paper. Name the 1975 Act. The Lokayukta investigates grievances and allegations against Ministers (other than the Chief Minister), legislators, and other listed public servants. Section 2(g) defines “minister” as a member of the Council of Ministers <em>other than the Chief Minister</em>. Do not copy the Central Act and write that the UP CM is covered. Inquiry. Under s. 12 the Lokayukta reports findings and recommendations to the competent authority. If the action taken is not satisfactory, a special report may go to the Governor, and is laid before the Legislature. Recommendation, not a decree. Not a criminal court. Different from Lokpal: State cadre, State statute, recommendatory flavour. Appointment politics are critique, not definition.</p>
        <p><strong>How a complaint actually moves (draw this).</strong> Citizen files → Lokpal / Lokayukta screens (filters against mischievous complaints) → preliminary inquiry → if a prima facie case, investigation (CBI or the agency the Act names, in a Lokpal-referred case) → prosecution sanction / chargesheet in the competent court → trial. The ombudsman opens the door. The court decides guilt.</p>
        <p><strong>Three doors, three jobs — write this table.</strong></p>
        <ul>
          <li><strong>Writ 226/32:</strong> legality of administrative action. Binding order. Person aggrieved / PIL.</li>
          <li><strong>Lokpal / Lokayukta:</strong> corruption inquiry. Prosecution trigger or recommendation. Complaint under the Act.</li>
          <li><strong>CAT:</strong> service dispute. Binding service order, then 226/32. Employee, as the 1985 Act says.</li>
        </ul>
        <p><strong>Also distinguish CBI.</strong> CBI is an investigating police agency. Lokpal is a statutory ombudsman that may superintend CBI in referred cases. Lokpal is not “the CBI with a new name.”</p>
        <p><strong>Critique (short, then stop).</strong> Decades of lapsed Bills. First Lokpal only in 2019. Delay in appointments. Thin resources. Political selection. Overlap with vigilance and CBI. Risk of becoming a press office. Still: an extra door for the citizen who will not file a 226 petition.</p>
        <p><strong>Close / 10- or 20-marker.</strong> Ombudsman idea. Establishment rail (1966 → 1975 UP → 2013 Act → 2019 chair). 2013 skeleton. UP 1975 in four honest lines. Compare writs, CAT, CBI. One critique. Recite <strong>O-C-S-E</strong>: Ombudsman · Central 2013 · State UP 1975 · Establishment rail.</p>`,
        analogy: {
          title: "Independent integrity on-call, not a court thread",
          body: "Writs are public lawsuits. Lokpal is a separate on-call rotation that takes corruption pages, runs an inquiry, and can attach the CBI/prosecution plugin. It cannot replace the criminal court or the High Court. UP Lokayukta is the State rotator; Lokpal is the national one. If the appointment pipeline is empty, the rota is fiction — that is the critique. The 2013 Act built the office; 2019 put a person in the chair."
        },
        diagram: { type: "vflow", title: "Complaint path", steps: ["Complaint under the Act", "Preliminary inquiry", "Investigation (CBI superintendence if Lokpal-referred)", "Prosecution in the competent court", "Criminal court decides guilt"] },
        diagrams: [
          { type: "html", title: "How Lokpal is established and how a complaint moves", html: `<div class="dl-chain" aria-label="Lokpal establishment and complaint path">
            <div class="dl-stage"><span class="who">Establishment · policy</span><h4>1966 · First ARC recommends Lokpal + Lokayuktas</h4><p>Indian birth of the ombudsman idea. Sweden 1809 is the ancestor. Bills from 1968 keep lapsing.</p></div>
            <div class="dl-arrow" aria-hidden="true">↓ States move first</div>
            <div class="dl-split">
              <div class="dl-stage ok"><span class="who">1971 · Maharashtra</span><h4>First State Lokayukta</h4><p>Teaching contrast only. Do not recite Maharashtra as UP law.</p></div>
              <div class="dl-stage ok"><span class="who">1975 · Uttar Pradesh</span><h4>UP Lokayukta Act</h4><p>U.P. Act 42 of 1975. CM is outside “minister” in s. 2(g). Report under s. 12, not a jail sentence.</p></div>
            </div>
            <div class="dl-arrow" aria-hidden="true">↓ Centre finally legislates</div>
            <div class="dl-stage"><span class="who">2013–14 · Parliament</span><h4>Lokpal and Lokayuktas Act</h4><p>Assent 1 Jan 2014. In force 16 Jan 2014. Chairperson + up to 8 Members. Selection committee. PM with safeguards. Inquiry wing. Prosecution wing. s. 63: States to set up Lokayuktas.</p></div>
            <div class="dl-arrow" aria-hidden="true">↓ office on paper, chair still empty</div>
            <div class="dl-stage gate"><span class="who">2019 · First Lokpal</span><h4>Justice Pinaki Chandra Ghose</h4><p>The chair is filled. The gap 2014–2019 is the critique: a statute without a sitting office is not yet a control.</p></div>
            <div class="dl-arrow" aria-hidden="true">↓ a complaint today</div>
            <div class="dl-ppj">
              <div class="dl-stage"><span class="who">1 · Screen</span><h4>Complaint</h4><p>Under the Act. Filters against mischief.</p></div>
              <div class="dl-stage"><span class="who">2 · Inquire</span><h4>Preliminary inquiry → investigation</h4><p>Inquiry wing. CBI superintendence if Lokpal refers.</p></div>
              <div class="dl-stage"><span class="who">3 · Court</span><h4>Prosecution</h4><p>Lokpal does not jail. The criminal court decides.</p></div>
            </div>
          </div>` },
          { type: "compare", title: "Three controls, three jobs — plus CBI", headers: ["", "Writ 226/32", "Lokpal / Lokayukta", "CAT", "CBI"], rows: [["Job", "Legality of admin action", "Corruption inquiry", "Service disputes", "Police investigation"], ["Output", "Binding order", "Inquiry + prosecution trigger / recommendation", "Binding service order (then 226)", "Chargesheet / investigation"], ["Who", "Aggrieved / PIL", "Complaint under the Act", "Employee", "FIR / court / Lokpal referral"], ["Is it a court?", "The court itself", "No", "Tribunal, not a civil court of general jurisdiction", "No"]] },
          { type: "vflow", title: "Establishment rail — recite years", steps: ["1809 Sweden — ombudsman idea", "1966 First ARC — Lokpal + Lokayukta", "1968+ Bills lapse", "1971 Maharashtra first State · 1975 UP Act", "2011 agitation · 2013 Act", "2019 first Lokpal sits"] }
        ],
        mnemonic: { name: "O-C-S-E", hook: "Ombudsman · Central Lokpal 2013 · State UP 1975 · Establishment rail.", recite: "Not a court. PM covered with s. 14 safeguards. Chairperson + up to 8 Members. First ARC 1966. Assent 1 Jan 2014. First Lokpal March 2019. UP Act 1975: CM is outside s. 2(g)." },
        cases: [
          { name: "Lokpal and Lokayuktas Act, 2013", citation: "Act 1 of 2014 · India Code", point: "Central statute: s. 3 composition, s. 4 selection, s. 14 jurisdiction including PM with safeguards, ss. 11–12 wings, s. 25 CBI superintendence, s. 63 State Lokayuktas." },
          { name: "U.P. Lokayukta statute", citation: "U.P. Act 42 of 1975, as amended", point: "State ombudsman for the CCS student. CM is outside the s. 2(g) definition of minister. s. 12 report is a recommendation." },
          { name: "First Administrative Reforms Commission (1966)", citation: "ARC report — Lokpal / Lokayukta recommendation", point: "Indian policy birth. Recommended a Central Lokpal and State Lokayuktas." },
          { name: "Common Cause v. Union of India (Lokpal appointment)", citation: "(2017) 7 SCC 158", point: "A truncated Selection Committee, with no Leader of Opposition then recognised, could still recommend Lokpal appointments under s. 4." }
        ],
        pyqs: [
          { year: "theme", section: "C", marks: "20", q: "Trace the establishment of Lokpal in India. Discuss its composition, jurisdiction, and powers.", outline: ["Ombudsman idea + 1966 ARC.", "Bills from 1968; 2011 agitation; assent 1 Jan 2014; first Lokpal March 2019.", "s. 3: Chairperson + up to 8 Members; half judicial; half SC/ST/OBC/minorities/women.", "s. 14: PM with safeguards, ministers, MPs, public servants.", "Inquiry / prosecution / s. 25 CBI. Close: not a court."] },
          { year: "theme", section: "B", marks: "10", q: "Lokpal and Lokayukta as instruments of administrative control.", outline: ["Ombudsman idea.", "2013 Act skeleton.", "UP 1975: CM outside s. 2(g); s. 12 recommendation.", "Compare writs, CAT, CBI.", "One critique: empty chair, 2014–2019."] },
          { year: "theme", section: "B", marks: "10", q: "Distinguish Lokpal from Lokayukta.", outline: ["Centre vs State.", "2013 Act vs UP 1975 Act.", "Jurisdiction and PM/CM coverage — quote, don’t guess.", "Prosecution-trigger vs recommendatory flavour.", "Both are non-writ controls; neither is a High Court."] }
        ],
        check: ["Can define ombudsman without calling it a High Court.", "Can recite the establishment rail: 1966 ARC, 1975 UP, assent 1 Jan 2014, first Lokpal March 2019.", "Can sketch the 2013 Act: s. 3 composition, s. 4 selection, s. 14 PM safeguards, two wings, s. 25 CBI.", "Can say PM is covered with safeguards.", "Can distinguish Lokpal from writs, CAT, and CBI.", "Can say UP has a 1975 statute and that the CM is outside s. 2(g)."]
      },
      {
        id: "a-tribunals",
        seq: 9,
        readAs: "Unit III · tribunals / CAT",
        unit: 3,
        yield: "high",
        tags: ["tribunals", "cat", "323a", "l chandra kumar"],
        title: "Administrative Tribunals and CAT",
        summary: "Tribunals are specialised first-instance justice under Arts. 323A/323B. CAT (1985) hears Union service matters. Sampath Kumar upheld the scheme. L. Chandra Kumar restored 226/32 as a basic feature. Path: tribunal → High Court → SC.",
        explainer: `<div class="dl-5w" role="list">
          <div role="listitem"><b>Why</b> Service, tax, and similar disputes drown ordinary courts and need domain literacy. The department cannot be the last judge of its own order.</div>
          <div role="listitem"><b>What</b> A tribunal is a specialised adjudicatory body, not an ordinary civil court, usually with judicial + expert members. CAT = Central Administrative Tribunal for Union service matters.</div>
          <div role="listitem"><b>How</b> Art. 323A (services) and 323B (other listed fields), 42nd Amendment 1976. Administrative Tribunals Act 1985 builds CAT. Procedure is simpler than CPC, with limitation, review, and contempt as the Act provides.</div>
          <div role="listitem"><b>When</b> Covered service disputes: recruitment, conditions of service, disciplinary orders, as defined in the Act. Not corruption (that is Lokpal). Not a general civil suit.</div>
          <div role="listitem"><b>History</b> 1976 sockets. 1985 CAT. 1987 Sampath Kumar upholds with conditions. 1997 Chandra Kumar: 226/227/32 cannot be ousted. Tribunal first, then High Court.</div>
        </div>
        <p><strong>Why tribunals.</strong> Volume. Expertise. Speed. The department is the respondent, so the department cannot be the last word. Ordinary civil courts are slow. A tribunal is still a court-substitute, so it must look independent — not like the secretary’s other desk.</p>
        <p><strong>Constitutional sockets.</strong> <strong>Art. 323A</strong> (42nd Amendment, 1976): Parliament may provide administrative tribunals for Union/State service matters; a law may exclude other courts except the Supreme Court. <strong>Art. 323B</strong>: legislatures may create tribunals for listed other fields (tax, foreign exchange, industrial, land, elections, etc.) with similar exclusion clauses. Those exclusion clauses are the fight.</p>
        <p><strong>CAT, 1985.</strong> The Administrative Tribunals Act created CAT and enabled State Administrative Tribunals. Principal bench New Delhi, plus other benches. Jurisdiction: service matters of Union civil posts and other notified services — recruitment, conditions of service, disciplinary orders, as defined in the Act. Quote the definition from the Act if asked.</p>
        <p><strong>The review fight — write in chronology.</strong></p>
        <ul>
          <li><strong>1987 · S.P. Sampath Kumar.</strong> CAT upheld as an effective substitute mechanism, with conditions (independence, real remedy). High Court ouster still in play.</li>
          <li><strong>1997 · L. Chandra Kumar.</strong> The case you must know cold. Judicial review under Arts. 226/227 and 32 is a <strong>basic feature</strong>. A 323A/323B law cannot oust it. Tribunals are courts of first instance. Path: tribunal → High Court → Supreme Court. A direct jump to SC as a substitute for the HC was rejected.</li>
          <li><strong>Later extras.</strong> <em>R. Gandhi / Madras Bar Association</em> lines on tribunal appointments and independence (judicial majority, appointment process). Useful in a 20-marker on tribunalisation. <strong>VERIFY</strong> before you name a year.</li>
        </ul>
        <p><strong>Three “why not” sentences.</strong> Why not just the department? Because the department is the respondent. Why not just the civil court? Volume and expertise. Why still the High Court? Chandra Kumar: a statutory tribunal cannot be the last word on the Constitution.</p>
        <p><strong>Not Lokpal. Not a civil court of general jurisdiction. Not a criminal court.</strong> CAT can declare a service order illegal. It does not inquire into corruption as an ombudsman.</p>
        <p><strong>Close.</strong> Recite <strong>323A-CAT-LCK</strong>. Tribunal first. High Court stays.</p>`,
        analogy: {
          title: "Specialised queue, not a fork that kills the kernel",
          body: "CAT is a dedicated queue for Union service tickets. Art. 323A tried to make that queue the only queue. Chandra Kumar: you may require the specialised queue first, but you cannot uninstall 226/227. If the operators are appointed by the respondent department, independence fails."
        },
        diagram: { type: "vflow", title: "Service dispute path after Chandra Kumar", steps: ["Departmental order", "CAT (first instance for covered services)", "High Court Art. 226/227", "Supreme Court (136/32 as may lie)"] },
        diagrams: [
          { type: "vflow", title: "Service dispute path after Chandra Kumar", steps: ["Departmental order", "CAT first", "High Court 226/227", "Supreme Court"] },
          { type: "compare", title: "CAT vs Lokpal vs civil court", headers: ["", "CAT", "Lokpal", "Civil court"], rows: [["Hears", "Covered service disputes", "Corruption complaints", "General civil causes"], ["Law", "AT Act 1985 + 323A", "Lokpal Act 2013", "CPC"], ["After the order", "HC 226/227 (LCK)", "Criminal court tries guilt", "Appeal as CPC provides"]] },
          { type: "vflow", title: "Chronology you must write", steps: ["1976 · 323A / 323B", "1985 · CAT", "1987 · Sampath Kumar", "1997 · L. Chandra Kumar — 226 stays"] }
        ],
        mnemonic: { name: "323A-CAT-LCK", hook: "Art. 323A · CAT 1985 · L. Chandra Kumar restores 226.", recite: "Tribunal first, High Court always available as basic-feature review. Not Lokpal. Not a civil court of general jurisdiction." },
        cases: [
          { name: "L. Chandra Kumar v. Union of India", citation: "(1997) 3 SCC 261", point: "Judicial review under Arts. 226/227 and 32 is a basic feature; tribunal laws cannot oust it. Tribunals are courts of first instance." },
          { name: "S.P. Sampath Kumar v. Union of India", citation: "(1987) 1 SCC 124", point: "Early upholding of CAT as a substitute mechanism — later recalibrated by Chandra Kumar on the ouster point." },
          { name: "Administrative Tribunals Act, 1985", citation: "CAT jurisdiction / benches", point: "Quote service-matter definitions from the Act." }
        ],
        pyqs: [
          { year: "theme", section: "C", marks: "20", q: "Discuss the constitutional position of administrative tribunals with special reference to CAT and L. Chandra Kumar.", outline: ["Why tribunals.", "Arts. 323A/323B + 1985 Act / CAT.", "Sampath Kumar then Chandra Kumar (basic feature; no ouster of 226).", "Path: tribunal → HC → SC.", "Independence extras in four lines."] }
        ],
        check: ["Can state what CAT hears.", "Can recite Chandra Kumar in four lines.", "Knows 323A exclusion clauses lost against 226 as a basic feature.", "Does not confuse CAT with Lokpal or with a civil court of general jurisdiction.", "Can write the path: department → CAT → HC → SC."]
      }
    ]
  };
})(window);
