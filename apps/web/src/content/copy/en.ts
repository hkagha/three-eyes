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
      "Three Eyes checks what a CV says, line by line, and shows employers the evidence. CV seal for jobseekers, a free hiring platform and recruitment for companies in the Nordics, the Baltics and Poland.",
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
    title: "Three Eyes · Verified talent. Trusted hiring.",
    hero: {
      eyebrow: "CV verification, hiring and recruitment",
      heading1: "Verified talent.",
      heading2: "Trusted hiring.",
      lead: "We check what a CV says, line by line, and show employers the evidence. Candidates prove their experience once. Employers see what was confirmed, and how.",
      primary: "Verify my CV",
      secondary: "Hire with Three Eyes",
      codeLink: "Have a report code?",
      scroll: "Scroll",
    },
    report: {
      caption: "Part of a CV seal report",
      candidate: "Sample candidate",
      code: "Report code 7KQ4 M2XD",
      issued: "Issued 14 Oct 2026 · valid 36 months",
      lines: [
        { item: "MSc Industrial Engineering", detail: "Confirmed with the university", verified: true },
        { item: "Logistics Analyst, 2019–2023", detail: "Confirmed with former employer", verified: true },
        { item: "Swedish, professional level", detail: "Certificate on file", verified: true },
        { item: "Project lead, warehouse system", detail: "Employer did not reply in time", verified: false },
      ],
      summary: "3 of 4 lines verified",
      opened: "Opened by 2 companies this week",
      openedDetail: "You see every company that opens your report.",
      phone: { title: "Your CV seal", status: "Ready", share: "Share code", valid: "Valid until Oct 2029" },
      signed: "Signed off by verifier",
    },
    facts: {
      label: "The CV seal in figures",
      items: [
        { value: "2", unit: "statuses", text: "Every line is Verified or Not verified. Nothing in between." },
        { value: "10", unit: "working days", text: "From your last answer to your finished report." },
        { value: "36", unit: "months", text: "How long one report and code stay valid." },
        { value: "9", unit: "languages", text: "Nordic, Baltic and Polish markets, plus English." },
      ],
    },
    doors: {
      label: "Start here",
      jobseeker: {
        eyebrow: "For jobseekers",
        title: "Prove your CV once. Share it with any employer.",
        text: "Every line checked, one code to share with any employer.",
        cta: "Verify my CV",
        more: "How the CV seal works",
      },
      employer: {
        eyebrow: "For companies",
        title: "Free to use. Pay only when you hire.",
        text: "A complete hiring platform with verification built into each step.",
        cta: "Explore the platform",
      },
      code: {
        eyebrow: "For employers",
        title: "Check a report code",
        text: "A candidate gave you a code. Enter it to see their report.",
        inputLabel: "Report code",
        placeholder: "7KQ4 M2XD",
        submit: "Check",
      },
    },
    how: {
      label: "How verification works",
      heading: "Each line on a CV goes through the same three checks.",
      lineLabel: "CV line",
      stageLabels: ["Public sources", "Your documents", "Verifier"],
      evidence: [
        ["Company register", "Example Logistics AB, active 2011–today"],
        ["Employment contract", "Uploaded by candidate · 2 pages"],
        ["Call with HR, former employer", "Dates and role confirmed · second verifier review"],
      ],
      line: "Logistics Analyst, Example Logistics AB, 2019–2023",
      steps: [
        {
          tag: "Software",
          title: "We read the CV and check public sources",
          text: "Software lists every statement on the CV and looks for public records that confirm it, such as company registers and degree registries.",
          status: "Company found in the register",
        },
        {
          tag: "Your documents",
          title: "You send what we can't find online",
          text: "We ask you for the documents and contacts we need. You answer in your account, in your own time.",
          status: "Employment contract received",
        },
        {
          tag: "Verifier",
          title: "A verifier confirms with the source",
          text: "A trained verifier contacts universities and former employers, records what was confirmed and signs off the report.",
          status: "Confirmed with former employer",
        },
      ],
      link: "Read our evidence standard",
    },
    statement: {
      heading1: "Three perspectives.",
      heading2: "One truth.",
      text: "The candidate knows their story. The employer needs to trust it. We stand between them as an independent third view, and we only write down what we can confirm.",
      roles: ["The candidate", "The employer", "Three Eyes"],
      link: "About Three Eyes",
    },
    employers: {
      label: "For companies",
      heading: "Hiring, with the facts checked first.",
      text: "Post jobs, run your career page and move candidates through interviews and offers. Verification sits inside the process, so you see confirmed facts before you spend time on interviews.",
      points: [
        ["Career page and job links", "Your own career page, job links and a widget for your website."],
        ["Profiles your team corrects", "CVs read into structured profiles that your team checks."],
        ["Your AI, or none", "Bring your own model. A person makes every decision."],
        ["Anonymised screening", "On by default until the interview stage."],
      ],
      cta: "Start free",
      secondary: "Book a demo",
      trialNote: "Three months free. No card needed.",
      dashboard: {
        job: "Warehouse Operations Lead",
        location: "Gothenburg · Full time",
        columns: ["Applied", "In review", "Interview", "Offer"],
        candidates: [
          { name: "Candidate 1042", col: 0, lines: "8 of 9 confirmed" },
          { name: "Candidate 1043", col: 0, lines: "Checking" },
          { name: "Candidate 1039", col: 1, lines: "CV seal attached" },
          { name: "Candidate 1031", col: 2, lines: "11 of 11 confirmed" },
          { name: "Candidate 1027", col: 3, lines: "CV seal attached" },
        ],
        anonymised: "Anonymised until interview",
      },
    },
    trust: {
      label: "What you can rely on",
      heading: "We're a verification company. So we show our work.",
      items: [
        {
          title: "Data stored in the EU",
          text: "Our databases and file storage are located in the European Union.",
        },
        {
          title: "Evidence for every line",
          text: "Each line on a report shows how it was checked, when, and by which verifier.",
        },
        {
          title: "People make the decisions",
          text: "Software suggests. A person decides. That applies to our verifiers and to hiring in the platform.",
        },
        {
          title: "Clear about our limits",
          text: "Verified means we confirmed it with a source and keep the evidence. We explain exactly what that covers.",
        },
      ],
      link: "How we verify",
    },
    guides: {
      label: "Guides",
      heading: "Hiring rules, country by country",
      text: "Practical guides for employers and candidates, with every figure sourced and dated.",
      items: [
        { country: "Sweden", title: "Checking applicants: what employers may do" },
        { country: "Finland", title: "Collecting applicant data with consent" },
        { country: "EU", title: "Pay transparency: what changes and when" },
      ],
      soon: "In preparation",
      cta: "All guides",
    },
    jobs: {
      label: "Jobs",
      heading: "Latest jobs on Three Eyes",
      empty: "Jobs appear here as soon as companies publish them on Three Eyes.",
      cta: "Browse all jobs",
    },
    final: {
      heading: "Start with one line of your CV. We'll check the rest.",
      primary: "Verify my CV",
      secondary: "Start free as a company",
    },
  },
};

export type Copy = typeof en;
