/* Picture stories for Sem-3 rails. Plain words, name and year on every card. */
(function (g) {
  g.LLB = g.LLB || {};

  function ico(kind, body) {
    return `<svg class="tl-ico tl-ico-${kind}" viewBox="0 0 64 64" aria-hidden="true">${body}</svg>`;
  }
  function person(kind) {
    const mouth = kind === "bad"
      ? `<path d="M26 23 Q32 19 38 23" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`
      : `<path d="M26 21 Q32 27 38 21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`;
    return ico(kind === "bad" ? "crimson" : "teal", `
      <circle cx="32" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="27" cy="16" r="1.4" fill="currentColor"/><circle cx="37" cy="16" r="1.4" fill="currentColor"/>
      ${mouth}
      <path d="M32 26 V44 M32 44 L22 58 M32 44 L42 58 M18 36 H46" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    `);
  }
  const court = ico("gold", `<path d="M8 28 H56 M32 28 V16 M20 16 H44 M14 28 V48 M26 28 V48 M38 28 V48 M50 28 V48 M8 48 H56" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`);
  const door = ico("gold", `<rect x="16" y="10" width="32" height="44" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="40" cy="32" r="2" fill="currentColor"/>`);
  const closed = ico("crimson", `<rect x="16" y="10" width="32" height="44" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M22 20 L42 44" stroke="currentColor" stroke-width="2"/>`);
  const paper = ico("blue", `<rect x="16" y="8" width="32" height="46" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M22 20 H42 M22 28 H42 M22 36 H34" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`);
  const crossPaper = ico("crimson", `<rect x="16" y="8" width="32" height="46" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M22 22 L42 42 M42 22 L22 42" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`);
  const shield = ico("teal", `<path d="M32 8 L50 16 V32 C50 44 32 54 32 54 C32 54 14 44 14 32 V16 Z" fill="none" stroke="currentColor" stroke-width="2"/>`);
  const boxes = ico("gold", `<rect x="8" y="18" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"/><rect x="25" y="18" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"/><rect x="42" y="18" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"/>`);
  const one = ico("gold", `<circle cx="32" cy="32" r="16" fill="none" stroke="currentColor" stroke-width="2"/><path d="M32 22 V42" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`);
  const coast = ico("blue", `<path d="M6 40 L16 28 L24 38 L34 22 L44 36 L58 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 48 H56" stroke="var(--gold)" stroke-width="2.4" stroke-linecap="round"/>`);
  const shelf = ico("teal", `<path d="M6 28 H40 V48 H6 Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M40 36 H58 V48 H40" fill="none" stroke="var(--gold)" stroke-width="2"/>`);
  const clock = ico("blue", `<circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" stroke-width="2"/><path d="M32 20 V32 L40 36" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`);
  const chain = ico("gold", `<path d="M18 30 C12 30 12 42 18 42 H28 C34 42 34 30 28 30 H18" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M36 22 C30 22 30 34 36 34 H46 C52 34 52 22 46 22 H36" fill="none" stroke="currentColor" stroke-width="2.2"/>`);
  const baton = ico("crimson", `<circle cx="18" cy="32" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="46" cy="32" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M26 32 H38" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M38 32 L34 28 M38 32 L34 36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`);

  function step(n, icon, title, line) {
    return `<div class="tl-step"><span class="tl-step-n">${n}</span>${icon}<b>${title}</b><small>${line}</small></div>`;
  }
  function card(name, year, hook, scene, story, body) {
    return `<figure class="tl-fig">
      <div class="tl-fig-stamp"><span class="tl-fig-name">${name}</span><span class="tl-fig-year">${year}</span></div>
      <p class="tl-fig-hook">${hook}</p>
      <div class="tl-scene">${scene}</div>
      <figcaption><strong>Remember the picture.</strong> ${story}</figcaption>
    </figure>
    <div class="tl-learn">${body}</div>`;
  }
  function plain(paras) {
    return paras;
  }

  const pack = {
    "m-shahbano|1939|Parliament": card(
      "Parliament", "1939", "She can ask a court",
      `<div class="tl-cols">${step("1", door, "Court door", "Section 2 lists the grounds.")}${step("2", closed, "Not only his word", "Ending the marriage is no longer only outside court.")}</div>`,
      "It is 1939. The Dissolution of Muslim Marriages Act lets a Muslim wife ask a judge to dissolve the marriage on the grounds written in section 2. Before that, ending the marriage sat mostly in the husband’s hands, outside a courtroom. Say it back: DMMA, 1939, judicial divorce on listed grounds.",
      `<p><strong>Break it down.</strong> A Muslim wife could not simply walk into court and ask for divorce on a statute. The 1939 Act changes that. The grounds are listed. You do not invent a new ground in the exam. You name the Act and say the court, not only the husband, can end the marriage.</p>
      <p><strong>A simple example.</strong> She has a listed ground — for example, his cruelty, or his failure to maintain her, as the section states. She files. A judge decides. That is a judicial divorce.</p>
      <p><strong>What this pushed back against.</strong> The idea that only the husband, outside court, decides whether the marriage ends.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> DMMA 1939 — a Muslim wife’s divorce through a court, on the grounds in section 2.</p>`
    ),
    "m-shahbano|1985|Supreme Court": card(
      "Shah Bano", "1985", "If she cannot maintain herself",
      `<div class="tl-cols">${step("1", person("calm"), "Divorced wife", "She has nothing to live on.")}${step("2", paper, "CrPC 125", "A quick maintenance order. Personal law is not a ceiling.")}</div>`,
      "It is 1985. Shah Bano is a divorced Muslim woman who cannot maintain herself. The Supreme Court says she may use the old Criminal Procedure Code section 125. Muslim personal law does not cancel that destitution remedy. Say it back: Shah Bano, 1985, section 125 if she cannot maintain herself.",
      `<p><strong>Break it down.</strong> Section 125 was a fast way to stop a person from being left with nothing. The husband said Muslim law already dealt with a divorced wife, so 125 should not apply. The Court refused that ceiling. If she cannot maintain herself, 125 is still open.</p>
      <p><strong>A simple example.</strong> The iddat period is over. She has no income. 125 asks a simple question: can she maintain herself? If no, the magistrate can order maintenance. It is not a full property suit.</p>
      <p><strong>What this pushed back against.</strong> Treating personal law as a lid that shuts a general destitution remedy.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Shah Bano, 1985 — a divorced Muslim woman who cannot maintain herself may claim CrPC 125.</p>`
    ),
    "m-shahbano|1986|Parliament": card(
      "Parliament", "1986", "A new Act that looked like a closed door",
      `<div class="tl-cols">${step("1", paper, "Section 3", "Reasonable and fair provision, arranged within iddat.")}${step("2", closed, "Looked like 125 was shut", "Relatives and the Wakf Board come later, if she still cannot cope.")}</div>`,
      "It is 1986, the year after Shah Bano. Parliament passes the Muslim Women (Protection of Rights on Divorce) Act. The picture looks like a lid on section 125. The real words are section 3: a reasonable and fair provision and maintenance, to be made within the iddat period. Say it back: MWA, 1986, provision within iddat.",
      `<p><strong>Break it down.</strong> “Iddat” is the waiting period after divorce. The Act says the husband must make a reasonable and fair provision and pay maintenance within that period. If she still cannot maintain herself after that, the Act points to relatives, and then the Wakf Board. Politically, the Act was sold as taking divorced Muslim women out of section 125. Read the words before you repeat that slogan.</p>
      <p><strong>What this pushed back against.</strong> The political reading of Shah Bano. It tried to put a special statute in place of the general 125 claim.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> MWA 1986, section 3 — reasonable and fair provision and maintenance, timed within iddat; then relatives or the Wakf Board.</p>`
    ),
    "m-shahbano|2001|Supreme Court": card(
      "Danial Latifi", "2001", "The box must hold her future",
      `<div class="tl-cols">${step("1", paper, "Within iddat", "The payment is arranged in that period.")}${step("2", shield, "Future needs", "“Provision” means enough for the life ahead, not a token.")}</div>`,
      "It is 2001. Danial Latifi reads the 1986 Act so that it survives the Constitution. The husband arranges the money within iddat, but “provision” must look after her future needs, not only those few months. Say it back: Danial Latifi, 2001, future needs, arranged within iddat.",
      `<p><strong>Break it down.</strong> If “within iddat” meant “only a few months of food,” the Act would leave a divorced woman destitute and would fail equality. The Court says the fair provision is for her future. The timing of the arrangement is the iddat period. The size of the provision is her life after that.</p>
      <p><strong>A simple example.</strong> Paying one month’s grain and walking away does not match “reasonable and fair provision.” The sum, or the arrangement, has to contemplate how she will live afterwards.</p>
      <p><strong>What this pushed back against.</strong> A reading of the 1986 Act that really did shut the door Shah Bano had opened.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Danial Latifi, 2001 — provision must cover future needs; it is arranged within iddat.</p>`
    ),
    "m-shahbano|2023\u201326|Procedure overlay": card(
      "Procedure overlay", "2023–26", "Old label and new Code — say both",
      `<div class="tl-cols">${step("1", paper, "Papers still say 125", "That was the CrPC number.")}${step("2", shield, "BNSS successor", "The quick remedy continues. Confirm the new section on India Code.")}</div>`,
      "From 2023 into 2026 the criminal procedure code changed. The quick maintenance idea did not die. Old papers and many teachers still say “125.” The new Code has its own number — often taught as section 144, but this site tells you to verify that on India Code before the hall. Say it back: say 125 and the new Code, and do not invent the section.",
      `<p><strong>Break it down.</strong> Bharatiya Nagarik Suraksha Sanhita replaced the CrPC. A maintenance application of the old 125 kind still exists. The exam trap is the number. If the question prints 125, answer 125 and add one sentence that the remedy continues in the new Code. If you quote a BNSS section, check India Code the week of the exam.</p>
      <p><strong>What this pushed back against.</strong> Either pretending 125 vanished, or writing a new section number you have not checked.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> The quick maintenance remedy continues after the new Code. Papers may still say 125. Verify the BNSS number. Say both.</p>`
    ),
    "m-divorce|classical|Sunni teaching": card(
      "Sunni teaching", "classical", "Best · proper · disapproved",
      `<div class="tl-flow">
        ${step("1", person("calm"), "Ahsan", "One pronouncement. Revocable during iddat. The approved form.")}
        ${step("2", person("calm"), "Hasan", "Spread over three periods. Also a proper form.")}
        ${step("3", crossPaper, "Biddat", "Instant triple. Disapproved — and yet it became common practice.")}
      </div>`,
      "Before the Indian cases, Sunni teaching already ranked the forms. Ahsan is the best. Hasan is proper. Biddat, the instant triple talaq, was disapproved, but people still used it and treated the marriage as instantly over. Say it back: ahsan, hasan, biddat — biddat was the bad form that still worked in practice.",
      `<p><strong>Break it down.</strong></p>
      <ul>
        <li><strong>Ahsan.</strong> A single pronouncement, then the iddat. He can take her back during iddat. This is the preferred form.</li>
        <li><strong>Hasan.</strong> A pronouncement in three successive periods of purity, with no intercourse in between.</li>
        <li><strong>Biddat.</strong> Three pronouncements at once, or in one sitting. The schools called it sinful. Social practice still treated it as a final divorce on the spot.</li>
      </ul>
      <p><strong>What this pushed back against.</strong> Mixing up “the religion disapproves” with “therefore it has no legal effect.” For a long time the disapproved form still ended the marriage.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Ahsan and hasan are the approved forms. Biddat is instant triple talaq: disapproved, but it had become the practice.</p>`
    ),
    "m-divorce|2002|Supreme Court": card(
      "Shamim Ara", "2002", "A sentence on paper is not talaq",
      `<div class="tl-cols">${step("1", crossPaper, "Written statement", "Saying “I divorced her” in a pleading is not enough.")}${step("2", paper, "Real and told", "Talaq must be a real act, and it must be communicated to her.")}</div>`,
      "It is 2002. Shamim Ara. A husband tried to defeat her maintenance by pointing at one sentence in a written statement. The Court says talaq has to be proved as something that really happened, and that she was told. Say it back: Shamim Ara, 2002, no paper talaq.",
      `<p><strong>Break it down.</strong> Maintenance cases produced a trick. The husband filed a reply that simply declared the divorce. If that sentence counted, her claim died. Shamim Ara stops the trick. There must be a real pronouncement, and it must reach her. A line in a pleading is not that act.</p>
      <p><strong>What this pushed back against.</strong> Paper talaq used as a shield against maintenance.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Shamim Ara, 2002 — talaq must be a real, communicated act. A written-statement sentence is not talaq.</p>`
    ),
    "m-divorce|2017|Supreme Court": card(
      "Shayara Bano", "2017", "Instant triple talaq fails the Constitution",
      `<div class="tl-cols">${step("1", crossPaper, "Talaq, talaq, talaq", "One sitting. Marriage treated as over.")}${step("2", shield, "Constitution", "That form does not survive constitutional scrutiny.")}</div>`,
      "It is 2017. Shayara Bano. Instant triple talaq — talaq-e-biddat — is struck down. Do not invent which judge said which sentence unless you have checked the split. The holding you need is: this form is not a living Indian divorce. Say it back: Shayara Bano, 2017, instant triple talaq fails.",
      `<p><strong>Break it down.</strong> Biddat was the form the classical books already disliked, and practice still used. The Supreme Court tests it against the Constitution, not only against fiqh. The instant, irrevocable triple pronouncement does not pass. After this case it is not an available Indian form.</p>
      <p><strong>What this pushed back against.</strong> Treating a disapproved social habit as if the Constitution had to keep protecting it.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Shayara Bano, 2017 — talaq-e-biddat fails constitutional scrutiny. Instant triple talaq is not a living Indian form.</p>`
    ),
    "m-divorce|2019|Parliament": card(
      "Parliament", "2019", "Void, illegal, and a protection order",
      `<div class="tl-flow">
        ${step("1", crossPaper, "Void", "The instant pronouncement does not end the marriage.")}
        ${step("2", paper, "Illegal", "The Act also makes it an offence. Confirm the sections on India Code.")}
        ${step("3", shield, "Protection", "Subsistence and custody orders sit beside the offence.")}
      </div>`,
      "It is 2019. Parliament follows Shayara Bano with the Muslim Women (Protection of Rights on Marriage) Act. The picture has three boxes: the pronouncement is void, it is illegal, and she can ask for protective orders. Say it back: 2019 Act, instant triple talaq is void and illegal.",
      `<p><strong>Break it down.</strong> A constitutional holding is not the same as a criminal statute. The 2019 Act does both jobs. Instant triple talaq does not dissolve the marriage, and pronouncing it is an offence. She is not left only with a judgment. The Act also speaks of allowance and custody. Quote the section from India Code in the hall, not from memory if you are unsure of the number.</p>
      <p><strong>What this pushed back against.</strong> Leaving 2017 as a case without a statutory consequence.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> 2019 Act — instant triple talaq is void and illegal, with protective orders beside the offence.</p>`
    ),
    "e-history|1879|Imperial legislature": card(
      "Imperial legislature", "1879", "Many grades, tied to a court",
      `<div class="tl-cols">${step("1", boxes, "Several grades", "Vakil, pleader, attorney — not one profession.")}${step("2", court, "High Court rules", "Who could appear still depended on the court.")}</div>`,
      "It is 1879. The Legal Practitioners Act tidies the grades of people who could practise. It does not create one national Bar. Say it back: 1879, grades of practitioners, still tied to the court.",
      `<p><strong>Break it down.</strong> Colonial India did not have one word, “advocate,” for everyone who stood up in court. Different grades had different rights. The High Court kept a strong hand on enrolment. That is consolidation, not self-government of a national profession.</p>
      <p><strong>What this pushed back against.</strong> Nothing modern yet. It is the starting picture the later Acts leave behind.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Legal Practitioners Act, 1879 — practitioner grades, enrolment still in the court’s hands.</p>`
    ),
    "e-history|1926|Imperial legislature": card(
      "Imperial legislature", "1926", "A council on each High Court",
      `<div class="tl-cols">${step("1", court, "High Court", "The council is attached to that court.")}${step("2", boxes, "Limited voice", "No all-India roll. No one discipline for the whole country.")}</div>`,
      "It is 1926. The Indian Bar Councils Act gives lawyers a council, but the council sits with a High Court. There is still no single roll for India. Say it back: 1926, Bar Councils, but not yet a national Bar.",
      `<p><strong>Break it down.</strong> “Bar Council” in 1926 does not mean today’s Bar Council of India. Each council is tied to a High Court. Lawyers get some say. They do not yet govern one profession across India, and a lawyer’s right to practise is not uniform.</p>
      <p><strong>What this pushed back against.</strong> Purely official control — a little. It does not yet answer the demand for one Bar.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Indian Bar Councils Act, 1926 — councils at High Courts, limited self-government, no all-India roll.</p>`
    ),
    "e-history|1953|All-India Bar Committee": card(
      "All-India Bar Committee", "1953", "One Bar, on paper first",
      `<div class="tl-flow">
        ${step("1", one, "One Bar", "Not vakil here and pleader there.")}
        ${step("2", shield, "Bar Council of India", "A national body is part of the plan.")}
        ${step("3", person("calm"), "Right to practise", "The same profession in every court.")}
      </div>`,
      "It is 1953. This is a report, not yet an Act. The All-India Bar Committee draws the picture Parliament will paint in 1961: one class of lawyer, a Bar Council of India, a common right to practise. Say it back: 1953 report, the plan for the 1961 Act.",
      `<p><strong>Break it down.</strong> Do not cite 1953 as if it enrolled anyone. It is policy. The Objects and Reasons of the Advocates Act grow out of this report. When a question asks “why the 1961 Act,” this is the drawing that came first.</p>
      <p><strong>What this pushed back against.</strong> Living forever with the 1879 grades and the 1926 court-by-court councils.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> All-India Bar Committee, 1953 — the plan: one Bar, a Bar Council of India, a common right to practise.</p>`
    ),
    "e-history|1961|Parliament": card(
      "Parliament", "1961", "One word: advocate",
      `<div class="tl-flow">
        ${step("1", one, "Advocate", "The old grades are folded into one class.")}
        ${step("2", court, "State Council", "Enrolment happens here.")}
        ${step("3", shield, "Bar Council of India", "Standards, and the roll of the profession.")}
        ${step("4", paper, "Chapter V", "Misconduct. Contempt of court is a different track.")}
      </div>`,
      "It is 1961. The Advocates Act. Remember one picture: a single badge that says advocate, two houses beside it (State Bar Council and Bar Council of India), and a separate door marked contempt. Say it back: Advocates Act, 1961, one class, two councils, misconduct in Chapter V.",
      `<p><strong>Break it down.</strong> After 1961 you do not sort lawyers into vakils and pleaders for the exam. There are advocates. A State Bar Council enrols them. The Bar Council of India sets standards and keeps the all-India picture. Misconduct is dealt with under the Act, especially Chapter V, including section 35. A court’s power to punish contempt is not the same proceeding. Say that they are neighbours, not the same door.</p>
      <p><strong>What this pushed back against.</strong> Grades, and councils that could not speak for one national profession.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Advocates Act, 1961 — one class of advocates; State Bar Councils plus the Bar Council of India; misconduct is statutory; contempt is separate.</p>`
    ),
    "e-strike|1995|Supreme Court": card(
      "Supreme Court", "1995", "Boycott is already unwelcome",
      `<div class="tl-cols">${step("1", crossPaper, "Boycott", "Lawyers staying away is discouraged.")}${step("2", paper, "Not the full rule yet", "Confirm the exact Common Cause cite before you quote it.")}</div>`,
      "It is 1995. The Court is already unhappy with lawyers’ boycotts. Treat this as the atmosphere, not as the finished ratio. The site flags the precise Common Cause citation as something you must verify. Say it back: 1995, boycotts discouraged; 2003 is the case you actually recite.",
      `<p><strong>Break it down.</strong> A strike story in Professional Ethics has a small first step and a large second step. 1995 is the small step: the Court signals that lawyers do not get to shut the court by agreement. Do not build a 20-marker on a citation you have not opened.</p>
      <p><strong>What this pushed back against.</strong> The habit of treating a boycott as an ordinary professional tool. The full “no right” sentence waits for Harish Uppal.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> 1995 — lawyer boycotts are discouraged. Verify the cite. The rule you recite is Harish Uppal, 2003.</p>`
    ),
    "e-strike|2003|Supreme Court": card(
      "Harish Uppal", "2003", "The court sits anyway",
      `<div class="tl-cols">${step("1", crossPaper, "No strike", "Not even a token boycott.")}${step("2", court, "The court proceeds", "A rare one-day pause only for the dignity of the profession, after the Chief Justice or District Judge is consulted.")}</div>`,
      "It is 2003. Ex-Capt. Harish Uppal. Draw a placard that says strike, then cross it out, and draw the courtroom still open. Lawyers have no right to strike or to boycott the court. Say it back: Harish Uppal, 2003, no strike, the court goes on.",
      `<p><strong>Break it down.</strong> A client’s case is not a weapon in a lawyers’ dispute with the government or the judge. The Court says there is no right to strike, and no right to a “symbolic” one-day boycott either. Judges should hear the matters anyway. The only narrow exception discussed is a rare day, for the dignity of the profession, after consultation with the Chief Justice or the District Judge. Staying away can mean costs, and it can mean a misconduct case under section 35 of the Advocates Act.</p>
      <p><strong>A simple example.</strong> The local bar announces that no lawyer will appear on Thursday because of a government notification. Thursday’s board is still called. The client’s liberty or property does not wait in the corridor.</p>
      <p><strong>What this pushed back against.</strong> Calling a boycott a professional right, or a form of freedom of association that can switch the court off.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Harish Uppal, 2003 — no right to strike or boycott; the court must proceed; a one-day dignity exception is rare and consulted.</p>`
    ),
    "a-intro|night-watchman|Laissez-faire State": card(
      "Laissez-faire State", "night-watchman", "A thin State, a thin law",
      `<div class="tl-cols">${step("1", shield, "Police, tax, army", "The night-watchman picture.")}${step("2", paper, "Little discretion", "Few licences, few welfare files.")}</div>`,
      "Start with a thin State. Police, tax, army. There is little for administrative law to control, because there is little administration. Say it back: night-watchman State, little administrative law.",
      `<p><strong>Break it down.</strong> Administrative law grows when the State does more than keep order. If the picture is only police and tax, the later toolkit — rules, tribunals, Lokpal — has not yet been needed.</p><p><strong>What this pushed back against.</strong> Treating administrative law as if it had always been a large subject.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Night-watchman State — a thin government needed little administrative law.</p>`
    ),
    "a-intro|20th c.|Welfare / planning State": card(
      "Welfare / planning State", "20th c.", "The State now writes, decides, and licenses",
      `<div class="tl-cols">${step("1", paper, "Rules", "The executive fills the details.")}${step("2", court, "Tribunals", "Service and tax files leave the ordinary court.")}${step("3", baton, "Discretion", "Licences, transfers, blacklists.")}</div>`,
      "The twentieth-century State plans, rations, and licenses. Departments write rules, decide cases, and use wide discretion. Administrative law is the price of that growth. Say it back: welfare State, then administrative law.",
      `<p><strong>Break it down.</strong> Three pressures: the House has no time, so it delegates; courts drown, so tribunals appear; discretion explodes, so it must be caged. India’s extra layer is a written Constitution with fundamental rights.</p><p><strong>What this pushed back against.</strong> A Dicey hope that discretion would simply disappear.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Welfare State — delegated legislation, tribunals, and discretion are why administrative law grew.</p>`
    ),
    "a-intro|Dicey|A.V. Dicey": card(
      "A.V. Dicey", "Dicey", "One law, ordinary courts",
      `<div class="tl-cols">${step("1", court, "Ordinary courts", "Official and citizen, same judge.")}${step("2", closed, "No French court caste", "Dicey feared droit administratif.")}</div>`,
      "Dicey feared a French-style privileged official and a separate administrative court. India answered with Article 14 and ordinary superior-court writs, not a Conseil d’État. Say it back: Dicey, ordinary courts, not a second court caste.",
      `<p><strong>Break it down.</strong> France built droit administratif. Dicey thought that threatened the Rule of Law. Modern comparison is kinder to France. The Indian landing is still writs in the Supreme Court and High Courts, later plus CAT and Lokpal, still under 226 and 32.</p><p><strong>What this pushed back against.</strong> Copying a separate administrative-court caste as if India had done so.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Dicey feared a privileged official. India kept ordinary superior courts and writs.</p>`
    ),
    "a-intro|1950+|Indian Constitution": card(
      "Indian Constitution", "1950+", "Control through rights and writs",
      `<div class="tl-cols">${step("1", paper, "Arts. 14, 21", "Equality and fair procedure.")}${step("2", court, "Arts. 32, 226", "The writ sockets.")}</div>`,
      "From 1950, Indian administrative law is constitutional law in working clothes. Articles 14, 21, 32 and 226 are the sockets. Later: CAT under 323A, and Lokpal. Say it back: 1950, rights and writs.",
      `<p><strong>Break it down.</strong> There is no single code titled Administrative Law. Control runs through the Constitution, statutes, rules, and judge-made doctrines such as natural justice.</p><p><strong>What this pushed back against.</strong> Looking for one Administrative Procedure Act that India does not have.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Indian administrative law reviews public power through Arts. 14, 21, 32 and 226.</p>`
    ),
    "a-rol|1885|A.V. Dicey": card(
      "A.V. Dicey", "1885", "Three limbs, then the Indian cut",
      `<div class="tl-cols">${step("1", paper, "Supremacy", "No punishment except for a breach proved in court.")}${step("2", court, "Equality", "Official and citizen, ordinary courts.")}${step("3", closed, "Limb 3", "Does not travel to a written Constitution.")}</div>`,
      "Dicey, 1885. Three meanings: supremacy of law, equality before ordinary courts, and a constitution that is the result of ordinary law. Limb 3 does not fit India. Say it back: Dicey, three limbs, limb 3 stays in England.",
      `<p><strong>Break it down.</strong> Limb 1 distrusted discretion. Modern law keeps discretion and cages it. Limb 2 is Article 14. Limb 3 fails because India has a written Constitution and basic-structure review.</p><p><strong>What this pushed back against.</strong> Photocopying Dicey into an Indian 20-marker.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Dicey — supremacy, equality, constitution-from-courts. Limb 3 does not travel.</p>`
    ),
    "a-rol|1973|Kesavananda Bharati": card(
      "Kesavananda Bharati", "1973", "Even an amendment has a ceiling",
      `<div class="tl-cols">${step("1", paper, "Art. 368", "Parliament may amend.")}${step("2", shield, "Basic structure", "It may not destroy the Constitution’s identity.")}</div>`,
      "1973. Kesavananda Bharati. A 13-judge bench: Parliament may amend, and may not destroy the basic structure. Limited government is part of that idea. Say it back: Kesavananda, 1973, basic structure.",
      `<p><strong>Break it down.</strong> Rule of Law here is more than a slogan. Judicial review and limited amending power sit together. This is not a delegated-legislation holding. It is the ceiling above abdication arguments.</p><p><strong>What this pushed back against.</strong> An unlimited amending power.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Kesavananda, 1973 — basic structure. Limited government is part of the Rule of Law.</p>`
    ),
    "a-rol|1974|E.P. Royappa": card(
      "E.P. Royappa", "1974", "Arbitrariness is inequality",
      `<div class="tl-cols">${step("1", person('bad'), "Transfer fight", "Royappa challenged his move from Chief Secretary.")}${step("2", shield, "Art. 14", "Equality is antithetic to arbitrariness.")}</div>`,
      "1974. E.P. Royappa. He lost the transfer petition on the facts. The sentence that survived is Bhagwati J.’s: equality is antithetic to arbitrariness. Say it back: Royappa, arbitrariness equals inequality. Do not say he won.",
      `<p><strong>Break it down.</strong> The Court dismissed the petition. Mala fides were not proved. Administrative law still cites the case because Article 14 now reaches arbitrary State action, not only classification.</p><p><strong>What this pushed back against.</strong> A thin equality that asked only whether two classes were treated alike.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Royappa — petition dismissed on facts; arbitrariness is the antithesis of equality.</p>`
    ),
    "a-rol|1975|Indira Gandhi v. Raj Narain": card(
      "Indira Gandhi v. Raj Narain", "1975", "A tailor-made clause is not a court",
      `<div class="tl-cols">${step("1", court, "Allahabad", "The High Court had set aside the election.")}${step("2", crossPaper, "Art. 329A(4)", "The 39th Amendment tried to validate that one election.")}</div>`,
      "1975. Indira Nehru Gandhi v. Raj Narain. Article 329A(4) tried to validate one election and to treat the High Court judgment as void. The Court struck that clause. Rule of Law is a basic feature. Say it back: 1975, 329A(4), the legislature cannot sit as a court.",
      `<p><strong>Break it down.</strong> A constituent amendment still has to apply a legal norm. Clause (4) applied none. Keep the election-appeal result separate: the Court then heard the appeal under the ordinary election law.</p><p><strong>What this pushed back against.</strong> Winning a pending case by rewriting the Constitution for that one case.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Indira Gandhi v. Raj Narain, 1975 — Art. 329A(4) fell. Rule of Law is a basic feature.</p>`
    ),
    "a-rol|1976|ADM Jabalpur": card(
      "ADM Jabalpur", "1976", "The cautionary tale",
      `<div class="tl-cols">${step("1", closed, "Emergency", "Article 21 enforcement was suspended.")}${step("2", person('bad'), "Habeas shut", "The majority refused the writ. Khanna dissented.")}</div>`,
      "1976. ADM Jabalpur. Emergency. The majority shut habeas corpus. Justice Khanna dissented. Later law refuses this as the meaning of liberty. Say it back: Jabalpur, 1976, do not praise it.",
      `<p><strong>Break it down.</strong> This is a negative illustration. The 44th Amendment and later privacy / liberty cases reject the majority. A Rule of Law answer that treats Jabalpur as living doctrine fails.</p><p><strong>What this pushed back against.</strong> The idea that liberty exists only while the executive is pleased to leave Article 21 open.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> ADM Jabalpur, 1976 — cautionary tale. Later law refuses that burial of habeas corpus.</p>`
    ),
    "a-rol|1978|Maneka Gandhi": card(
      "Maneka Gandhi", "1978", "Fair, just, reasonable",
      `<div class="tl-cols">${step("1", paper, "Passport impounded", "No hearing, and at first no reasons.")}${step("2", shield, "Arts. 14, 19, 21", "Read together. Procedure must be fair.")}</div>`,
      "1978. Maneka Gandhi. Passport impounded without a hearing. Article 21 procedure must be fair, just, and reasonable. Articles 14, 19 and 21 are read together. Say it back: Maneka, 1978, Rule of Law in administrative clothes.",
      `<p><strong>Break it down.</strong> This is the operational Rule of Law for administrative action. Natural justice sits inside Article 21. A 20-marker that never leaves 1885 Dicey fails.</p><p><strong>What this pushed back against.</strong> Gopalan’s watertight compartments, and a procedure that is only a form.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Maneka Gandhi, 1978 — fair, just, reasonable procedure. Arts. 14, 19 and 21 together.</p>`
    ),
    "a-sop|Montesquieu|Montesquieu": card(
      "Montesquieu", "Montesquieu", "Power must check power",
      `<div class="tl-cols">${step("1", paper, "Three functions", "Legislative, executive, judicial.")}${step("2", shield, "Not a US wall", "India uses checks, not air-gaps.")}</div>`,
      "Montesquieu’s picture: three functions, so that power checks power. The US is the hard-wall cousin. England is fusion. India is functional separation with checks. Say it back: Montesquieu, then India — checks, not a wall.",
      `<p><strong>Break it down.</strong> In India the executive sits in the legislature, writes rules, and issues ordinances. Tribunals adjudicate. Those overlaps are admitted. They are why controls exist.</p><p><strong>What this pushed back against.</strong> A student answer that says India copied a US wall.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Montesquieu — three functions. India: functional separation with checks, not a Chinese wall.</p>`
    ),
    "a-sop|1951|In re Delhi Laws Act": card(
      "In re Delhi Laws Act", "1951", "Delegation yes, abdication no",
      `<div class="tl-cols">${step("1", paper, "Policy stays", "The House keeps the essential function.")}${step("2", chain, "Details may go", "Ancillary power may be delegated.")}</div>`,
      "1951. Delhi Laws. Separation of powers does not make all delegated legislation void. Delegation of ancillary power is allowed. Abdication of the essential legislative function is not. Say it back: Delhi Laws, 1951, the SOP bridge.",
      `<p><strong>Break it down.</strong> This is the case that stops the false sentence “SOP means no rules.” The later DL card is the full treatment. Here, use it as the SOP landing.</p><p><strong>What this pushed back against.</strong> Both a ban on all delegation, and a blank cheque to the executive.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Delhi Laws, 1951 — SOP does not void all DL. Abdication is the stop.</p>`
    ),
    "a-sop|1955|Ram Jawaya Kapur": card(
      "Ram Jawaya Kapur", "1955", "Residual executive power, still under the Constitution",
      `<div class="tl-cols">${step("1", paper, "Textbooks", "Punjab published them without a specific Act.")}${step("2", shield, "Still under law", "Residual power is not a power to break a right.")}</div>`,
      "1955. Ram Jawaya Kapur. Private publishers challenged Punjab’s textbook business. The Court said that in a parliamentary system executive power is residual. It still sits under the Constitution, and a law is needed when a right requires it. Say it back: Ram Jawaya, 1955, residual, not unlimited.",
      `<p><strong>Break it down.</strong> SOP in India is not a rigid wall. The executive may act without a prior statute in some administration. It may not infringe a right or a statute.</p><p><strong>What this pushed back against.</strong> “No executive act without a section,” and the opposite error, “the executive may do anything.”</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Ram Jawaya Kapur, 1955 — residual executive power, still under the Constitution.</p>`
    ),
    "a-sop|1997|L. Chandra Kumar": card(
      "L. Chandra Kumar", "1997", "Tribunal first, court review stays",
      `<div class="tl-flow">${step("1", shield, "Tribunal", "Specialised first instance.")}${step("2", court, "High Court", "226 and 227 stay.")}${step("3", paper, "Art. 32", "Not ousted either.")}</div>`,
      "1997. L. Chandra Kumar. A tribunal law cannot oust Articles 226, 227 and 32. That is modern separation of powers: specialised queue yes, last word on the Constitution, no. Say it back: Chandra Kumar, review stays.",
      `<p><strong>Break it down.</strong> Use this on the SOP card as the modern check. The CAT card carries the full chronology with Sampath Kumar.</p><p><strong>What this pushed back against.</strong> A statute that tried to make the tribunal the last court.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Chandra Kumar, 1997 — tribunal first, High Court review stays.</p>`
    ),
    "a-nj|1852|Dimes": card(
      "Dimes", "1852", "A shareholding is enough",
      `<div class="tl-cols">${step("1", person('bad'), "Lord Cottenham", "He held shares in the canal company.")}${step("2", crossPaper, "Decrees set aside", "Pecuniary interest disqualifies.")}</div>`,
      "1852. Dimes v. Grand Junction Canal. The Lord Chancellor held shares in the company whose case he heard. The House of Lords set his decrees aside. Nobody had to prove actual bias. Say it back: Dimes, 1852, pecuniary bias.",
      `<p><strong>Break it down.</strong> Nemo judex: no one a judge in his own cause. Pecuniary bias is the strictest box. A small money interest is enough. Pair with Kraipak for the Indian selection-board picture.</p><p><strong>What this pushed back against.</strong> “He was not actually influenced, so the order stands.”</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Dimes, 1852 — pecuniary interest disqualifies, even without proof of actual bias.</p>`
    ),
    "a-nj|1964|Ridge v. Baldwin": card(
      "Ridge v. Baldwin", "1964", "Dismissed unheard",
      `<div class="tl-cols">${step("1", person('bad'), "Chief Constable", "Ridge was dismissed without a hearing.")}${step("2", court, "House of Lords", "Natural justice revived.")}</div>`,
      "1964. Ridge v. Baldwin. A Chief Constable was dismissed without being heard on the dismissal. The House of Lords revived audi alteram partem. Say it back: Ridge, 1964, hear before dismissal.",
      `<p><strong>Break it down.</strong> Comparative support for Indian natural justice. Notice of the case, and a real chance to answer. Pair with Kraipak and Maneka. It is not an Indian section.</p><p><strong>What this pushed back against.</strong> Treating dismissal from office as a purely domestic matter with no hearing.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Ridge v. Baldwin, 1964 — dismissal without a hearing breached natural justice.</p>`
    ),
    "a-nj|1969|A.K. Kraipak": card(
      "A.K. Kraipak", "1969", "The wall fell",
      `<div class="tl-cols">${step("1", person('bad'), "Candidate on the board", "Naqishbund sat on the selection board.")}${step("2", shield, "NJ for administration", "Rights were affected. The selection fell.")}</div>`,
      "1969. A.K. Kraipak. A selection-board member was himself in the zone of interest. The Court refused the old wall: natural justice is not only for quasi-judicial acts. Say it back: Kraipak, 1969, NJ for administrative action with civil consequences.",
      `<p><strong>Break it down.</strong> If time is short, this is the one-case landing on the NJ card. Bias on a selection board is a certiorari flavour. The petitioners won.</p><p><strong>What this pushed back against.</strong> “This was only administrative, so no hearing and no bias rule.”</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Kraipak, 1969 — natural justice applies to administrative action affecting rights.</p>`
    ),
    "a-nj|1978|Maneka Gandhi": card(
      "Maneka Gandhi", "1978", "Fair procedure is constitutional",
      `<div class="tl-cols">${step("1", paper, "Passport", "Impounded in the public interest.")}${step("2", shield, "Art. 21", "Fair, just, reasonable. A later hearing is a poor substitute.")}</div>`,
      "1978. Maneka Gandhi. Even a passport impoundment needs fair procedure. Natural justice now sits inside Article 21. Say it back: Maneka, hearing before civil consequences.",
      `<p><strong>Break it down.</strong> Post-decisional hearing is exceptional. Use it only where a prior hearing would defeat the object, and even then the later hearing must be prompt and real.</p><p><strong>What this pushed back against.</strong> “Public interest” as a reason to skip the hearing.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Maneka, 1978 — fair procedure under Art. 21. NJ is constitutional.</p>`
    ),
    "a-nj|1981|Swadeshi Cotton": card(
      "Swadeshi Cotton", "1981", "Hear first, if you can",
      `<div class="tl-cols">${step("1", closed, "Takeover", "Mills taken over under IDRA s. 18AA, unheard.")}${step("2", door, "Prior hearing", "The rule, where practicable. A later hearing must still be real.")}</div>`,
      "1981. Swadeshi Cotton Mills. Management taken over without a prior hearing. The majority: section 18AA does not universally exclude audi alteram partem. A later cancellation remedy is a poor substitute. Say it back: Swadeshi Cotton, 1981, prior hearing is the rule.",
      `<p><strong>Break it down.</strong> The mills won on the hearing point. The order was not immediately quashed, because the Government undertook a full fresh hearing. Emergency can postpone a hearing. It does not erase the duty.</p><p><strong>What this pushed back against.</strong> “The statute is urgent, so nobody need be heard.”</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Swadeshi Cotton, 1981 — prior hearing is the rule; a later hearing is the exception, and must be real.</p>`
    ),
    "a-writs|1950|Constitution": card(
      "Constitution", "1950", "Two sockets",
      `<div class="tl-cols">${step("1", court, "Art. 32", "Supreme Court. Fundamental rights. Itself an FR.")}${step("2", door, "Art. 226", "High Court. FRs and any other purpose.")}</div>`,
      "1950. Articles 32 and 226. Writs become constitutional remedies. 32 is narrower in subject and higher in court. 226 is wider. Article 136 is special leave, not a sixth writ. Say it back: 32 = SC + FR. 226 = HC + FR + any other purpose.",
      `<p><strong>Break it down.</strong> English prerogative writs were constitutionalised. 226 is discretionary. Delay and alternative remedy are self-restraint, not an ouster. Chandra Kumar: 226 cannot be ousted.</p><p><strong>What this pushed back against.</strong> Treating writs as only English leftovers, or treating 32 and 226 as identical.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Art. 32 — SC and fundamental rights. Art. 226 — HC, FRs and any other purpose.</p>`
    ),
    "a-writs|1955|Hari Vishnu Kamath": card(
      "Hari Vishnu Kamath", "1955", "Certiorari quashes",
      `<div class="tl-cols">${step("1", paper, "Wrong ballots", "Assembly papers counted in a Lok Sabha poll.")}${step("2", court, "Certiorari", "Error apparent. Election set aside.")}</div>`,
      "1955. Hari Vishnu Kamath. Wrongly marked ballot papers had been counted. The Supreme Court used certiorari: jurisdiction, natural justice, error of law apparent on the face. Supervisory, not an appeal on facts. Kamath won. Say it back: Kamath, certiorari, after the order.",
      `<p><strong>Break it down.</strong> Prohibition stops a live proceeding. Certiorari quashes a finished order. Same target, different timing. Often both are prayed in the alternative.</p><p><strong>What this pushed back against.</strong> Using certiorari as a full appeal on facts.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Hari Vishnu Kamath, 1955 — certiorari for jurisdiction, NJ, or error apparent. Not an appeal.</p>`
    ),
    "a-writs|1965|University of Mysore": card(
      "University of Mysore", "1965", "By what authority?",
      `<div class="tl-cols">${step("1", person('good'), "Reader appointed", "Gowda held a Durham Master’s degree.")}${step("2", court, "Quo warranto", "Public office + usurper. On these facts the appointment stood.")}</div>`,
      "1965. University of Mysore v. C.D. Govinda Rao. Quo warranto asks by what authority a person holds a public office. The High Court had quashed a Reader’s appointment. The Supreme Court restored it: the degree could be treated as equivalent, and academic experts get deference. Say it back: Mysore, quo warranto, public office.",
      `<p><strong>Break it down.</strong> The office must be public and substantive. The holder must lack legal authority. A private company post is not this writ. Relator need not show a personal injury in the strict sense.</p><p><strong>What this pushed back against.</strong> Using quo warranto as a second interview for a university post.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> University of Mysore — quo warranto needs a public office and a usurper. On these facts the Reader stayed.</p>`
    ),
    "a-writs|1969|Kraipak / Praga Tools": card(
      "Kraipak / Praga Tools", "1969", "Match the writ to the wrong",
      `<div class="tl-cols">${step("1", shield, "Kraipak", "A natural-justice breach is a certiorari flavour.")}${step("2", closed, "Praga Tools", "No mandamus without a public duty.")}</div>`,
      "1969. Two limits. Kraipak: bias in administrative selection is a certiorari ground. Praga Tools: mandamus failed against a company with no public duty. The company won that appeal. Say it back: match the writ to the wrong.",
      `<p><strong>Break it down.</strong> Mandamus commands a public duty. Certiorari quashes for jurisdiction, NJ, or error apparent. Do not ask mandamus to unwind a private employment settlement.</p><p><strong>What this pushed back against.</strong> Treating every writ as interchangeable.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> 1969 — Kraipak for NJ / certiorari. Praga Tools — mandamus needs a public duty.</p>`
    ),
    "a-writs|1976|ADM Jabalpur": card(
      "ADM Jabalpur", "1976", "Habeas is not a favour",
      `<div class="tl-cols">${step("1", closed, "Emergency", "Majority shut habeas corpus.")}${step("2", shield, "Later law", "That burial of habeas is refused.")}</div>`,
      "1976. ADM Jabalpur. The cautionary tale on the habeas card. Kanu Sanyal, 1973, is the procedure point: Article 32 habeas may be heard without producing the detenu. Say it back: Jabalpur warns; habeas tests detention.",
      `<p><strong>Break it down.</strong> Habeas corpus tests legality of detention. It is urgent. Preventive-detention statutes try to narrow it. Do not praise Jabalpur.</p><p><strong>What this pushed back against.</strong> Treating habeas as switched off whenever the executive says so.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> ADM Jabalpur — negative illustration on habeas. Later law refuses that result.</p>`
    ),
    "a-pil|1979|Hussainara Khatoon": card(
      "Hussainara Khatoon", "1979", "The under-trial can be seen",
      `<div class="tl-cols">${step("1", person('bad'), "Years in jail", "Awaiting trial, often for petty offences.")}${step("2", shield, "Art. 21", "Speedy trial. Release on personal bond.")}</div>`,
      "1979. Hussainara Khatoon. Under-trial prisoners in Bihar. Speedy trial is implicit in Article 21. The Court directed release on personal bond. Say it back: Hussainara, speedy trial, early PIL.",
      `<p><strong>Break it down.</strong> Classical standing cannot see the under-trial. The petition was habeas / Article 32. Pair with Maneka: procedure must be fair.</p><p><strong>What this pushed back against.</strong> A justice system that kept people in jail for years before trial.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Hussainara Khatoon, 1979 — speedy trial is part of Art. 21. Early PIL.</p>`
    ),
    "a-pil|1981|S.P. Gupta": card(
      "S.P. Gupta", "1981", "Standing for a public injury",
      `<div class="tl-cols">${step("1", door, "Locus loosened", "A member of the public may move for a public wrong.")}${step("2", paper, "Standing slice only", "Gupta is also a judges case. Keep that slice off this card.")}</div>`,
      "1981. S.P. Gupta. For a public injury, standing opened. Use only the standing slice on this card. Say it back: Gupta, liberal locus.",
      `<p><strong>Break it down.</strong> Later cases tightened this. Chaufal is the filter. Liberal standing is not “anyone can file anything.”</p><p><strong>What this pushed back against.</strong> A rule that only the personally injured right-holder may sue, even when victims cannot sue.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> S.P. Gupta, 1981 — liberal standing for public injury. Use the standing slice only.</p>`
    ),
    "a-pil|1984|Bandhua Mukti Morcha": card(
      "Bandhua Mukti Morcha", "1984", "A letter can be a petition",
      `<div class="tl-cols">${step("1", paper, "Letter", "Faridabad quarries. Bonded labour.")}${step("2", court, "Art. 32", "Letter treated as a writ. Commission appointed.")}</div>`,
      "1984. Bandhua Mukti Morcha. A letter about bonded labourers was treated as a writ petition. Articles 21 and 23. The petitioners won. Say it back: Bandhua, epistolary jurisdiction.",
      `<p><strong>Break it down.</strong> Epistolary means a letter treated as a petition. The Court appointed a commission. Forced labour raises a presumption of bonded labour, rebuttable by the employer or the State.</p><p><strong>What this pushed back against.</strong> “No formal petition, no case,” when the victims cannot file one.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Bandhua Mukti Morcha — letter treated as a petition. Bonded labour. Arts. 21 and 23.</p>`
    ),
    "a-pil|1985|Olga Tellis": card(
      "Olga Tellis", "1985", "Livelihood, and no right to encroach",
      `<div class="tl-cols">${step("1", person('good'), "Pavement dwellers", "Livelihood sits inside Art. 21.")}${step("2", closed, "No pavement right", "Procedure still matters. Mixed result.")}</div>`,
      "1985. Olga Tellis. Pavement dwellers. Article 21 includes livelihood. There is no fundamental right to encroach on a pavement. The municipal power was read as enabling, and eviction was deferred. Say it back: Olga Tellis, livelihood, procedure, mixed result.",
      `<p><strong>Break it down.</strong> Do not recite this as a right to occupy the pavement. Do recite it as livelihood plus fair procedure before deprivation.</p><p><strong>What this pushed back against.</strong> Eviction as if livelihood were invisible, and the opposite error that encroachment is a fundamental right.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Olga Tellis, 1985 — livelihood is Art. 21 neighbourhood. No right to encroach. Procedure still matters.</p>`
    ),
    "a-pil|1997|Vishaka": card(
      "Vishaka", "1997", "Guidelines in a statutory vacuum",
      `<div class="tl-cols">${step("1", person('bad'), "No workplace statute", "Harassment had no Indian code.")}${step("2", paper, "Guidelines", "Arts. 14, 15, 19, 21, and CEDAW as an aid.")}</div>`,
      "1997. Vishaka. No statute then laid down a workplace sexual-harassment code. The Court filled the gap with guidelines until Parliament legislated. Say it back: Vishaka, guidelines in a vacuum.",
      `<p><strong>Break it down.</strong> PIL can fill a gap. It does not turn a convention into a statute by itself. The later POSH Act 2013 is the statute. The petitioners succeeded.</p><p><strong>What this pushed back against.</strong> “No Act, so no remedy.”</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Vishaka, 1997 — guidelines in a statutory vacuum. PIL plus Arts. 14, 15, 19, 21.</p>`
    ),
    "a-pil|1998|Vineet Narain": card(
      "Vineet Narain", "1998", "The case stays alive",
      `<div class="tl-cols">${step("1", paper, "Jain diaries", "Payments recorded. Investigation stalled.")}${step("2", court, "Continuing mandamus", "Monitor until chargesheet. CBI / CVC directions.")}</div>`,
      "Judgment 18 December 1997, reported (1998) 1 SCC 226. Vineet Narain. Hawala and the Jain diaries. Agencies had not investigated. The Court kept the case alive and monitored until a chargesheet. Say it back: Vineet Narain, continuing mandamus.",
      `<p><strong>Break it down.</strong> A one-time mandamus would have been futile. Monitoring ended when the ordinary criminal process took over. This is a writ-court case, not a Lokpal inquiry.</p><p><strong>What this pushed back against.</strong> An investigation that never starts because the names are powerful.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Vineet Narain — continuing mandamus. The Court monitored CBI until chargesheet.</p>`
    ),
    "a-pil|2010|Balwant Singh Chaufal": card(
      "Balwant Singh Chaufal", "2010", "Filter the camouflage",
      `<div class="tl-cols">${step("1", shield, "Bona fides", "Public injury, not a private grudge.")}${step("2", crossPaper, "Costs", "A camouflaged PIL can be dismissed with costs.")}</div>`,
      "2010. State of Uttaranchal v. Balwant Singh Chaufal. The Court laid down a filter: bona fides, material facts, and costs for abuse. Quote any numbered guideline only from the judgment. Say it back: Chaufal, 2010, misuse filter.",
      `<p><strong>Break it down.</strong> The second half of every PIL answer is mandatory. The court is not a second government. PIL is not a service-promotion quarrel or a corporate war.</p><p><strong>What this pushed back against.</strong> Gupta’s open door used as a costume for a private fight.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Chaufal, 2010 — bona fides, material facts, costs. Liberal standing is not a licence.</p>`
    ),
    "a-lokpal|1809|Sweden": card(
      "Sweden", "1809", "The ancestor",
      `<div class="tl-cols">${step("1", person('good'), "Ombudsman", "A parliamentary officer watches the administration.")}${step("2", paper, "Not a court", "Inquiry and report, not a jail sentence.")}</div>`,
      "1809. Sweden. The modern ombudsman: a high officer who watches the administration. Lokpal and Lokayukta are the Indian cousins. Say it back: Sweden, 1809, ombudsman idea.",
      `<p><strong>Break it down.</strong> An ombudsman receives complaints, inquires, and recommends or triggers prosecution. It is a non-writ control of the executive. It is not a High Court and not a criminal court.</p><p><strong>What this pushed back against.</strong> Leaving every grievance to a lawsuit the citizen will never file.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Sweden, 1809 — ombudsman. Ancestor of Lokpal and Lokayukta.</p>`
    ),
    "a-lokpal|1966|First ARC": card(
      "First ARC", "1966", "India names the office",
      `<div class="tl-cols">${step("1", paper, "Lokpal", "Centre.")}${step("2", paper, "Lokayukta", "States.")}</div>`,
      "1966. The First Administrative Reforms Commission recommended a Lokpal at the Centre and Lokayuktas in the States. This is the Indian policy birth. Say it back: 1966 ARC, Lokpal plus Lokayukta.",
      `<p><strong>Break it down.</strong> Recite 1966 before 2013. The office then waited decades for a Central statute. States moved first.</p><p><strong>What this pushed back against.</strong> Treating Lokpal as if it began in 2011 or 2013 with no Indian history.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> First ARC, 1966 — recommended Lokpal and Lokayuktas.</p>`
    ),
    "a-lokpal|1968+|Parliament": card(
      "Parliament", "1968+", "Bills that lapsed",
      `<div class="tl-cols">${step("1", paper, "1968 Bill", "A Central Lokpal Bill is introduced.")}${step("2", crossPaper, "Lapse", "Later Bills die with the Lok Sabha.")}</div>`,
      "From 1968, Parliament saw Lokpal Bills. They lapsed with the House. Recite “from 1968, several Bills failed,” not a guessed list of every year. Say it back: 1968 onwards, Bills lapse.",
      `<p><strong>Break it down.</strong> A Bill that dies with the Lok Sabha does not create an office. That is why States, including UP in 1975, had Lokayuktas while the Centre still had none.</p><p><strong>What this pushed back against.</strong> Inventing a year for every failed Bill.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> From 1968, Central Lokpal Bills lapsed. The office stayed a Bill for decades.</p>`
    ),
    "a-lokpal|1971|Maharashtra": card(
      "Maharashtra", "1971", "A State moves first",
      `<div class="tl-cols">${step("1", door, "First State Lokayukta", "Maharashtra, 1971.")}${step("2", closed, "Not UP law", "Contrast only. CCS wants the 1975 UP Act.")}</div>`,
      "1971. Maharashtra sets up the first State Lokayukta. Use it as contrast. Do not recite Maharashtra as if it were Uttar Pradesh law. Say it back: 1971 Maharashtra, first State, not the CCS statute.",
      `<p><strong>Break it down.</strong> States moved before the Centre. The Meerut paper wants UP. Name Maharashtra in one line, then go to 1975.</p><p><strong>What this pushed back against.</strong> Copying another State’s Act into a UP answer.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Maharashtra, 1971 — first State Lokayukta. Teaching contrast. UP law is 1975.</p>`
    ),
    "a-lokpal|1975|Uttar Pradesh": card(
      "Uttar Pradesh", "1975", "The Meerut statute",
      `<div class="tl-cols">${step("1", paper, "U.P. Act 42 of 1975", "Lokayukta and Up-Lokayuktas.")}${step("2", shield, "s. 2(g)", "Minister means other than the Chief Minister.")}${step("3", court, "s. 12", "Report and recommendation, not a jail sentence.")}</div>`,
      "1975. Uttar Pradesh Lokayukta and Up-Lokayuktas Act. Presidential assent 7 September 1975. The Chief Minister is outside the section 2(g) definition of minister. After inquiry, the Lokayukta reports to the competent authority. Say it back: UP 1975, CM outside, recommendation not decree.",
      `<p><strong>Break it down.</strong> CCS is a Meerut paper. Name this Act. Do not copy the Central Act and write that the UP CM is covered. If the competent authority’s action is unsatisfactory, a special report may go to the Governor and be laid before the Legislature.</p><p><strong>What this pushed back against.</strong> Reciting another State’s Lokayukta, or treating the UP Lokayukta as a criminal court.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> UP Lokayukta Act, 1975 — State ombudsman. CM outside s. 2(g). s. 12 is a recommendation.</p>`
    ),
    "a-lokpal|2011|Public agitation": card(
      "Public agitation", "2011", "The stalled law returns to the street",
      `<div class="tl-cols">${step("1", person('good'), "Jan Lokpal", "Public agitation, 2011.")}${step("2", paper, "History", "Describe it as history, not as a campaign speech.")}</div>`,
      "2011. The India Against Corruption / Jan Lokpal agitation put the stalled Central law back on the street. In an exam, this is history. It is not a campaign speech. Say it back: 2011, agitation, then the 2013 Act.",
      `<p><strong>Break it down.</strong> The Bills had lapsed for decades. The agitation is why the 2013 Act is politically intelligible. The legal office still dates from the statute, not from the street.</p><p><strong>What this pushed back against.</strong> Skipping 1966 and 1975 and starting the story in 2011.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> 2011 — public agitation. History. The statute is 2013, in force January 2014.</p>`
    ),
    "a-lokpal|2013|Parliament": card(
      "Parliament", "2013", "The Central office finally has a statute",
      `<div class="tl-cols">${step("1", paper, "Assent 1 Jan 2014", "In force 16 Jan 2014. Act 1 of 2014.")}${step("2", shield, "s. 3 and s. 4", "Chairperson + up to 8 Members. Selection committee.")}${step("3", court, "s. 14", "PM covered, with safeguards.")}</div>`,
      "The Lokpal and Lokayuktas Act, 2013, received assent on 1 January 2014 and came into force on 16 January 2014. Chairperson and not more than eight Members. Half the Members judicial. Half from SC, ST, OBC, minorities, women. The Prime Minister is covered, with safeguards. Section 63: States to set up a Lokayukta within one year. Say it back: 2013 Act, January 2014, PM with safeguards.",
      `<p><strong>Break it down.</strong> Selection committee: Prime Minister, Speaker, Leader of Opposition, CJI or a nominated SC judge, one eminent jurist. Inquiry Wing and Prosecution Wing. Section 25: superintendence of CBI in referred cases. Lokpal does not jail. The Special Court decides guilt. Common Cause (2017) 7 SCC 158: a truncated Selection Committee could still recommend.</p><p><strong>What this pushed back against.</strong> “PM is outside Lokpal,” and “Lokpal is the CBI with a new name.”</p><p class="tl-exam-line"><strong>One line for the exam.</strong> Lokpal Act — assent 1 Jan 2014, in force 16 Jan 2014. PM covered with s. 14 safeguards. Not a court.</p>`
    ),
    "a-lokpal|2019|First Lokpal": card(
      "First Lokpal", "2019", "A chair, at last",
      `<div class="tl-cols">${step("1", person('good'), "Justice Pinaki Chandra Ghose", "Appointed 19 March 2019. Charge 23 March 2019.")}${step("2", clock, "2014 to 2019", "A statute without a sitting office was not yet a control.")}</div>`,
      "March 2019. Justice Pinaki Chandra Ghose is appointed India’s first Lokpal. He assumed charge on 23 March 2019. The gap from January 2014 to March 2019 is the critique: a statute without a sitting office is not yet a control. Say it back: first Lokpal, March 2019.",
      `<p><strong>Break it down.</strong> Recite the rail: 1809, 1966, 1968 Bills, 1971 Maharashtra, 1975 UP, 2011, January 2014, March 2019. Then the 2013 skeleton. Then UP 1975. Then writ vs Lokpal vs CAT vs CBI.</p><p><strong>What this pushed back against.</strong> Treating the 2014 commencement as if the chair had been filled that day.</p><p class="tl-exam-line"><strong>One line for the exam.</strong> First Lokpal — Justice Pinaki Chandra Ghose, March 2019. The empty chair is the critique.</p>`
    ),
    "a-tribunals|1976|42nd Amendment": card(
      "42nd Amendment", "1976", "Two sockets in the Constitution",
      `<div class="tl-cols">${step("1", paper, "Article 323A", "A socket for service tribunals.")}${step("2", paper, "Article 323B", "Sockets for other tribunals. The text also tried to keep ordinary courts out.")}</div>`,
      "It is 1976. The 42nd Amendment writes Articles 323A and 323B into the Constitution. Picture two empty sockets waiting for a tribunal statute, with a sign that tries to send High Courts away. Say it back: 1976, 323A and 323B.",
      `<p><strong>Break it down.</strong> A tribunal is a body outside the ordinary courts, set up to decide a special class of disputes. 323A is about service matters — government employees. 323B lists other subjects Parliament or a State may assign to tribunals. The amendment also allowed clauses that excluded the High Court’s writ. That exclusion is the part L. Chandra Kumar later cuts down.</p>
      <p><strong>What this pushed back against.</strong> Leaving every service dispute on the ordinary High Court docket, with no constitutional permission for a specialist forum.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> 42nd Amendment, 1976 — Articles 323A and 323B create constitutional sockets for tribunals, including clauses that tried to exclude the courts.</p>`
    ),
    "a-tribunals|1985|Parliament": card(
      "Parliament", "1985", "CAT takes the Union service file",
      `<div class="tl-cols">${step("1", court, "Ordinary court", "Too many service cases.")}${step("2", shield, "CAT", "Central Administrative Tribunal. The Union service forum.")}</div>`,
      "It is 1985. The Administrative Tribunals Act builds the Central Administrative Tribunal. Union service disputes get a specialist door. Say it back: CAT, 1985, Union service forum.",
      `<p><strong>Break it down.</strong> Article 323A had been the socket. The 1985 Act is the machine plugged into it. CAT is not a High Court, and it is not a department of the ministry. It is the forum for Union service matters the Act assigns to it. The hope was expertise and speed.</p>
      <p><strong>What this pushed back against.</strong> Every promotion, pension, and dismissal case beginning as a writ in the High Court.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Administrative Tribunals Act, 1985 — CAT is the forum for Union service disputes.</p>`
    ),
    "a-tribunals|1987|Supreme Court": card(
      "S.P. Sampath Kumar", "1987", "A substitute, if it is good enough",
      `<div class="tl-cols">${step("1", shield, "CAT can stand in", "Upheld as an alternative, if the conditions of a real forum are met.")}${step("2", closed, "High Court still looks shut", "The ouster of Article 226 is not yet rejected.")}</div>`,
      "It is 1987. S.P. Sampath Kumar accepts CAT as a substitute mechanism, with conditions. The picture still has the High Court door looking closed. That is the part 1997 will reopen. Say it back: Sampath Kumar, 1987, CAT upheld as a substitute.",
      `<p><strong>Break it down.</strong> The challenge was: can Parliament send service cases to a tribunal and tell the High Court to keep out? Sampath Kumar says yes, if the tribunal is a real substitute — independent enough, and able to do the job. The Court does not yet say that Article 226 itself can never be removed.</p>
      <p><strong>What this pushed back against.</strong> A blanket attack that said any tribunal in place of the High Court is unconstitutional. It does not give you the final word. Chandra Kumar does.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Sampath Kumar, 1987 — CAT can be an effective substitute. The High Court ouster is still alive.</p>`
    ),
    "a-tribunals|1997|Supreme Court": card(
      "L. Chandra Kumar", "1997", "Tribunal first, High Court still there",
      `<div class="tl-flow">
        ${step("1", shield, "Tribunal", "Go here first. Specialist queue.")}
        ${step("2", court, "High Court", "Articles 226 and 227 stay. They are part of the basic structure.")}
        ${step("3", paper, "Article 32", "The Supreme Court’s writ is not ousted either.")}
      </div>`,
      "It is 1997. L. Chandra Kumar. Draw a path, not a wall. The case starts at the tribunal. It can still reach the High Court. Judicial review under Articles 226, 227, and 32 cannot be taken away. Say it back: Chandra Kumar, 1997, tribunal first, then the High Court.",
      `<p><strong>Break it down.</strong> “Basic structure” here means a part of the Constitution that an amendment cannot destroy. The Court puts judicial review in that category. So a clause that says “no High Court” is void. Tribunals remain useful. They are not the last word, and they are not a substitute that deletes the writ. You go to the tribunal first. A challenge to the tribunal’s decision lies to a Division Bench of the High Court under 226 and 227.</p>
      <p><strong>What this pushed back against.</strong> Sampath Kumar’s comfort with ousting the High Court, and the exclusion clauses written in 1976.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> L. Chandra Kumar, 1997 — Articles 226, 227, and 32 cannot be ousted. Tribunal first, then the High Court.</p>`
    ),
    "a-delegated|1932|Donoughmore Committee": card(
      "Donoughmore Committee", "1932", "Keep the machine, name the brakes",
      `<div class="tl-cols">${step("1", clock, "Parliament is full", "Ministers are already writing the details.")}${step("2", paper, "Do not kill DL", "Publish it, lay it, let a court see it.")}</div>`,
      "It is 1932. The UK Committee on Ministers’ Powers looks at a House that no longer writes every rule. It does not tell Parliament to take the pen back. It names the brakes: publication, laying on the table, judicial review. Independent India inherits that anxiety, not a ban. Say it back: Donoughmore, 1932, DL is inevitable, uncontrolled DL is not.",
      `<p><strong>Break it down.</strong> Nineteenth-century Dicey treated wide ministerial law-making as a threat to the Rule of Law. By 1932 the welfare State had already made that stance look antique. Donoughmore’s job is to admit the practice and to list the controls. India never copied the report as a statute. The three boxes you recite — parliamentary, procedural, judicial — are the same family of brakes.</p>
      <p><strong>What this pushed back against.</strong> Two opposite fantasies: “the executive may not make law at all,” and “once Parliament is busy, nobody watches the rules.”</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Donoughmore, 1932 — DL stays; publication, laying, and review are the brakes India still recites.</p>`
    ),
    "a-delegated|1951|In re Delhi Laws Act": card(
      "In re Delhi Laws Act", "1951", "Delegation yes, abdication no",
      `<div class="tl-cols">${step("1", paper, "Parent keeps policy", "Legislature must set the policy and a standard.")}${step("2", chain, "Delegate fills details", "Extension and ancillary rules may be handed on.")}${step("3", closed, "No blank cheque", "The essential legislative function cannot be given away.")}</div>`,
      "It is 1951. Seven judges. Part C States need laws. Parliament lets the executive extend and modify existing Acts. The Court splits the picture: you may delegate the filling-in; you may not abdicate the essential legislative function. Policy and a standard stay with the House. Say it back: Delhi Laws, 1951, delegation yes, abdication no.",
      `<p><strong>Break it down.</strong> This is the fountain, not a side-note. The Constitution has no separate “delegated legislation” article. Power to make law sits in Articles 245–246. The Court reads a practical permission to let the executive write details, and a constitutional stop: the legislature must still decide the policy and leave an intelligible principle. Later cases are footnotes to that split — Bagla and Gwalior Rayon on the save, Hamdard on the fail, Rajnarain on not rewriting the Act.</p>
      <p><strong>What this pushed back against.</strong> Both “any delegation is unconstitutional” and “Parliament may hand the whole pen to a Minister.”</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> In re Delhi Laws Act, 1951 — delegation of ancillary power, yes; abdication of the essential legislative function, no.</p>`
    ),
    "a-delegated|1954|Rajnarain Singh": card(
      "Rajnarain Singh", "1954", "Switch the light; do not rewire the house",
      `<div class="tl-cols">${step("1", door, "Extend to a new room", "Pulling a trigger / notifying an area can be allowed.")}${step("2", crossPaper, "Do not rewrite the Act", "Essential features are not a Minister’s to modify.")}</div>`,
      "It is 1954. Patna Administration. The executive is asked to extend a law to an area, and tempted to change what the law actually does. The Court allows the trigger. It does not allow modification of essential features. Picture: you may switch the light on for a new room; you may not rewire the house. Say it back: Rajnarain, 1954, extension yes, essential modification no.",
      `<p><strong>Break it down.</strong> This is the home of two exam labels. <em>Conditional legislation</em> — the legislature has already written the law; the executive finds a fact or pulls a trigger (a date, an area). That is less objectionable than true delegated legislation. A <em>Henry VIII</em> clause — power to modify the parent Act itself — is the dangerous extra. Delhi Laws had already been uneasy about it. Rajnarain makes the working rule: extension is one thing; changing the essential features is abdication by another name. Same year, <em>Harishankar Bagla</em> saves a wide “necessary or expedient” clause because the Essential Supplies Act already stated the policy. Pair them: wide words can live; rewriting the Act cannot.</p>
      <p><strong>What this pushed back against.</strong> Treating every notification as a free rewrite of the parent.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Rajnarain Singh, 1954 — you may extend an Act to a new area; you may not modify its essential features.</p>`
    ),
    "a-delegated|1960|Hamdard Dawakhana": card(
      "Hamdard Dawakhana", "1960", "A blank line is not a standard",
      `<div class="tl-cols">${step("1", paper, "The Act lists diseases", "Parliament named some.")}${step("2", crossPaper, "“Or any other disease”", "The executive could fill the blank. No intelligible principle.")}</div>`,
      "It is 1960. Drugs and Magic Remedies. Parliament lists diseases whose advertisements are restricted, then adds “or any other disease.” That blank is not a policy. It is a cheque. The Court treats it as excessive delegation (there is also a speech/trade overlay — do not collapse the two heads). Say it back: Hamdard, 1960, no standard, clause dies.",
      `<p><strong>Break it down.</strong> Excessive delegation is the name for a parent that did not keep the essential legislative function. The test is not “are the words wide?” Bagla’s words were wide and lived, because the policy was elsewhere in the Act. Hamdard’s tag-on phrase left the executive to decide <em>which</em> diseases would be covered. That choice was the policy. Flag <strong>VERIFY</strong> if you need the exact statutory words or the Article 19 holding in the hall — the teaching use of the case is the failed-standard specimen.</p>
      <p><strong>What this pushed back against.</strong> “Parliament mentioned a topic, so anything the executive adds on that topic is fine.”</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Hamdard Dawakhana, 1960 — “or any other disease” had no intelligible standard. Excessive delegation.</p>`
    ),
    "a-delegated|1974|Gwalior Rayon": card(
      "Gwalior Rayon", "1974", "Can the court see a standard?",
      `<div class="tl-cols">${step("1", paper, "Read the whole Act", "Preamble, scheme, other sections.")}${step("2", shield, "Intelligible principle", "If a policy is visible, the delegation lives.")}</div>`,
      "It is 1974. Gwalior Rayon. The exam phrase arrives: <em>intelligible principle</em>. The court does not hunt for a single magic subsection. It reads the Act as a whole. If a policy and a standard can be seen, the first hop lives. Say it back: Gwalior Rayon, 1974, intelligible principle.",
      `<p><strong>Break it down.</strong> This is the save-side of Hamdard. Delhi Laws required the legislature to keep the essential function. Gwalior Rayon tells you how a later court looks for it: not “did one clause say ‘policy’,” but “can a reader of the Act know what the delegate is supposed to be doing?” Taxing clauses still get extra caution in the teaching. Do not recite this case as a licence for a blank cheque.</p>
      <p><strong>What this pushed back against.</strong> Striking every wide rule-making clause just because it used words like “as it deems fit,” without reading the rest of the statute.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Gwalior Rayon, 1974 — if the court can read an intelligible principle from the Act, the delegation stands.</p>`
    ),
    "a-delegated|1986|A.K. Roy": card(
      "A.K. Roy", "1986", "The authorised mind cannot photocopy the key",
      `<div class="tl-flow">${step("1", paper, "Parent", "Prosecution needs written consent of the Government or a person it authorises.")}${step("2", person("good"), "Authorised officer", "That mind must be applied.")}${step("3", baton, "Food Inspector", "Cannot receive a further hop of that consent power.")}</div>`,
      "It is 1986. Prevention of Food Adulteration Act. No prosecution without written consent of the Government, or of a person authorised in that behalf. The authorised officer tries to let a Food Inspector carry the consent. The Court says no. A named or authorised person applies their own mind. They cannot mint a further receiver. Say it back: A.K. Roy, 1986, no second hop of consent.",
      `<p><strong>Break it down.</strong> This is sub-delegation, not excessive delegation. The parent’s first hop (Government → authorised person) is allowed by the section itself. The illegal move is the extra hop (authorised person → Food Inspector). Maxim: <em>delegatus non potest delegare</em>. Legislative and quasi-legislative powers are strict. Administrative staffing (inspections, serving notices) is easier. Consent to launch a prosecution is not a clerical stamp. Quote the section from India Code if the facts paper gives you a number.</p>
      <p><strong>What this pushed back against.</strong> “Once the Government has authorised someone, that someone may run the power through the whole department.”</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> A.K. Roy, 1986 — the authorised officer must apply their own mind; they cannot pass the consent power to a Food Inspector.</p>`
    ),
    "a-delegated|1994|Sahni Silk": card(
      "Sahni Silk", "1994", "One hop too many",
      `<div class="tl-flow">${step("1", paper, "ESI Act", "Corporation may authorise the DG or an officer.")}${step("2", person("good"), "Director General", "A permitted receiver.")}${step("3", baton, "Regional Director", "A further hop the Act did not write.")}</div>`,
      "It is 1994. Employees’ State Insurance. The statute lets the Corporation authorise the Director General, or another officer, to exercise a power. The Corporation authorises the DG. The DG then authorises Regional Directors. That second hand-off is void. The Act listed who may receive the power; they cannot mint a further receiver. Say it back: Sahni Silk, 1994, Corporation → DG → Regional Director, one hop too many.",
      `<p><strong>Break it down.</strong> Pair this with A.K. Roy as the baton pair. The maxim is the same. The picture is a chain with one link too many. If the parent had said “the DG may authorise a Regional Director,” the third box would be green. Silence, after a named list, is a red light. Do not confuse this with the first-hop question (did Parliament keep a policy?). That is Delhi Laws / Hamdard. This is: did the first delegate stay inside the list of people the parent named?</p>
      <p><strong>What this pushed back against.</strong> Treating an internal office order as if it were a statutory sub-delegate.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Sahni Silk, 1994 — when the Act names who may receive the power, that person cannot pass it on. Delegatus non potest delegare.</p>`
    ),
    "p-sea|1951|ICJ": card(
      "ICJ", "1951", "A straight line on a jagged coast",
      `<div class="tl-cols">${step("1", coast, "Jagged coast", "Norway’s shore is deeply cut into.")}${step("2", paper, "Straight baselines", "You may draw straight lines across the indentations, and measure from those.")}</div>`,
      "It is 1951. Anglo-Norwegian Fisheries. The picture is a ragged coast and a ruler laid across the gaps. Those straight baselines are where the sea zones begin. Say it back: Fisheries case, 1951, straight baselines.",
      `<p><strong>Break it down.</strong> Every sea zone is a distance measured from a baseline. If the coast is a neat curve, the baseline follows the low-water line. If the coast is a fringe of islands and deep cuts, the International Court of Justice allows straight baselines joining appropriate points. Everything else — territorial sea, and later the other belts — is measured from that line. Get the baseline wrong and every distance is wrong.</p>
      <p><strong>What this pushed back against.</strong> Britain’s demand that Norway measure only from the physical edge of every rock.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> Anglo-Norwegian Fisheries, 1951 — straight baselines are allowed on a deeply indented coast. They are the line you measure from.</p>`
    ),
    "p-sea|1969|ICJ": card(
      "ICJ", "1969", "The land continues under the sea",
      `<div class="tl-cols">${step("1", shelf, "Natural prolongation", "The continental shelf is the land’s underwater extension.")}${step("2", crossPaper, "Not automatic half", "Equidistance is not custom for every pair of States.")}</div>`,
      "It is 1969. North Sea Continental Shelf. Germany had not ratified the shelf convention. The Court says the shelf belongs to the coastal State because it is a natural prolongation of the land, not because the State occupied the seabed. A median line is a method, not an automatic rule of custom for States outside the treaty. Say it back: North Sea, 1969, natural prolongation, equidistance is not automatic custom.",
      `<p><strong>Break it down.</strong> The continental shelf is the seabed out from the coast, not the water swimming above it. Coastal States wanted the oil under that seabed without planting a flag on every mile. The Court agrees the right is inherent. Denmark and the Netherlands wanted a simple equidistance line — a line every point of which is equally far from two coasts. The Court says that line is not already customary law for a State that never accepted the treaty article.</p>
      <p><strong>What this pushed back against.</strong> “You only own seabed you have occupied,” and “every boundary is automatically a median line.”</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> North Sea, 1969 — the shelf is a natural prolongation. Equidistance is not automatic custom for every State.</p>`
    ),
    "p-sea|1982|UNCLOS": card(
      "UNCLOS", "1982", "12 · 24 · 200",
      `<div class="tl-belts">
        <div class="tl-belt" style="width:42%;margin-inline:auto"><b>12 nautical miles</b><small>Territorial sea. Almost full sovereignty. Innocent passage remains.</small></div>
        <div class="tl-belt" style="width:68%;margin-inline:auto"><b>24 nautical miles</b><small>Contiguous zone. Limited control: customs, tax, immigration, health.</small></div>
        <div class="tl-belt" style="width:100%"><b>200 nautical miles</b><small>EEZ. Resources, not full sovereignty. Shelf has its own formula. Beyond that, high seas.</small></div>
      </div>`,
      "It is 1982. The Law of the Sea Convention draws belts, not one vague “territorial waters.” Remember three numbers in order: 12, 24, 200. Say it back: UNCLOS, 1982, 12 territorial, 24 contiguous, 200 EEZ.",
      `<p><strong>Break it down.</strong></p>
      <ul>
        <li><strong>Territorial sea, 12 nautical miles.</strong> The coastal State is sovereign, much as on land. Foreign ships may still pass innocently.</li>
        <li><strong>Contiguous zone, 24 nautical miles</strong> from the same baseline. Not sovereignty. The State may prevent and punish breaches of its customs, fiscal, immigration, and sanitary laws.</li>
        <li><strong>Exclusive economic zone, 200 nautical miles.</strong> Sovereign rights over the resources — fish, and the energy in the water and seabed — not a territorial sea. Other States keep navigation.</li>
        <li><strong>Continental shelf.</strong> The seabed rights can follow a formula that is not identical to the 200-mile line. Do not collapse shelf and EEZ into one belt.</li>
        <li><strong>High seas.</strong> What is left. Open to all States, with duties.</li>
      </ul>
      <p><strong>What this pushed back against.</strong> Each coastal State announcing its own width with no common diagram.</p>
      <p class="tl-exam-line"><strong>One line for the exam.</strong> UNCLOS 1982 — 12 territorial sea, 24 contiguous zone, 200 EEZ, a separate shelf formula, high seas beyond.</p>`
    )
  };

  g.LLB.sem3Learn = function (topicId, beat) {
    if (!beat) return "";
    return pack[topicId + "|" + beat.year + "|" + beat.name] || "";
  };
})(window);
