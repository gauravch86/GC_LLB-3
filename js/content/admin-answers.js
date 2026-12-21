/* Sharp 10- and 20-marker hall answers for K-3003. Original teaching prose. */
(function (g) {
  g.LLB = g.LLB || {};
  g.LLB.adminAnswers = {
    "a-intro": [
      {
        marks: "20",
        time: "25–30 min",
        q: "Define administrative law. Discuss its nature, scope, and the reasons for its growth.",
        diagram: { type: "vflow", title: "Write in this order", steps: ["Definition: law of control", "Nature: public, uncodified", "Growth: welfare-State list", "Scope: eight-topic map", "France vs India", "Close: discretion needs a cage"] },
        points: [
          "<strong>Definition.</strong> Administrative law is the branch of public law that deals with the organisation, powers, and duties of administrative authorities, the procedure they must follow, and the remedies against their excess. It is the law of <em>control</em>, not a list of ministries.",
          "<strong>Nature.</strong> Public law. Uncodified in the Indian sense: there is no single Administrative Procedure Act for the Union. Sources: Constitution, Acts, rules, and judge-made doctrines (natural justice, reasonableness, legitimate expectation).",
          "<strong>Growth — list, with one picture each.</strong> Night-watchman State → welfare and planning State. Legislature has no time and no laboratory, so the executive legislates. Courts drown, so tribunals adjudicate. Discretion explodes (licences, transfers, blacklists). India’s extra layer: a written Constitution with fundamental rights.",
          "<strong>Scope of this paper.</strong> Delegated legislation; discretion; natural justice; writs; PIL; Lokpal / UP Lokayukta; tribunals / CAT. Not the whole of constitutional law.",
          "<strong>France vs India.</strong> France built <em>droit administratif</em> and the Conseil d’État. Dicey feared a privileged official. India kept ordinary superior courts and poured control through Arts. 14, 21, 32 and 226, then added CAT and Lokpal.",
          "<strong>Who is controlled.</strong> The State under Art. 12, and bodies discharging public functions. <em>Ajay Hasia</em> (1981) is the instrumentality footnote.",
          "<strong>Close.</strong> Administrative law exists because administration exists at scale. Recite G-D-S-C: Growth · Definition as control · Scope · Contrast with droit administratif."
        ],
        close: "One sentence to end: discretion without control is a pocket-tyranny."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Distinguish the French droit administratif from the Indian model of administrative law.",
        diagram: { type: "compare", title: "Two ways to control the executive", headers: ["", "France", "India"], rows: [["Court", "Conseil d’État", "SC / HC by writs"], ["Dicey’s fear", "Privileged official", "Answered by Art. 14 + review"], ["Later add-ons", "Separate order", "CAT, Lokpal, PIL — still under 226/32"]] },
        points: [
          "<strong>France.</strong> A specialised administrative court. Officials are judged in a separate order.",
          "<strong>Dicey.</strong> He treated that model as a threat to the Rule of Law: one law, ordinary courts, for official and citizen.",
          "<strong>India.</strong> No second court caste. Writs under Arts. 32 and 226. Art. 14 equality.",
          "<strong>Later.</strong> Tribunals (323A/323B) and Lokpal are extra doors. They do not replace the High Court. <em>L. Chandra Kumar</em>: 226 cannot be ousted.",
          "<strong>Close.</strong> India kept one superior-court kernel and added queues."
        ],
        close: "Do not write that India copied the Conseil d’État."
      }
    ],
    "a-rol": [
      {
        marks: "20",
        time: "25–30 min",
        q: "Explain Dicey’s concept of Rule of Law. How has it been adopted and modified in India?",
        diagram: { type: "vflow", title: "Indian Rule of Law", steps: ["Dicey: three limbs", "Limb 3 does not travel", "Art. 14 / Royappa", "Maneka: fair procedure", "Kesavananda / 329A(4)", "Jabalpur: what it is not"] },
        points: [
          "<strong>Limb 1 — supremacy of law.</strong> No person is punishable except for a distinct breach of law established in the ordinary courts. Dicey distrusted discretion. India keeps discretion and cages it: purpose, relevant considerations, reasonableness, natural justice.",
          "<strong>Limb 2 — equality before the law.</strong> Official and citizen stand before the same ordinary courts. India writes this as Art. 14. <em>E.P. Royappa</em> (1974): arbitrariness is the antithesis of equality. Say the petition was dismissed on the facts; the dictum is why we cite it.",
          "<strong>Limb 3 — constitution as the result of ordinary law.</strong> This limb does not transplant. India has a written Constitution. Courts can review amendments.",
          "<strong>Kesavananda Bharati (1973).</strong> Limited amending power. Basic structure. Limited government is more than a slogan.",
          "<strong>Indira Nehru Gandhi v. Raj Narain (1975).</strong> Art. 329A(4) of the 39th Amendment tried to validate one election by a tailor-made clause. Struck down. Rule of Law is a basic feature. The legislature cannot sit as a court on a pending election dispute.",
          "<strong>ADM Jabalpur (1976).</strong> Cautionary tale. Emergency majority shut habeas corpus. Khanna dissented. Do not praise it. Later law refuses that burial of liberty.",
          "<strong>Maneka Gandhi (1978).</strong> Passport impounded without a hearing. Art. 21 procedure must be fair, just, and reasonable. Arts. 14, 19 and 21 read together. This is Rule of Law in administrative clothes.",
          "<strong>Close.</strong> Rule of Law does not abolish discretion. It demands authorised, equal, reviewable discretion. Recite S-E-C → 14-21-32."
        ],
        close: "A 20-marker that never leaves 1885 Dicey fails."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Write a note on Maneka Gandhi v. Union of India as operational Rule of Law.",
        diagram: { type: "flow", title: "Maneka in four beats", steps: ["Passport impounded", "No hearing", "Arts. 14+19+21", "Fair, just, reasonable"] },
        points: [
          "<strong>Parties.</strong> Petitioner: Maneka Gandhi. Respondent: Union of India.",
          "<strong>About.</strong> The Regional Passport Office impounded her passport “in the public interest” and at first refused reasons.",
          "<strong>Issue.</strong> Must procedure under Art. 21 be fair, just and reasonable? Do Arts. 14, 19 and 21 read together?",
          "<strong>Who won.</strong> Maneka Gandhi. The old watertight-compartment reading of Gopalan was refused.",
          "<strong>Law used.</strong> Arts. 14, 19, 21; Passport Act 1967.",
          "<strong>Admin-law use.</strong> Hearing before civil consequences. Natural justice sits inside Art. 21. Pair with Ridge and Swadeshi Cotton."
        ],
        close: "Maneka is the Indian operational Rule of Law. Dicey is the starting picture."
      }
    ],
    "a-sop": [
      {
        marks: "20",
        time: "25–30 min",
        q: "Explain the doctrine of separation of powers. How far is it embodied in the Indian Constitution?",
        diagram: { type: "vflow", title: "SOP spine", steps: ["Montesquieu: three functions", "US wall / UK fusion / India checks", "Overlaps: DL, ordinances, tribunals", "Delhi Laws: no abdication", "Ram Jawaya: residual executive", "Chandra Kumar: review stays"] },
        points: [
          "<strong>Montesquieu.</strong> Legislative, executive, judicial. Power must check power.",
          "<strong>Three pictures.</strong> USA: hard wall. UK: fusion — the executive sits in Parliament. India: functional separation with checks, not a Chinese wall.",
          "<strong>Indian map.</strong> Legislature Arts. 245–246. Executive Arts. 53, 154. Judiciary Arts. 32, 226, 136. Admit the overlaps: parliamentary executive, ordinances (Art. 123), delegated legislation, tribunals.",
          "<strong>In re Delhi Laws Act (1951).</strong> Delegation of ancillary power, yes. Abdication of the essential legislative function, no. SOP does not make all DL void.",
          "<strong>Ram Jawaya Kapur (1955).</strong> In a parliamentary system executive power is residual, still under the Constitution, and still needing a law when a right requires it.",
          "<strong>Indira Gandhi neighbourhood.</strong> The legislature cannot dress a judicial decision as a statute to win one case.",
          "<strong>L. Chandra Kumar (1997).</strong> A tribunal cannot oust Arts. 226/227 and 32. Specialised first instance, yes. Last word on the Constitution, no.",
          "<strong>Close.</strong> Recite L-E-J + NO WALL. Delegation allowed. Abdication not. Tribunals allowed. Ouster of 226 not."
        ],
        close: "SOP is the reason we insist on a parent-Act standard, natural justice, and an independent second look."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Does separation of powers make delegated legislation unconstitutional in India?",
        diagram: { type: "compare", title: "Two sentences that must both be written", headers: ["Allowed", "Not allowed"], rows: [["Ancillary rules inside a parent policy", "Abdication of essential legislative function"], ["Delhi Laws, Bagla, Gwalior Rayon", "Hamdard: no intelligible standard"]] },
        points: [
          "<strong>Answer first.</strong> No. SOP in India is functional, not a ban on rules.",
          "<strong>Why delegation exists.</strong> Time, technicality, emergency, local variation.",
          "<strong>The stop.</strong> The legislature must keep policy and an intelligible principle. Delhi Laws is the fountain.",
          "<strong>Student error.</strong> “SOP means the executive may never make law.” That sentence fails the paper.",
          "<strong>Close.</strong> Delegation is allowed. Abdication is not."
        ],
        close: "Point to the DL card for controls. This 10-marker only needs the constitutional limit."
      }
    ],
    "a-delegated": [
      {
        marks: "20",
        time: "25–30 min",
        q: "What is delegated legislation? Discuss its constitutionality and the controls over it.",
        diagram: { type: "vflow", title: "N-L-SUB-PPJ", steps: ["Necessity, with one example", "Definition and forms", "Limit: policy + standard", "Sub-delegation gate", "PPJ controls", "Close: necessity is not a blank cheque"] },
        points: [
          "<strong>Definition.</strong> Law made by the executive or another delegate under a parent Act: rules, regulations, bye-laws, notifications, schemes. Test: general, prospective, norm-creating. A demolition notice to one building is an individual act, not DL. Art. 13 “law” includes rule, regulation, bye-law, notification.",
          "<strong>Necessity.</strong> Time; technicality (Environment Act rules); experiment and update; emergency; local variation (municipal bye-laws). Necessity explains the practice. It does not save abdication.",
          "<strong>Constitutionality.</strong> No separate DL article. Power sits in Arts. 245–246. <em>In re Delhi Laws Act</em> 1951: delegation of ancillary power, yes; abdication of the essential legislative function, no. Intelligible principle: <em>Gwalior Rayon</em>. Failed standard: <em>Hamdard</em>, “or any other disease.” Henry VIII read tightly: <em>Rajnarain Singh</em> — extend yes, modify essential features no.",
          "<strong>Sub-delegation.</strong> Delegatus non potest delegare. The baton moves only if the parent authorises the hop. <em>A.K. Roy</em>: consent to prosecute cannot be passed to a Food Inspector. <em>Sahni Silk</em>: Corporation → DG → Regional Director, one hop too many.",
          "<strong>Parliamentary control.</strong> Laying. Scrutiny committee. Laying is not automatically a condition of validity.",
          "<strong>Procedural control.</strong> Previous publication, consultation, Gazette. <em>Govindlal</em>: named publication treated as mandatory on those facts.",
          "<strong>Judicial control.</strong> Ultra vires the parent; ultra vires the Constitution (Arts. 14, 19, 21); mala fide; unreasonableness; failure of mandatory procedure; unauthorised sub-delegation. Courts do not sit as a second legislature on policy wisdom.",
          "<strong>Close.</strong> Recite N-L-SUB-PPJ. Name Delhi Laws, Hamdard, A.K. Roy or Sahni Silk, and one control illustration."
        ],
        close: "Necessity is the fuel, never a blank cheque."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Explain sub-delegation of legislative power. When is it permissible?",
        diagram: { type: "vflow", title: "Baton test", steps: ["Parent names the first delegate", "Does the Act allow a further hop?", "Named mind applies itself", "Legislative hop is strict", "A.K. Roy / Sahni Silk"] },
        points: [
          "<strong>Maxim.</strong> Delegatus non potest delegare. A delegate cannot abdicate twice.",
          "<strong>When allowed.</strong> Express authority, or necessary implication. The named or authorised mind must apply itself.",
          "<strong>Legislative vs administrative.</strong> Making a further general rule is strict. Inspection, serving a notice, filling a form — staffing is easier. Do not collapse the two.",
          "<strong>A.K. Roy (1986).</strong> Written consent to prosecute had to come from the authorised officer. That officer could not pass the consent to a Food Inspector.",
          "<strong>Sahni Silk (1994).</strong> The ESI Act let the Corporation authorise the DG or an officer. The DG then authorised Regional Directors. One hop too many.",
          "<strong>Close.</strong> If the parent is silent after naming the receiver, the further hop is void."
        ],
        close: "Draw the chain: parent → first delegate → optional sub-delegate. Stop where the Act stops."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "What is excessive delegation? How do Indian courts test it?",
        diagram: { type: "compare", title: "Fail and save", headers: ["Specimen", "Why"], rows: [["Hamdard", "“Or any other disease” — no standard"], ["Bagla / Gwalior Rayon", "Policy readable from the Act"], ["Rajnarain", "May extend; may not rewrite essentials"]] },
        points: [
          "<strong>Meaning.</strong> The parent gave away the essential legislative function: no policy, no standard.",
          "<strong>Test.</strong> Read the whole Act — preamble, scheme, other sections. Wide words are not automatically fatal if a policy is visible.",
          "<strong>Hamdard (1960).</strong> Failed-standard specimen. Do not collapse the Art. 19 overlay into the delegation holding.",
          "<strong>Bagla (1954) and Gwalior Rayon (1974).</strong> The save side. Intelligible principle.",
          "<strong>Tax and penalty.</strong> Extra caution. Clear parent authority, not a hopeful implication.",
          "<strong>Close.</strong> The court reads the Act, not one scary phrase in isolation."
        ],
        close: "Excessive delegation is about the parent. Sub-delegation is about the baton. Keep them in separate paragraphs."
      }
    ],
    "a-nj": [
      {
        marks: "20",
        time: "25–30 min",
        q: "Explain the principles of natural justice. Discuss the rule against bias and the right of hearing with cases.",
        diagram: { type: "vflow", title: "B-H-R-L", steps: ["Nemo judex — bias", "Audi alteram — hearing", "Reasons / speaking order", "Legitimate expectation", "Exceptions, narrow", "Breach → quashable"] },
        points: [
          "<strong>What NJ is.</strong> Implied procedural fairness. Two classical maxims, plus two Indian upgrades.",
          "<strong>Nemo judex in causa sua.</strong> No one a judge in his own cause. Pecuniary bias: even a small money interest — <em>Dimes</em> (1852), Lord Chancellor’s decrees set aside. Personal / subject-matter bias. Official / policy bias is harder: a minister may have a policy. Modern test: real possibility of bias to a fair-minded observer.",
          "<strong>A.K. Kraipak (1969).</strong> A selection-board member was himself in the zone of interest. NJ applies to administrative action affecting rights. The quasi-judicial / administrative wall fell. Petitioners won.",
          "<strong>Audi alteram partem.</strong> Notice of the case. A real chance to answer. The hearing must not be a ritual. Counsel is not always a right.",
          "<strong>Ridge v. Baldwin (1964).</strong> Chief Constable dismissed without a hearing. English revival.",
          "<strong>Maneka Gandhi (1978).</strong> Fair procedure under Art. 21. A post-decisional hearing is a poor substitute.",
          "<strong>Swadeshi Cotton (1981).</strong> Prior hearing is the rule where practicable. IDRA s. 18AA takeover. The mills won on the hearing point.",
          "<strong>Reasons.</strong> <em>S.N. Mukherjee</em> (1990): an authority exercising judicial or quasi-judicial functions must record clear reasons, unless the statute dispenses with them.",
          "<strong>Legitimate expectation.</strong> A promise or regular practice. Hearing or reason before it is dashed. Not a vested right. Cannot estop a statute.",
          "<strong>Exceptions — list, then say they are narrow.</strong> General legislative action; true emergency with later review; confidentiality / security; academic evaluation; large-class policy. Statutory exclusion is tightly construed.",
          "<strong>Effect of breach.</strong> The order is liable to be quashed.",
          "<strong>Close.</strong> Recite B-H-R-L. If time is short, Kraipak is the one-case landing."
        ],
        close: "Civil consequences trigger NJ. Form is flexible. Substance is not optional."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Legitimate expectation.",
        diagram: { type: "flow", title: "LE in four beats", steps: ["Promise or regular practice", "Expectation of benefit or procedure", "Hearing or reason before dash", "Not a vested right"] },
        points: [
          "<strong>Meaning.</strong> A clear promise, or a regular practice, can create an expectation of a benefit or of a procedure.",
          "<strong>Duty.</strong> The authority should not dash it without a hearing or a good reason.",
          "<strong>Limits.</strong> It is not a property right. It cannot estop a statute. Policy may change for a good reason.",
          "<strong>Illustration.</strong> Pick one Takwani example you have actually read. Do not invent facts.",
          "<strong>Close.</strong> LE is an upgrade on the two classical maxims. Recite it after bias, hearing, and reasons."
        ],
        close: "One sentence: expectation of fairness, not a vested right."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Rule against bias.",
        diagram: { type: "compare", title: "Three bias boxes", headers: ["Type", "Picture", "How strict"], rows: [["Pecuniary", "Dimes — shares", "Automatic"], ["Personal / subject", "Kraipak — candidate on the board", "Real possibility"], ["Policy", "Minister applies a published policy", "Harder"]] },
        points: [
          "<strong>Maxim.</strong> Nemo judex in causa sua.",
          "<strong>Pecuniary.</strong> Dimes. Automatic disqualification. No need to prove actual influence.",
          "<strong>Personal / subject-matter.</strong> Kraipak. A person in the zone of interest cannot sit.",
          "<strong>Policy.</strong> Official policy is not, by itself, bias.",
          "<strong>Test.</strong> Would a fair-minded observer think there is a real possibility of bias?",
          "<strong>Close.</strong> Bias is a certiorari flavour. The order is liable to be quashed."
        ],
        close: "Name Dimes for money, Kraipak for the Indian selection board."
      }
    ],
    "a-writs": [
      {
        marks: "20",
        time: "25–30 min",
        q: "Discuss the writ jurisdiction of the High Courts. Distinguish certiorari and prohibition.",
        diagram: { type: "compare", title: "HMPCQ", headers: ["Writ", "Against", "Does what"], rows: [["Habeas corpus", "Detainer", "Tests detention"], ["Mandamus", "Public authority", "Commands a public duty"], ["Prohibition", "Q-j body, mid-stream", "Stops"], ["Certiorari", "Same, after the order", "Quashes"], ["Quo warranto", "Holder of public office", "By what authority?"]] },
        points: [
          "<strong>Art. 226.</strong> High Court. Fundamental rights <em>and</em> any other legal purpose. Wider than Art. 32. Discretionary. Delay / laches. Alternative remedy is usual self-restraint, not an ouster.",
          "<strong>Art. 32.</strong> Supreme Court. Fundamental rights only. Itself a fundamental right.",
          "<strong>Art. 136.</strong> Special leave. Not a sixth writ.",
          "<strong>Habeas corpus.</strong> Produce the body. Tests legality of detention. <em>Kanu Sanyal</em> (1973): under Art. 32 the Court may decide without physically producing the detenu. <em>ADM Jabalpur</em> is the cautionary tale. Do not praise it.",
          "<strong>Mandamus.</strong> Commands performance of a public duty. <em>Praga Tools</em> (1969): no mandamus against a company with no public or statutory duty. The company won.",
          "<strong>Natural-justice breach.</strong> Natural justice fails when the decision-maker is biased, or when the person is not given a real hearing. After <em>Kraipak</em>, that failure is a prohibition / certiorari ground. The order is liable to be quashed.",
          "<strong>Prohibition.</strong> Stop. Judicial / quasi-judicial body, while the proceeding is still going, for want or excess of jurisdiction or a natural-justice breach. Prospective.",
          "<strong>Certiorari.</strong> Quash. After the decision. <em>Hari Vishnu Kamath</em> (1955): jurisdiction, natural justice, error of law apparent on the face. Supervisory, not an appeal on facts. Kamath won; the election was set aside. <em>Kraipak</em>: a natural-justice breach is a certiorari flavour.",
          "<strong>Quo warranto.</strong> By what authority? Public office of a substantive character. <em>University of Mysore</em>: conditions restated; on those facts the Reader’s appointment stood.",
          "<strong>Prohibition vs certiorari.</strong> Same target. Same grounds. Different timing. Prohibition stops. Certiorari quashes. Often both are prayed in the alternative.",
          "<strong>Grounds of review.</strong> Illegality; irrationality; procedural impropriety; mala fide; irrelevant considerations; Art. 14 anti-arbitrariness.",
          "<strong>Close.</strong> Recite HMPCQ. 226 cannot be ousted (<em>L. Chandra Kumar</em>)."
        ],
        close: "32 = SC + FR. 226 = HC + FR + any other purpose. Prohibition stops. Certiorari quashes."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Distinguish certiorari and prohibition.",
        diagram: { type: "compare", title: "Timing is the 10-marker", headers: ["", "Prohibition", "Certiorari"], rows: [["When", "Proceeding still live", "After the order"], ["Does what", "Stops", "Quashes the record"], ["Target", "Judicial / q-j body", "Same; some admin decisions too"], ["Grounds", "Jurisdiction, natural justice", "Jurisdiction, natural justice, error apparent"]] },
        points: [
          "<strong>Same family.</strong> Both police a judicial or quasi-judicial body.",
          "<strong>Prohibition</strong> is preventive. It forbids continuing.",
          "<strong>Certiorari</strong> is retrospective. It brings up the record and quashes.",
          "<strong>Kamath.</strong> Certiorari lies for error of law apparent on the face, not for a mere wrong finding of fact.",
          "<strong>Practice.</strong> Plead both in the alternative if the stage is unclear.",
          "<strong>Close.</strong> Stop vs undo. That is the whole 10-marker."
        ],
        close: "Draw two clocks: before the order, after the order."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Write a note on mandamus.",
        diagram: { type: "flow", title: "Mandamus test", steps: ["Public or statutory duty", "Applicant’s legal right", "Duty refused or neglected", "No adequate alternative?", "Command to perform"] },
        points: [
          "<strong>Meaning.</strong> “We command.” A public authority must perform a public duty.",
          "<strong>Limit.</strong> No mandamus for a mere private contract, or against a body with no public duty. <em>Praga Tools</em>.",
          "<strong>Demand and refusal.</strong> Classical English rule, often relaxed in India when a demand would be futile.",
          "<strong>Not CAT, not Lokpal.</strong> Mandamus is a court command. Lokpal inquires into corruption. CAT hears service disputes.",
          "<strong>Close.</strong> Public duty is the key that opens this writ."
        ],
        close: "If there is no public duty, stop. Do not force mandamus onto a private fight."
      }
    ],
    "a-pil": [
      {
        marks: "20",
        time: "25–30 min",
        q: "What is public interest litigation? Discuss its contribution and the dangers of its misuse.",
        diagram: { type: "vflow", title: "L-E-C-M", steps: ["Public injury + voiceless victims", "Locus loosened — Gupta", "Epistolary — Bandhua", "Continuing mandamus — Vineet Narain", "Misuse filter — Chaufal", "SOP: duty yes, budget-writing no"] },
        points: [
          "<strong>Definition.</strong> A public-spirited petitioner, acting bona fide, or the court suo motu, moves the constitutional court for people who cannot move it themselves. The usual wrong is administrative failure. Sockets: Arts. 32 and 226.",
          "<strong>Why.</strong> Classical standing cannot see under-trials, bonded labour, or a poisoned river.",
          "<strong>Locus.</strong> <em>S.P. Gupta</em> (1981): liberal standing for public injury. Use the standing slice only.",
          "<strong>Epistolary.</strong> <em>Bandhua Mukti Morcha</em> (1984): a letter treated as a petition. Bonded labour. Arts. 21 and 23. Petitioners won.",
          "<strong>Hussainara Khatoon (1979).</strong> Under-trials. Speedy trial is part of Art. 21. Release on personal bond.",
          "<strong>Olga Tellis (1985).</strong> Livelihood is Art. 21 neighbourhood. No fundamental right to encroach on a pavement. Mixed result. Procedure still matters.",
          "<strong>M.C. Mehta, Oleum leak, (1987) 1 SCC 395.</strong> Absolute liability of a hazardous enterprise. Name this order, not a later Ganga matter.",
          "<strong>Vishaka (1997).</strong> Guidelines in a statutory vacuum.",
          "<strong>Continuing mandamus.</strong> <em>Vineet Narain</em> (1998) 1 SCC 226: Jain diaries. Court monitored CBI until chargesheet.",
          "<strong>Misuse — mandatory second half.</strong> <em>State of Uttaranchal v. Balwant Singh Chaufal</em> (2010) 3 SCC 402: bona fides, material facts, costs. Quote numbered guidelines only from the judgment. PIL is not a private fight, a service promotion, or a corporate war. The court is not a second government.",
          "<strong>Close.</strong> Recite L-E-C-M. PIL makes administrative law usable by people who will never file a certified-copy writ. It does not skip duty, NJ, or statute."
        ],
        close: "Contribution first. Misuse second. An answer with only the first half is incomplete."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Epistolary jurisdiction and continuing mandamus.",
        diagram: { type: "compare", title: "Two PIL tools", headers: ["Tool", "Picture", "Case"], rows: [["Epistolary", "A letter treated as a writ", "Bandhua Mukti Morcha"], ["Continuing mandamus", "Case stays alive until the duty is done", "Vineet Narain"]] },
        points: [
          "<strong>Epistolary.</strong> The court treats a letter as a petition so that voiceless victims can be heard. Bandhua: Faridabad quarries, bonded labour.",
          "<strong>Continuing mandamus.</strong> A one-time command would be futile. The court monitors compliance and then lets the ordinary process take over. Vineet Narain: investigation of the Jain diaries.",
          "<strong>Limit.</strong> Both tools still need bona fides. Chaufal is the filter.",
          "<strong>Close.</strong> Letter opens the door. Continuing mandamus keeps the door watched."
        ],
        close: "Name one fact for each case. A bare case name scores less."
      }
    ],
    "a-lokpal": [
      {
        marks: "20",
        time: "25–30 min",
        q: "Trace the establishment of Lokpal in India. Discuss its composition, jurisdiction, and powers.",
        diagram: { type: "vflow", title: "Establishment rail", steps: ["1809 Sweden — ombudsman", "1966 First ARC", "1968+ Bills lapse", "1971 Maharashtra · 1975 UP", "2011 agitation · assent 1 Jan 2014", "March 2019 first Lokpal"] },
        points: [
          "<strong>Ombudsman.</strong> An independent high office that receives complaints against public functionaries, inquires, and recommends or triggers prosecution. Not a court. Not CBI. Not CAT.",
          "<strong>Establishment.</strong> Sweden 1809. First ARC 1966 recommends Lokpal + Lokayuktas. Central Bills from 1968 lapse. Maharashtra Lokayukta 1971 (contrast only). UP Act 1975. 2011 agitation. Lokpal and Lokayuktas Act, 2013: assent 1 January 2014; in force 16 January 2014. First Lokpal: Justice Pinaki Chandra Ghose, appointed 19 March 2019, charge 23 March 2019.",
          "<strong>Composition, s. 3.</strong> Chairperson + not more than eight Members. Fifty per cent Judicial Members. Not less than fifty per cent from SC / ST / OBC / minorities / women.",
          "<strong>Selection, s. 4.</strong> Prime Minister (Chair), Speaker, Leader of Opposition, CJI or an SC judge nominated by the CJI, one eminent jurist. Vacancy does not by itself invalidate an appointment. <em>Common Cause</em> (2017) 7 SCC 158: a truncated committee could still recommend.",
          "<strong>Jurisdiction, s. 14.</strong> Prime Minister, with safeguards; Union ministers; MPs; Group A–D Union public servants as listed; certain funded or controlled bodies. PM safeguards: no inquiry on international relations, external and internal security, public order, atomic energy and space; full bench; at least two-thirds must approve; inquiry in camera. Write: covered, with safeguards.",
          "<strong>Powers.</strong> Inquiry Wing (s. 11). Prosecution Wing (s. 12). Preliminary inquiry ordinarily 90 days, extendable by 90. Investigation 6 months, extendable (s. 20). S. 25: superintendence of CBI in referred cases; Lokpal shall not direct the agency to dispose of a case in a particular manner. S. 63: States to establish a Lokayukta within one year.",
          "<strong>UP, four honest lines.</strong> U.P. Act 42 of 1975. CM is outside the s. 2(g) definition of minister. S. 12 report is a recommendation to the competent authority, not a jail sentence. Do not copy another State’s Act.",
          "<strong>Critique.</strong> Decades of lapsed Bills. Empty chair 2014–2019. Delay, thin resources, political selection.",
          "<strong>Close.</strong> Recite O-C-S-E. Lokpal does not jail. The Special Court decides guilt."
        ],
        close: "Establishment rail first. Then s. 3, s. 4, s. 14, two wings, CBI. Then UP 1975."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Distinguish Lokpal from Lokayukta.",
        diagram: { type: "compare", title: "Centre and State", headers: ["", "Lokpal", "UP Lokayukta"], rows: [["Level", "Union", "Uttar Pradesh"], ["Law", "Act 2013, in force 16 Jan 2014", "U.P. Act 42 of 1975"], ["Head of government", "PM covered, with s. 14 safeguards", "CM outside s. 2(g)"], ["Output", "Inquiry + prosecution trigger", "s. 12 recommendation"], ["Court?", "No", "No"]] },
        points: [
          "<strong>Centre vs State.</strong> Lokpal is the Union ombudsman. Lokayukta is the State ombudsman. This paper wants UP.",
          "<strong>Statutes.</strong> Do not recite Maharashtra or Karnataka as UP law.",
          "<strong>PM / CM.</strong> Quote, do not guess. Central Act: PM covered with safeguards. UP Act: minister means other than the Chief Minister.",
          "<strong>Flavour.</strong> Lokpal can trigger prosecution through its Prosecution Wing. UP Lokayukta reports and recommends; a special report may go to the Governor.",
          "<strong>Both.</strong> Non-writ controls. Neither is a High Court.",
          "<strong>Close.</strong> Same family. Different statute, different coverage, different output."
        ],
        close: "One table, four rows: level, law, head of government, output."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Lokpal and Lokayukta as instruments of administrative control.",
        diagram: { type: "compare", title: "Four doors", headers: ["Door", "Job", "Output"], rows: [["Writ 226/32", "Legality", "Binding order"], ["Lokpal / Lokayukta", "Corruption inquiry", "Prosecution trigger / recommendation"], ["CAT", "Service dispute", "Service order, then 226"], ["CBI", "Police investigation", "Chargesheet"]] },
        points: [
          "<strong>Why an extra door.</strong> Corruption often never reaches a writ court.",
          "<strong>Lokpal.</strong> 2013 Act skeleton: composition, selection, PM with safeguards, two wings, CBI superintendence in referred cases.",
          "<strong>UP Lokayukta.</strong> 1975 Act. Recommendation, not a decree.",
          "<strong>Not a substitute.</strong> Writ tests legality. CAT hears service. CBI investigates. Lokpal is the ombudsman.",
          "<strong>Critique.</strong> First Lokpal only in 2019. A statute without a sitting office was not yet a control.",
          "<strong>Close.</strong> Extra door for the citizen. Still under the criminal court for guilt, and still under 226/32 for constitutional review."
        ],
        close: "Recite O-C-S-E, then the four-door table."
      }
    ],
    "a-tribunals": [
      {
        marks: "20",
        time: "25–30 min",
        q: "Discuss the constitutional position of administrative tribunals with special reference to CAT and L. Chandra Kumar.",
        diagram: { type: "vflow", title: "Path after 1997", steps: ["Departmental order", "CAT first", "High Court 226/227", "Supreme Court"] },
        points: [
          "<strong>Why tribunals.</strong> Volume, expertise, speed. The department is the respondent, so it cannot be the last judge.",
          "<strong>Sockets.</strong> Art. 323A (services) and Art. 323B (other listed fields), 42nd Amendment 1976. Exclusion clauses tried to keep ordinary courts out. That is the fight.",
          "<strong>CAT, 1985.</strong> Administrative Tribunals Act. Union service matters: recruitment, conditions of service, disciplinary orders, as the Act defines them. Quote the Act if asked.",
          "<strong>S.P. Sampath Kumar (1987).</strong> CAT upheld as an effective substitute, with conditions. High Court ouster still in play.",
          "<strong>L. Chandra Kumar (1997).</strong> The case you must know cold. Judicial review under Arts. 226/227 and 32 is a basic feature. A 323A/323B law cannot oust it. Tribunals are courts of first instance. Path: tribunal → High Court → Supreme Court.",
          "<strong>Three why-nots.</strong> Why not only the department? It is the respondent. Why not only the civil court? Volume and expertise. Why still the High Court? A statutory tribunal cannot be the last word on the Constitution.",
          "<strong>Not Lokpal. Not a civil court of general jurisdiction.</strong> CAT can declare a service order illegal. It does not inquire into corruption as an ombudsman.",
          "<strong>Independence extra.</strong> Appointment and composition lines (Madras Bar Association neighbourhood) — flag VERIFY before you name a year.",
          "<strong>Close.</strong> Recite 323A-CAT-LCK. Tribunal first. High Court stays."
        ],
        close: "Sampath Kumar is the earlier holding. Chandra Kumar is the last word on ouster."
      },
      {
        marks: "10",
        time: "12–14 min",
        q: "Distinguish CAT from Lokpal and from a civil court.",
        diagram: { type: "compare", title: "Three jobs", headers: ["", "CAT", "Lokpal", "Civil court"], rows: [["Hears", "Covered service disputes", "Corruption complaints", "General civil causes"], ["Law", "AT Act 1985 + 323A", "Lokpal Act 2013", "CPC"], ["After", "HC 226/227", "Criminal court tries guilt", "Appeal as CPC provides"]] },
        points: [
          "<strong>CAT.</strong> Union service forum. Binding service order. Then High Court.",
          "<strong>Lokpal.</strong> Corruption ombudsman. Does not jail. Prosecution in the Special Court.",
          "<strong>Civil court.</strong> General civil jurisdiction under the CPC.",
          "<strong>Chandra Kumar.</strong> CAT is first instance, not a substitute that deletes 226.",
          "<strong>Close.</strong> Service → CAT. Corruption → Lokpal. Ordinary civil cause → civil court."
        ],
        close: "Match the forum to the wrong. That is the whole 10-marker."
      }
    ]
  };
})(window);
