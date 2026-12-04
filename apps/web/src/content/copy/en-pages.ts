/**
 * English working copy for inner pages. Same status and rules as en.ts.
 * Facts come from the decision log and the specs. Anything not yet known is
 * marked [REAL DATA NEEDED: ...] or [LAWYER: ...] and rendered as a placeholder.
 */

type Cta = { label: string; path: string };
type Faq = { q: string; a: string };

export const enPages = {
  cvSeal: {
    toc: {
      label: "On this page",
      links: [
        ["Who it is for", "#for"],
        ["What we check", "#checked"],
        ["How it works", "#process"],
        ["Price", "#price"],
        ["Your control", "#control"],
        ["If a line cannot be confirmed", "#not-confirmed"],
        ["Questions", "#faq"],
      ],
    },
    tabs: [
      { label: "Education", example: "MSc Industrial Engineering, 2017", method: "Confirmed with the university registrar", evidence: "Degree register extract on file", time: "Usually the fastest line to confirm" },
      { label: "Jobs", example: "Logistics Analyst, 2019–2023", method: "Confirmed with former employer's HR", evidence: "Call log, second verifier review", time: "Depends on how quickly the employer replies" },
      { label: "Languages", example: "Swedish, professional level", method: "Certificate checked with the issuer", evidence: "Certificate copy on file", time: "Fast when you upload the certificate" },
      { label: "Certificates", example: "PRINCE2 Practitioner", method: "Checked in the issuer's public register", evidence: "Register entry on file", time: "Usually confirmed online" },
    ],
    tabsLabels: { item: "On your CV", method: "How we check it", evidence: "Evidence we keep", time: "Timing" },
    illustration: "Illustration. A real anonymised report replaces it before launch.",
    activity: {
      title: "Who opened your report",
      rows: [
        ["Company A", "Opened today, 09:42"],
        ["Company B", "Opened Monday, 14:10"],
      ],
      regenerate: "New code",
    },
    message: {
      from: "Three Eyes",
      text: "We couldn't confirm this yet. Here's what we need from you.",
      line: "Project lead, warehouse system",
      actions: ["Add a contact", "Upload a document", "Remove the line"],
    },
    title: "CV seal · Three Eyes",
    description:
      "Get every line of your CV checked by Three Eyes and share the result with employers through one code. SEK 1,490 incl. VAT, valid 36 months.",
    hero: {
      label: "For jobseekers",
      heading: "CV seal",
      lead: "We confirm your education, jobs, languages and certificates with the people and records behind them. Employers enter your code and see what was confirmed, how and when.",
      cta: { label: "Verify my CV", path: "/login/?next=seal" } as Cta,
      secondary: { label: "See a sample report", path: "/cv-seal/#sample" } as Cta,
    },
    statement: {
      label: "What the seal is",
      text: "Your CV, checked line by line with the schools, employers and issuers behind it. One code lets an employer see what was confirmed.",
      marks: ["checked", "code"],
    },
    audiences: {
      label: "Who it is for",
      items: [
        {
          title: "Experienced professionals",
          text: "For senior and trusted roles, where employers check references closely.",
          path: "/cv-seal/professionals/",
        },
        {
          title: "International talent",
          text: "For people whose degrees or employers are outside the country where they apply.",
          path: "/cv-seal/international/",
        },
        {
          title: "Graduates",
          text: "For a first job, with degree, internships and languages confirmed.",
          path: "/cv-seal/graduates/",
        },
      ],
    },
    checked: {
      label: "What we check",
      heading: "What we check",
      intro: "Each line on your report is marked Verified or Not verified. There is nothing in between, and every Verified line has evidence on file.",
      rows: [
        ["Degrees and diplomas", "Confirmed with the school or the national register"],
        ["Jobs and dates", "Confirmed with the employer, or with payroll or contract documents you provide"],
        ["Job titles and responsibilities", "Confirmed with a former manager or HR contact you name"],
        ["Languages", "Certificate on file, or a test result from a recognised provider"],
        ["Certificates and licences", "Confirmed with the issuer or the public register"],
        ["Public profiles and online presence", "Checked against what your CV says"],
      ],
      note: "We do not check criminal records. If a document like this is uploaded, we delete it.",
    },
    sample: {
      label: "Sample report",
      heading: "What an employer sees",
      text: "A cover page with your code and QR, a summary, then every line of your CV with its status, how it was checked and the date. The report is in your CV's language, with a free English version.",
      placeholder: "[REAL DATA NEEDED: anonymised sample report from a real case, approved by the candidate]",
    },
    process: {
      label: "How it works",
      heading: "How it works",
      steps: [
        { title: "Create your account and upload your CV", text: "PDF, Word or a photo. You check what we read and correct anything we got wrong." },
        { title: "Pay once", text: "Card or your local payment method. The check starts straight away." },
        { title: "Answer our questions", text: "We ask for documents and contacts we can't find ourselves. You answer in your account." },
        { title: "Get your report and code", text: "Within 10 working days after your last answer. Share the code with any employer you choose." },
      ],
    },
    price: {
      label: "Price",
      amount: "SEK 1,490",
      note: "One payment, incl. VAT. Prices in your local currency are shown at checkout.",
      rows: [
        ["Valid for", "36 months"],
        ["Report for an updated CV", "SEK 690"],
        ["New code, so old links stop working", "Up to once a month"],
        ["e-ID check", "Optional"],
      ],
    },
    control: {
      label: "Your control",
      heading: "Your control",
      points: [
        "Employers need your code and must sign in to open the report.",
        "You can see which companies opened it, and when.",
        "Employers can view the report but can't download it.",
        "Generate a new code at any time, once a month.",
        "Delete your account and your data whenever you want.",
      ],
    },
    notConfirmed: {
      label: "If a line cannot be confirmed",
      heading: "If a line cannot be confirmed",
      text: "If a source doesn't answer or says something different from your CV, we ask you about it before anything is published. You can correct the line or remove it from the report. Lines we couldn't confirm are marked Not verified, never hidden.",
    },
    faq: {
      heading: "Questions",
      items: [
        {
          q: "Can I get a refund?",
          a: "The check starts as soon as you pay, and you agree to this at checkout. [LAWYER: final wording on withdrawal and refunds under Directive 2011/83/EU art. 14(3)]",
        },
        {
          q: "What does Verified mean?",
          a: "It means we confirmed the line with a source and keep the evidence. It is not a guarantee about you as a person or as an employee. Read more on our page about how we verify.",
        },
        {
          q: "Who can see my data?",
          a: "Our verifiers, while they work on your case, and the employers you give your code to. Your data is stored in the EU.",
        },
        {
          q: "Do I need e-ID?",
          a: "No. Signing in with e-ID is optional. If you use it, your report shows that your identity was confirmed.",
        },
        {
          q: "What if my former employer has closed?",
          a: "We look for other evidence, such as public company records, contracts or payslips you provide. If we can't confirm the line, it is marked Not verified and we explain why.",
        },
      ] as Faq[],
    },
    cta: {
      heading: "Start with your CV",
      text: "Create an account, upload your CV and pay. The check starts straight away.",
      button: { label: "Verify my CV", path: "/login/?next=seal" } as Cta,
    },
  },

  sealAudiences: {
    professionals: {
      title: "CV seal for professionals · Three Eyes",
      label: "CV seal for experienced professionals",
      heading: "Let your record speak before the interview.",
      lead: "Senior and trusted roles often come with weeks of reference checks. With a CV seal, employers can see your confirmed record the day you apply.",
      points: [
        ["Every employer and date confirmed", "Including companies that have since merged or closed, where records allow."],
        ["Responsibilities, not only titles", "We confirm what you did with a former manager or HR contact you name."],
        ["Reuse it for 36 months", "One report for every application. Update it for SEK 690 when your CV changes."],
      ],
      faq: [
        { q: "Will my current employer be contacted?", a: "Only if you list them as a contact and agree to it. You decide which contacts we use." },
        { q: "How long does it take?", a: "10 working days after your last answer." },
      ] as Faq[],
    },
    international: {
      title: "CV seal for international talent · Three Eyes",
      label: "CV seal for international talent",
      heading: "Make your experience from abroad easy to trust.",
      lead: "Employers in the Nordics, the Baltics and Poland often can't judge a degree or an employer from another country. We confirm them with the source and show the evidence.",
      points: [
        ["Foreign degrees", "Confirmed with the university or the national register in the country where you studied."],
        ["Employers abroad", "Contacted in their language where we can, with dates and role confirmed."],
        ["Report in your CV's language and English", "So employers in any of our nine markets can read it."],
      ],
      faq: [
        { q: "Which countries can you check?", a: "[REAL DATA NEEDED: list of countries and source types the verification team can cover at launch, with typical turnaround]" },
        { q: "Does it take longer?", a: "It can, because some sources answer slowly. We tell you which lines are still waiting and why." },
      ] as Faq[],
    },
    graduates: {
      title: "CV seal for graduates · Three Eyes",
      label: "CV seal for graduates",
      heading: "Your first job, with your degree already confirmed.",
      lead: "When your CV is short, every line counts. We confirm your degree, internships, part-time jobs and languages, so employers can take them at face value.",
      points: [
        ["Degree and grades", "Confirmed with your school or the national register."],
        ["Internships and part-time jobs", "Confirmed with the employer or a supervisor you name."],
        ["Languages", "From your certificates or a recognised test."],
      ],
      faq: [
        { q: "Is there a student price?", a: "[REAL DATA NEEDED: decision on student pricing]" },
        { q: "Can I add my thesis or projects?", a: "Yes, as long as there's a source we can check, such as the school's publication register." },
      ] as Faq[],
    },
    shared: {
      back: "All about the CV seal",
      pointsLabel: "What the seal does for you",
      cta: { label: "Verify my CV", path: "/login/?next=seal" } as Cta,
      priceLine: "SEK 1,490 incl. VAT · valid 36 months",
    },
  },

  platform: {
    title: "Hiring platform · Three Eyes",
    description:
      "A free hiring platform with CV verification built in. Post jobs, run your career page and hire with confirmed facts. Pay only when you hire.",
    hero: {
      label: "Hiring platform",
      heading: "Hire on facts you can check.",
      lead: "Jobs, career page, candidates, interviews and offers in one place, with verification built into each step. Free to use. You pay only when you hire.",
      cta: { label: "Start free", path: "/platform/#start" } as Cta,
      secondary: { label: "See the demo", path: "/platform/demo/" } as Cta,
      note: "Three months free. No card needed.",
    },
    sample: {
      role: "Logistics Analyst",
      meta: "Gothenburg · 4 shortlisted · closes 30 Nov",
      columns: ["Candidate", "Stage", "Lines verified"],
      rows: [
        ["Candidate A", "Interview", "5 of 5", true],
        ["Candidate B", "Interview", "4 of 5", false],
        ["Candidate C", "Screening", "6 of 6", true],
        ["Candidate D", "Screening", "Checking", false],
      ] as [string, string, string, boolean][],
      caption: "A shortlist in the hiring platform. Sample data.",
    },
    problem: {
      label: "The problem",
      heading: "Most CVs are never checked.",
      text: "Checking claims takes time, so it often happens late or not at all. By then you've spent hours on interviews. [REAL DATA NEEDED: sourced figure on CV discrepancies in our markets, with citation]",
    },
    overview: {
      label: "What's inside",
      heading: "Everything you need to hire, in one place",
      modules: [
        ["Jobs and career page", "Publish jobs on your own career page, by link, in a widget on your website and on the Three Eyes job board."],
        ["Candidate profiles", "CVs are read into structured profiles. Your team checks and corrects them."],
        ["360° due diligence", "A report on each candidate from public sources: every CV statement checked, a wider public profile, and a link to every source."],
        ["Pipeline", "Move candidates from application to hire, with stages you can adjust."],
        ["Interviews", "Booking links, interview kits and scorecards."],
        ["Offers", "Offer templates, approvals and e-signature."],
        ["Talent pool", "Keep candidates who agree to it, and get reminders before their data must be deleted."],
      ],
    },
    verification: {
      label: "Verification inside hiring",
      heading: "See what's confirmed before you book the interview.",
      points: [
        "Each candidate profile shows which CV lines were confirmed online and which need a closer look.",
        "Run a 360° due diligence report on any candidate: career, companies and board roles, publications, news and online presence, each finding with links to its sources.",
        "Send a clarification question in one click. The candidate answers in their account.",
        "Candidates with a CV seal show their report inside the application.",
      ],
    },
    ai: {
      label: "AI you control",
      heading: "Your AI model, your rules. Or none.",
      text: "Connect the AI provider you already use, or switch AI off. Every suggestion comes with an explanation, and a person makes every decision about a candidate.",
      points: [
        ["Bring your own model", "Use any provider. We warn you when a model runs outside the EU."],
        ["Explanations", "See why a candidate was flagged or ranked, in plain words."],
        ["People decide", "AI never rejects a candidate on its own."],
      ],
    },
    pulsanalys: {
      label: "PulsAnalys profiles",
      heading: "What the role needs, next to how a candidate works.",
      text: "Order a PulsAnalys recruitment profile for a job, and person profiles for the candidates you shortlist. It's a paid option, priced by PulsAnalys and shown before you confirm. Results are kept as PDFs in the job and in the candidate's file, next to the interview notes.",
      link: { label: "About PulsAnalys profiles", path: "/pulsanalys/" } as Cta,
    },
    compliance: {
      label: "Security and compliance",
      heading: "Built for the rules you hire under.",
      rows: [
        ["Data storage", "In the EU"],
        ["Retention", "Deletion dates per country, with reminders and automatic deletion"],
        ["Anonymised screening", "On by default until the interview stage"],
        ["Pay transparency", "Salary field required where the law says so"],
        ["EU AI Act", "Human oversight, logging and explanations for AI features"],
        ["Candidate consent", "Country rules applied, including Finland's approval step"],
      ],
    },
    pricing: {
      heading: "Free to use. Pay only when you hire.",
      text: "No subscription and no seat licences. We agree a fee per hire with you, fixed or as a percentage. If the person leaves within three months, you get a credit.",
      link: { label: "See pricing", path: "/pricing/" } as Cta,
    },
    start: {
      heading: "Start your free trial",
      text: "Sign up, post your first job and invite your team. We'll get in touch during the trial to agree your fee.",
      button: { label: "Create company account", path: "/login/?next=company-signup" } as Cta,
    },
    demo: {
      heading: "See it before you sign up",
      text: "A guided tour of the platform with a sample company, from the first job to the hire. It plays on its own, or you can step through it.",
      button: { label: "See the demo", path: "/platform/demo/" } as Cta,
    },
  },

  platformDemo: {
    title: "Platform tour · Three Eyes",
    description:
      "A guided tour of the Three Eyes hiring platform with sample data: jobs, CV intake, the CV bank, candidate profiles, verification, 360° due diligence reports, the pipeline, team roles and settings.",
    label: "Platform tour",
    heading: "See the platform at work.",
    lead: "Follow a sample company through its hiring, from the first job to the hire. The tour plays on its own, or you can step through it at your own pace. Every name and number in it is sample data.",
    controls: { play: "Play", pause: "Pause", prev: "Back", next: "Next", restart: "Watch again", chapters: "Chapters", step: "Step", of: "of" },
    sample: "Sample data",
    chapters: [
      {
        title: "Your workspace",
        lines: [
          "This is the workspace of a sample company. The overview shows its open jobs and where the candidates stand.",
          "Each job shows how many people are at each stage, so you can see where hiring has slowed down.",
        ],
      },
      {
        title: "Write a job",
        lines: [
          "A new job starts as a draft. Write the title, the place, the salary range and the ad itself.",
          "Publish when the ad is ready. Applications then arrive on the job's page.",
        ],
      },
      {
        title: "CVs come in three ways",
        lines: [
          "Applications are one way in. Your team can also upload CVs in bulk, or forward them to an email address made for each job.",
          "An admin turns each way on or off in Settings. Every CV waits for a person to check it before it becomes a candidate.",
        ],
      },
      {
        title: "Upload a pile of CVs",
        lines: [
          "Drop in a folder of CVs, as PDF or DOCX files. Your browser reads each file and finds the name, email address and phone number.",
          "A person looks over the list and corrects what was read wrongly.",
          "Confirming adds the candidates and sends each person a notice that their CV is held, as the GDPR requires.",
        ],
      },
      {
        title: "Search the CV bank",
        lines: [
          "Every CV your company holds can be searched by its full text, not only by its tags.",
          "Combine words with AND, OR and NOT, put phrases in quotes, and narrow by place, source or tag.",
          "Results are ranked by how well they match, with the matching words shown.",
        ],
      },
      {
        title: "Open a candidate",
        lines: [
          "A profile shows the CV read into separate lines: each job, degree, language and certificate.",
          "Your team adds tags, a rating and notes, and adds the candidate to a job.",
        ],
      },
      {
        title: "Verification by people",
        lines: [
          "Each CV line carries its state. Three Eyes verifiers contact the employers, schools and issuers named in the CV.",
          "When a source answers, the line shows the date and how it was confirmed.",
          "A line is marked Verified only when a source has confirmed it. Software never marks a line Verified.",
        ],
      },
      {
        title: "360° due diligence",
        lines: [
          "From the candidate's page, run a 360° check. Your own AI searches public sources for each statement in the CV and for the person's wider public profile.",
          "Each statement gets a finding: supported, partly supported, contradicted or nothing found. Every finding links to the pages it came from, so you can open them yourself.",
          "The 360° profile gathers what is public about the person: career, companies and board roles, publications, news and online presence, each with its sources.",
          "Your team accepts or dismisses each finding. The whole report can be printed or saved as a PDF in the candidate's file.",
        ],
      },
      {
        title: "Move through the pipeline",
        lines: [
          "Each job has a pipeline: applied, screening, interview, offer and hired.",
          "Your team moves a candidate on when it has decided to. Nobody is moved or turned away automatically.",
          "When someone accepts, mark the hire. That is when the fee applies.",
        ],
      },
      {
        title: "Your team",
        lines: [
          "Invite colleagues as admins, HR, recruiters or hiring managers.",
          "Hiring managers see only the jobs they are on, and can read and comment without changing anything.",
        ],
      },
      {
        title: "Your rules",
        lines: [
          "Choose how long CVs are kept. The platform shows what is due for deletion and deletes it when the time is up.",
          "AI is optional. Connect your own key from Mistral, OpenAI or Anthropic, or leave AI off. With AI on, it reads CVs, compares them with the job and runs the 360° checks. People make the decisions.",
        ],
      },
    ],
    end: {
      heading: "That was the platform.",
      text: "Try it with your own jobs. The first three months are free, with no card needed, and after that you pay a fee only when you hire.",
      primary: { label: "Start free", path: "/login/?next=company-signup" } as Cta,
      secondary: { label: "Talk to us", path: "/about/#contact" } as Cta,
    },
    noscript: "The tour needs JavaScript to play. Each chapter is described in the list.",
  },

  agencies: {
    title: "For staffing and recruitment agencies · Three Eyes",
    label: "For agencies",
    heading: "Send clients shortlists they can check.",
    lead: "Run assignments, share verified shortlists in a client portal and invoice from the same place. Free to use, with a fee per placement.",
    points: [
      ["Agency mode", "Manage clients and assignments, each with its own pipeline."],
      ["Fee models", "Retained, contingency or fixed fee per assignment. Invoice lines are created at each milestone."],
      ["Client portal", "Clients see the shortlist, verification results and your notes, and approve interviews."],
      ["Verified shortlists", "Show which CV lines are confirmed before a client spends time on interviews."],
      ["Volume", "Bulk actions and templates for high-volume hiring."],
    ],
    cta: { label: "Talk to us", path: "/about/#contact" } as Cta,
    pointsLabel: "Built for agency work",
    end: {
      heading: "Tell us how your agency works",
      text: "We'll set up the trial around your clients, your fee models and the way you present candidates.",
      button: { label: "Talk to us", path: "/about/#contact" } as Cta,
    },
  },

  pricing: {
    end: {
      heading: "Agree your fee during the trial",
      text: "Start free. During your three months we'll agree a fee per hire that fits how often you hire.",
      button: { label: "Start free", path: "/platform/#start" } as Cta,
      secondary: { label: "Talk to us", path: "/about/#contact" } as Cta,
    },
    title: "Pricing · Three Eyes",
    label: "Pricing",
    heading: "Simple prices, shown in full.",
    platform: {
      label: "Companies",
      heading: "Hiring platform",
      price: "Free",
      sub: "Pay only when you hire",
      rows: [
        ["Free trial", "3 months, no card"],
        ["Fee per hire", "Agreed with you, fixed or a percentage"],
        ["When we invoice", "Monthly, after the hire's start date"],
        ["Hire leaves within 3 months", "Credit on your next invoice"],
        ["Hire cancelled before start", "No fee"],
      ],
      cta: { label: "Start free", path: "/platform/#start" } as Cta,
      secondary: { label: "Talk to us", path: "/about/#contact" } as Cta,
    },
    seal: {
      label: "Jobseekers",
      heading: "CV seal",
      price: "SEK 1,490",
      sub: "One payment, incl. VAT",
      rows: [
        ["Valid for", "36 months"],
        ["Report for an updated CV", "SEK 690"],
        ["Report languages", "Your CV's language and English"],
        ["Turnaround", "10 working days after your answers"],
      ],
      cta: { label: "Verify my CV", path: "/cv-seal/" } as Cta,
    },
    pulsanalys: {
      label: "PulsAnalys profiles",
      text: "Priced per profile by PulsAnalys. You see the price before you order, in our recruitment or on the platform.",
      link: { label: "About PulsAnalys profiles", path: "/pulsanalys/" } as Cta,
    },
    recruitment: {
      label: "Recruitment and headhunting",
      text: "Retained, contingency or fixed fee, agreed per assignment.",
      link: { label: "About our recruitment service", path: "/recruitment/" } as Cta,
    },
    hireDefinition: {
      heading: "What counts as a hire",
      text: "A candidate you mark as Hired in the platform, with a start date. Hires made during your free trial are free.",
    },
    faq: [
      { q: "Are prices the same in every country?", a: "Prices can differ by country. You always see the price in your currency before you pay." },
      { q: "What happens when the trial ends?", a: "If we haven't agreed a fee, your account becomes read-only. Nothing is deleted, and we can extend the trial if you need more time." },
    ] as Faq[],
  },

  recruitment: {
    title: "Recruitment and headhunting · Three Eyes",
    description:
      "Recruitment and headhunting in the Nordics, the Baltics and Poland. Our recruiters search, screen and interview for you, and every CV on your shortlist is checked.",
    label: "Recruitment and headhunting",
    heading: "We find the people. We check what they tell you.",
    lead: "Our recruiters search, screen and interview for you. Every candidate on your shortlist comes with their CV already checked.",
    process: {
      label: "How we work",
      steps: [
        { title: "Brief", text: "We agree the role, the profile and the timeline with you." },
        { title: "Role profile", text: "If you want one, your team describes the role in a PulsAnalys recruitment profile. It becomes the picture we search against." },
        { title: "Search", text: "We search our network, the Three Eyes talent pool and the market." },
        { title: "Verified shortlist", text: "You get a shortlist where each candidate's CV has been checked, with their PulsAnalys profile if you asked for one." },
        { title: "Interviews", text: "We run first interviews and set up the rest with you." },
        { title: "Hire", text: "We support the offer and stay in touch through the first months." },
      ],
    },
    sectors: {
      label: "Sectors",
      text: "[REAL DATA NEEDED: sectors and role types the recruitment team covers]",
    },
    fees: {
      label: "Fees",
      rows: [
        ["Retained", "Part of the fee at start, the rest at milestones"],
        ["Contingency", "Fee only when you hire"],
        ["Fixed fee", "One price for the assignment"],
      ],
    },
    contact: {
      heading: "Tell us about the role",
      text: "Tell us the role, the location and when you need the person to start.",
      button: { label: "Contact us", path: "/about/#contact" } as Cta,
    },
  },

  pulsanalys: {
    title: "PulsAnalys recruitment profiles · Three Eyes",
    description: "Three Eyes offers PulsAnalys recruitment profiles: your team describes the role, candidates answer a DISC-based questionnaire, and the two are compared. In our recruitment and on our hiring platform.",
    label: "PulsAnalys profiles",
    heading: "What the role needs, and how a candidate works.",
    lead: "Three Eyes offers the recruitment profile from PulsAnalys, a Stockholm company behind DISC-based behaviour profiles. We use it in our own recruitment, and companies on our hiring platform can order it for any job.",
    process: {
      label: "How it works",
      steps: [
        { title: "The team describes the role", text: "Each person who will work with the new hire answers how they see the role." },
        { title: "One requirement profile", text: "PulsAnalys combines the answers into one picture of the strengths and drives the role needs. The team checks it against its goals before the search starts." },
        { title: "The candidate's person profile", text: "Shortlisted candidates answer a questionnaire. Their profile shows their strengths and how they tend to act and adapt at work." },
        { title: "Compared side by side", text: "The requirement profile and each candidate's profile are compared, showing strengths and areas to develop. Your team uses it to prepare the interviews." },
      ],
    },
    where: {
      label: "Where you get it",
      rows: [
        ["In our recruitment", "Part of the assignment when you ask for it"],
        ["On the hiring platform", "A paid option on any job or candidate"],
        ["Price", "Set by PulsAnalys, shown before you order"],
        ["Results", "A PDF in the job or the candidate's file"],
        ["Questionnaire languages", "[REAL DATA NEEDED: languages from PulsAnalys]"],
        ["Time for the candidate", "[REAL DATA NEEDED: from PulsAnalys]"],
      ],
    },
    use: {
      label: "How we use it",
      text: "A profile describes behaviour and preferences. We use it to prepare better questions and conversations, next to interviews, references and the checked CV. It is never the only reason to choose or turn down a candidate.",
    },
    about: {
      label: "About PulsAnalys",
      text: "PulsAnalys AB is based in Stockholm. Besides the recruitment profile, it makes person, team and 360 profiles, and runs courses in working with DISC.",
      link: { label: "pulsanalys.se", path: "https://pulsanalys.se/" } as Cta,
    },
    contact: {
      heading: "Add a role profile to your next hire",
      text: "Tell us the role and who will work with the new hire. We'll set up the profile with PulsAnalys.",
      button: { label: "Contact us", path: "/about/#contact" } as Cta,
      secondary: { label: "The hiring platform", path: "/platform/" } as Cta,
    },
  },

  verify: {
    title: "Check a report code · Three Eyes",
    label: "For employers",
    heading: "Check a candidate's report.",
    lead: "Enter the code from the candidate's CV or scan the QR code on their report. You'll sign in or register, then see the report.",
    see: {
      heading: "What you'll see",
      rows: [
        ["Each line of the CV", "Verified or Not verified"],
        ["How it was checked", "Method, date and verifier"],
        ["Evidence", "Shown with personal details redacted"],
        ["Contacts", "By role, with names only where the contact agreed"],
      ],
    },
    rules: {
      heading: "Rules for viewing",
      points: [
        "You need to register or sign in first.",
        "Reports can be viewed but not downloaded. Every page carries a watermark.",
        "The candidate can see that your company opened the report.",
        "Codes stop working when the candidate generates a new one or the report expires.",
      ],
    },
  },

  trust: {
    end: {
      heading: "Ask us how a check works",
      text: "We'll explain any method on this page, and what we hold about you.",
      button: { label: "Contact us", path: "/about/#contact" } as Cta,
    },
    title: "How we verify · Three Eyes",
    label: "Trust centre",
    heading: "How we verify, and what it means.",
    lead: "We're a verification company, so this page has to be exact. If something here is unclear, write to us.",
    sections: [
      {
        id: "verification",
        title: "How verification works",
        body: [
          "Software reads the CV and lists every statement as a separate line. It then searches public sources, such as company registers and degree registries, for confirmation.",
          "We ask the candidate for documents and contacts we couldn't find. A trained verifier then contacts schools, employers and issuers directly.",
          "When a line is confirmed only by a phone call, a second verifier reviews the case before it can be marked Verified. Calls are logged but not recorded.",
        ],
      },
      {
        id: "meaning",
        title: "What Verified means",
        body: [
          "Verified means we checked the line, confirmed it with a source and keep the evidence. Not verified means we could not confirm it. It does not mean the line is false.",
          "A CV seal report shows what we found. It is not a guarantee about the candidate, and Three Eyes does not take financial responsibility for hiring decisions. [LAWYER: final wording for consumers and employers in each market]",
        ],
      },
      {
        id: "evidence",
        title: "Our evidence standard",
        body: ["[REAL DATA NEEDED: evidence standard per item type, approved by the head of verification]"],
      },
      {
        id: "ai",
        title: "How we use AI",
        body: [
          "We use AI to read CVs and to suggest which lines need checking. A person reviews every suggestion. AI never marks a line Verified, and it never rejects a candidate.",
          "In the hiring platform, companies choose their own AI provider or switch AI off. We show which model was used and why it made each suggestion.",
        ],
      },
      {
        id: "privacy",
        title: "Privacy and your data",
        body: [
          "Our databases and file storage are in the EU. We keep personal data only as long as the law in each country allows, and we delete it automatically after that.",
          "You can see, download and delete your data from your account at any time. [REAL DATA NEEDED: data protection contact]",
        ],
      },
      {
        id: "security",
        title: "Security",
        body: ["[REAL DATA NEEDED: security measures, certifications and audit status once in place]"],
      },
      {
        id: "accessibility",
        title: "Accessibility",
        body: [
          "We build to WCAG 2.2 level AA. If something on this site doesn't work for you, tell us and we'll fix it or give you another way to do it.",
          "[REAL DATA NEEDED: accessibility statement with audit date and known issues]",
        ],
      },
      {
        id: "subprocessors",
        title: "Sub-processors",
        body: ["[REAL DATA NEEDED: list of sub-processors, purpose and data location]"],
      },
    ],
  },

  about: {
    title: "About · Three Eyes",
    label: "About Three Eyes",
    heading: "Three perspectives. One truth.",
    lead: "The candidate knows their story. The employer needs to trust it. Three Eyes stands between them as an independent third view, through CV verification, a hiring platform for HR teams and recruitment services.",
    story: {
      heading: "Why we started",
      text: "[REAL DATA NEEDED: founders' story in their own words]",
    },
    founders: {
      heading: "Founders",
      text: "[REAL DATA NEEDED: founder names, roles, photos and short bios]",
    },
    partners: {
      heading: "Partners",
      text: "We work with PulsAnalys AB in Stockholm. Its recruitment profile is our fourth service, in our own recruitment and on the hiring platform. [REAL DATA NEEDED: partner description approved by PulsAnalys]",
    },
    values: {
      heading: "How we work",
      items: [
        ["We write down only what we can confirm.", "If we couldn't confirm something, we say so."],
        ["Candidates are treated with respect.", "They see findings first and can correct them."],
        ["People make the decisions.", "Software helps. It doesn't decide."],
      ],
    },
    contact: {
      heading: "Contact",
      rows: [
        ["General", "[REAL DATA NEEDED: email]"],
        ["Sales and demos", "[REAL DATA NEEDED: email]"],
        ["Data protection", "[REAL DATA NEEDED: email]"],
        ["Press", "[REAL DATA NEEDED: email]"],
        ["Office", "[REAL DATA NEEDED: address, Stockholm]"],
      ],
    },
    careers: {
      heading: "Work with us",
      text: "We're looking for native-speaking verifiers in all nine of our markets. [REAL DATA NEEDED: open roles]",
    },
  },

  resources: {
    title: "Resources · Three Eyes",
    label: "Resources",
    heading: "Guides for hiring in the Nordics, the Baltics and Poland",
    lead: "Rules for hiring and checking candidates differ by country. We're writing practical guides for each market, with sources.",
    planned: [
      "Checking applicants in Sweden: what's allowed",
      "Finland's rules on collecting applicant data",
      "Pay transparency: what changes in each country",
      "How long you may keep applicant data, by country",
    ],
    plannedLabel: "Coming guides",
    note: "Every figure in our guides has a cited source and a date.",
  },

  jobs: {
    title: "Jobs · Three Eyes",
    label: "Jobs",
    heading: "Jobs at companies hiring with Three Eyes",
    lead: "Apply with one account. Your CV and your CV seal come with you to every application.",
    search: "Search jobs",
    searchPlaceholder: "Role, skill or company",
    filters: ["Country", "City", "Sector", "Remote", "Language"],
    empty: "No jobs yet. The job board opens when the first companies publish jobs on Three Eyes.",
    alerts: {
      heading: "Get new jobs by email",
      text: "Tell us what you're looking for and we'll email you when a matching job is posted.",
      label: "Email",
      button: "Create job alert",
      note: "The job board and alerts go live with the platform.",
    },
  },

  login: {
    title: "Log in · Three Eyes",
    heading: "Log in to Three Eyes",
    lead: "One account for applications, your CV seal and your company workspace.",
    email: "Email",
    button: "Send me a sign-in link",
    or: "Or",
    passkey: "Use a passkey",
    eid: "Use e-ID",
    note: "Logins open with the platform. This page shows the planned sign-in options.",
    roles: [
      ["Jobseekers and applicants", "Applications, questions, documents and your CV seal"],
      ["Companies", "Jobs, candidates and your team"],
      ["Employers checking a report", "Reports candidates have shared with you"],
    ],
  },

  legal: {
    privacy: { title: "Privacy notice", body: "[LAWYER: privacy notice for jobseekers, applicants, company users and employer verifiers]" },
    terms: { title: "Terms", body: "[LAWYER: terms for jobseekers, customer companies and employer verifiers, including withdrawal and refund terms]" },
    cookies: { title: "Cookies", body: "We use only the cookies needed for the site to work. [LAWYER: cookie policy and list]" },
  },

  notFound: {
    title: "Page not found · Three Eyes",
    heading: "We couldn't find that page.",
    text: "It may have moved, or the link may be wrong.",
    home: "Go to the home page",
  },
};
