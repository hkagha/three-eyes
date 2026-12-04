/**
 * English working copy.
 *
 * STATUS: development draft, written to the copy briefs in website-spec.md.
 * Before launch a senior native copywriter rewrites it, and the other eight
 * languages are written from scratch by native copywriters (decision Q37).
 * The text moves to the headless CMS when copywriting starts (decision Q38).
 *
 * Rules (website-spec.md, "Premium quality standard"): no banned words, no
 * exclamation marks, no rhetorical-question headlines, no invented proof.
 * Anything that needs real data is written as [REAL DATA NEEDED: ...] and is
 * rendered as a visible placeholder.
 */
import { enPages } from "./en-pages";

export const en = {
  ...enPages,
  meta: {
    siteName: "Three Eyes",
    defaultDescription:
      "Three Eyes verifies CVs, gives HR teams a hiring platform with verification built in, recruits for companies and offers PulsAnalys recruitment profiles. For employers and jobseekers in the Nordics, the Baltics and Poland.",
  },

  common: {
    skipToContent: "Skip to content",
    language: "Language",
    chooseLanguage: "Choose language",
    menu: "Menu",
    close: "Close",
    logIn: "Log in",
    verified: "Verified",
    notVerified: "Not verified",
    draftLanguageNotice:
      "This page is not yet written in your language. You're reading the English version.",
    sample: "Sample",
    checking: "Checking",
    codeForm: { label: "Report code", placeholder: "7KQ4 M2XD", submit: "Open report" },
    inclVat: "incl. VAT",
  },

  nav: {
    jobseekers: "CV seal",
    jobs: "Jobs",
    platform: "Hiring platform",
    recruitment: "Recruitment",
    pricing: "Pricing",
    trust: "How we verify",
    checkCode: "Check a report code",
    menus: [
      {
        label: "Jobseekers",
        intro: { title: "CV seal", text: "Every line of your CV checked. One code for every employer.", path: "/cv-seal/" },
        links: [
          ["For professionals", "/cv-seal/professionals/", "Let your record speak before the interview"],
          ["For international talent", "/cv-seal/international/", "Make experience from abroad easy to trust"],
          ["For graduates", "/cv-seal/graduates/", "Your degree and internships, confirmed"],
          ["Jobs", "/jobs/", "Apply with one account"],
        ],
      },
      {
        label: "Companies",
        intro: { title: "Hiring platform", text: "Free to use. Pay only when you hire.", path: "/platform/" },
        links: [
          ["For agencies", "/platform/agencies/", "Verified shortlists and a client portal"],
          ["Recruitment and headhunting", "/recruitment/", "We find the people and check their CVs"],
          ["PulsAnalys profiles", "/pulsanalys/", "What the role needs, and how a candidate works"],
          ["Pricing", "/pricing/", "Simple prices, shown in full"],
          ["Check a report code", "/verify/", "See a report a candidate shared with you"],
        ],
      },
      {
        label: "Trust",
        intro: { title: "How we verify", text: "What Verified means, and what it doesn't.", path: "/trust/" },
        links: [
          ["Evidence standard", "/trust/#evidence", "What we accept as proof"],
          ["How we use AI", "/trust/#ai", "Software suggests, people decide"],
          ["Privacy and your data", "/trust/#privacy", "Stored in the EU, deleted on time"],
          ["Accessibility", "/trust/#accessibility", "Built to WCAG 2.2 AA"],
        ],
      },
    ],
    about: "About",
  },

  footer: {
    tagline: "Verified talent. Trusted hiring.",
    groups: [
      {
        title: "Jobseekers",
        links: [
          ["CV seal", "/cv-seal/"],
          ["For professionals", "/cv-seal/professionals/"],
          ["For international talent", "/cv-seal/international/"],
          ["For graduates", "/cv-seal/graduates/"],
          ["Jobs", "/jobs/"],
        ],
      },
      {
        title: "Companies",
        links: [
          ["Hiring platform", "/platform/"],
          ["For agencies", "/platform/agencies/"],
          ["Recruitment and headhunting", "/recruitment/"],
          ["PulsAnalys profiles", "/pulsanalys/"],
          ["Pricing", "/pricing/"],
          ["Check a report code", "/verify/"],
        ],
      },
      {
        title: "Three Eyes",
        links: [
          ["About", "/about/"],
          ["How we verify", "/trust/"],
          ["Resources", "/resources/"],
          ["Contact", "/about/#contact"],
        ],
      },
      {
        title: "Legal",
        links: [
          ["Privacy notice", "/legal/privacy/"],
          ["Terms", "/legal/terms/"],
          ["Cookies", "/legal/cookies/"],
          ["Accessibility", "/trust/#accessibility"],
        ],
      },
    ],
    company: "[REAL DATA NEEDED: registered company name, org. no., address]",
    dataNote: "Your data is stored in the EU.",
  },

  home: {
    title: "Three Eyes · CV verification, hiring platform and recruitment",
    hero: {
      heading: "Hiring on verified facts.",
      label: "Three Eyes · Nordics, Baltics and Poland",
      lead: "Three Eyes is an independent firm of people, working for employers and jobseekers. We verify CVs, provide hiring software to HR departments, recruit on behalf of companies and offer PulsAnalys recruitment profiles. Software helps with the reading. People make every call.",
      servicesLabel: "Our services",
      primary: "Verify my CV",
      secondary: "Hiring platform",
      links: [
        ["The CV seal, for jobseekers", "/cv-seal/"],
        ["The hiring platform, for companies", "/platform/"],
      ],
    },
    report: {
      caption: "Excerpt from a CV seal report, with the verifier's notes. Sample data.",
      title: "CV seal report",
      candidate: "Sample candidate",
      code: "Report code 7KQ4 M2XD · valid until Oct 2029",
      lines: [
        { item: "MSc Industrial Engineering", sub: "2015–2017", verified: true, note: "Confirmed with the university registrar", date: "12 Oct 2026" },
        { item: "Logistics Analyst", sub: "Example Logistics AB · 2019–2023", verified: true, note: "Confirmed by former employer's HR. Second verifier review.", date: "13 Oct 2026" },
        { item: "Swedish, professional level", sub: "Language certificate", verified: true, note: "Certificate checked with the issuer", date: "13 Oct 2026" },
        { item: "Project lead, warehouse system", sub: "2021–2022", verified: false, note: "Employer did not reply within the deadline", date: "14 Oct 2026" },
      ],
      summary: "3 of 4 lines verified",
      signed: "Signed off by verifier",
    },
    people: {
      label: "Who does the work",
      heading: "Every check has a name behind it.",
      lead: "Three Eyes is a firm of people. Our verifiers phone the registrars, the schools and the former managers. Our recruiters screen and interview the people they put forward. When a report is issued, a named verifier has signed it.",
      text: [
        "We use AI where it saves hours without costing judgement. It reads a CV into separate lines and points to the statements that need a closer look. It never marks a line Verified, and it never turns a candidate away. Those decisions stay with a person.",
        "Hiring decides where someone will spend their working days. That deserves people who listen carefully and pick up the phone when a document is not enough. It is the work we chose, and we do it ourselves.",
      ],
      rows: [
        ["Who confirms a line", "A Three Eyes verifier, with the source"],
        ["A line confirmed by phone alone", "Reviewed by a second verifier"],
        ["Who builds a shortlist", "A recruiter who has screened each candidate"],
        ["What AI does", "Reads and sorts. A person decides"],
      ],
    },
    statement: {
      label: "What connects them",
      text: "One standard behind every service. We check what a CV says with the people who can confirm it, and we keep the evidence.",
      marks: ["standard", "evidence."],
    },
    pillars: {
      label: "Our services",
      detailHeading: "How each service works",
      caption: "Sample data.",
      items: [
        {
          who: "For jobseekers",
          name: "CV verification",
          short: "We confirm each line of a CV with its source.",
          text: "Every line of a CV confirmed with its source. One report code to share with any employer.",
          link: "About the CV seal",
          path: "/cv-seal/",
          doc: { title: "CV seal report", rows: [["MSc Industrial Engineering", "Verified", true], ["Logistics Analyst", "Verified", true], ["Project lead", "Not verified", false]] },
        },
        {
          who: "For HR teams",
          name: "Hiring platform",
          short: "Software for HR departments that run their own hiring.",
          text: "Jobs, candidates, interviews and offers in one system, with the checks built in. No fee until you hire.",
          link: "About the hiring platform",
          path: "/platform/",
          doc: { title: "Logistics Analyst · shortlist", rows: [["Candidate A", "5 of 5 verified", true], ["Candidate B", "4 of 5 verified", false], ["Candidate C", "Checking", false]] },
        },
        {
          who: "For hiring managers",
          name: "Recruitment",
          short: "We find, assess and present candidates for you.",
          text: "Our recruiters search, screen and interview for you. Every CV on your shortlist arrives checked.",
          link: "About our recruitment service",
          path: "/recruitment/",
          doc: { title: "Search · Head of Logistics", rows: [["Brief and profile", "Agreed", false], ["Search and interviews", "Done", false], ["Shortlist, CVs checked", "Sent", true]] },
        },
        {
          who: "For hiring teams",
          name: "PulsAnalys profiles",
          short: "Compare what the role needs with how a candidate works.",
          text: "Recruitment profiles from our partner PulsAnalys, based on DISC. Your team describes the role, candidates answer a questionnaire, and the two are compared.",
          link: "About PulsAnalys profiles",
          path: "/pulsanalys/",
          doc: { title: "Site manager · role profile", rows: [["Answers from the team", "6 of 6", true], ["Requirement profile", "Ready", true], ["Candidate A, person profile", "Compared", false]] },
        },
      ] as { who: string; name: string; short: string; text: string; link: string; path: string; doc: { title: string; rows: [string, string, boolean][] } }[],
    },
    apart: {
      label: "What sets us apart",
      heading: "What the CV says, and how the person works.",
      lead: "Most hiring compares CVs. We put two more things in front of the people who decide: every statement checked with its source, and a PulsAnalys profile that compares the candidate with what the team says the role needs.",
      text: "PulsAnalys AB in Stockholm makes DISC-based profiles for people, teams and recruitment. Its recruitment profile is part of our own recruitment, and companies on our hiring platform can order it for any job.",
      rows: [
        ["What the CV says", "Checked with the source by a verifier"],
        ["What the role needs", "A PulsAnalys recruitment profile, from the team's answers"],
        ["How the candidate works", "A PulsAnalys person profile"],
        ["Who decides", "Your hiring team, with all three in front of them"],
      ],
      link: "About PulsAnalys profiles",
    },
    sees: {
      heading: "The same report, wherever you meet the candidate",
      text: "A report lists each line of the CV, its status and the verifier's note. Jobseekers share it with a code, HR teams see it in the platform, and it comes with every shortlist our recruiters send.",
      link: "How we verify",
    },
    recruitmentFacts: {
      heading: "Recruitment",
      text: "For companies that want us to find the people and run the process.",
      rows: [
        ["Fee models", "Retained, contingency or fixed fee"],
        ["Shortlist", "Every CV checked before you see it"],
        ["Markets", "Nordics, Baltics and Poland"],
      ],
      link: "About our recruitment service",
    },
    services: [
      { who: "For jobseekers", name: "CV seal", text: "Have your CV checked once and share one report code with any employer.", path: "/cv-seal/" },
      { who: "For employers", name: "Hiring platform", text: "Post roles, review candidates and see which statements were confirmed. No fee until you hire.", path: "/platform/" },
      { who: "For hiring managers", name: "Recruitment", text: "We run the search with you, and every shortlisted CV arrives checked.", path: "/recruitment/" },
      { who: "For hiring teams", name: "PulsAnalys profiles", text: "Compare what the role needs with how each candidate works, in our recruitment or on the platform.", path: "/pulsanalys/" },
    ],
    routes: [
      {
        title: "Jobseekers",
        text: "Have your CV checked once, then share the report with employers through a personal code.",
        link: ["About the CV seal", "/cv-seal/"],
      },
      {
        title: "Companies",
        text: "A hiring platform with verification built in. It is free to use. You pay a fee when you hire.",
        link: ["About the hiring platform", "/platform/"],
      },
      {
        title: "Employers with a code",
        text: "Enter the code a candidate has given you to open their report.",
        inputLabel: "Report code",
        placeholder: "7KQ4 M2XD",
        submit: "Open report",
      },
    ],
    how: {
      heading: "Three checks for every line",
      intro: "A line is marked Verified only when a source has confirmed it and the evidence is on file.",
      steps: [
        {
          title: "Public records",
          text: "We list each statement on the CV and look for it in public sources, such as company and degree registers.",
        },
        {
          title: "Documents from the candidate",
          text: "Where the records are not enough, we ask the candidate for documents or for a contact at the source.",
        },
        {
          title: "Confirmation by a verifier",
          text: "A verifier contacts the university, employer or issuer, records what they confirmed, and signs off the report.",
        },
      ],
      note: "A line we cannot confirm is marked Not verified, with the reason.",
    },
    meaning: {
      heading: "What Verified means",
      text: "Verified means that we confirmed the statement with a source and keep the evidence on file. It is not a judgement of the person, and it is not a guarantee.",
      source: "From our verification standard",
      link: "Our verification standard",
    },
    seal: {
      heading: "CV verification",
      text: "For jobseekers who want employers to see a checked record.",
      rows: [
        ["Price", "SEK 1,490 incl. VAT"],
        ["Valid for", "36 months"],
        ["Ready", "10 working days after your last answer"],
        ["Report for an updated CV", "SEK 690"],
        ["Report languages", "Your CV's language and English"],
      ],
      link: "About the CV seal",
    },
    pulsFacts: {
      heading: "PulsAnalys profiles",
      text: "For hiring teams that want to compare the role with the candidate.",
      rows: [
        ["Based on", "DISC, by PulsAnalys AB, Stockholm"],
        ["Ordered", "In our recruitment or on the platform"],
        ["Price", "Set by PulsAnalys, shown before you order"],
      ],
      link: "About PulsAnalys profiles",
    },
    companies: {
      heading: "Hiring platform",
      text: "For HR teams that run their own hiring, with verification at each step.",
      rows: [
        ["Cost", "No fee until you hire"],
        ["Free trial", "Three months, no card"],
        ["Data", "Stored in the EU"],
        ["AI", "Your own model, or none"],
      ],
      link: "About the hiring platform",
    },
  },
};

export type Copy = typeof en;
