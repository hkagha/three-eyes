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
      heading: "Verified talent. Trusted hiring.",
      lead: "Three Eyes checks the statements on a CV against their sources and keeps the evidence. Jobseekers share the result with employers. Companies use the same checks in their hiring.",
      primary: "Verify my CV",
      links: [
        ["The CV seal, for jobseekers", "/cv-seal/"],
        ["The hiring platform, for companies", "/platform/"],
      ],
    },
    report: {
      caption: "Excerpt from a CV seal report. Sample data.",
      candidate: "Sample candidate",
      code: "Report code 7KQ4 M2XD",
      issued: "Issued 14 October 2026 · valid 36 months",
      lines: [
        { item: "MSc Industrial Engineering", detail: "Confirmed with the university", verified: true },
        { item: "Logistics Analyst, 2019–2023", detail: "Confirmed with former employer", verified: true },
        { item: "Swedish, professional level", detail: "Certificate on file", verified: true },
        { item: "Project lead, warehouse system", detail: "Employer did not reply in time", verified: false },
      ],
      summary: "3 of 4 lines verified",
      signed: "Signed off by verifier",
    },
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
      heading: "How a line is verified",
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
      link: "Our verification standard",
    },
    seal: {
      heading: "The CV seal",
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
    companies: {
      heading: "For companies",
      text: "Jobs, career page, candidates, interviews and offers, with verification at each step.",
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
