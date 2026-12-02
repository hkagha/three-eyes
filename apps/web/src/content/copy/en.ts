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
      lead: "We check what a CV says, line by line, and show employers the evidence. Candidates prove their experience once. Employers see what was confirmed, and how.",
    },
    doors: {
      label: "Start here",
      jobseeker: {
        title: "Verify my CV",
        text: "Get every line of your CV checked and share the result with one code.",
        cta: "See how the CV seal works",
      },
      employer: {
        title: "Hire with Three Eyes",
        text: "A free hiring platform with verification built in. You pay only when you hire.",
        cta: "Explore the platform",
      },
      code: {
        title: "Check a report code",
        text: "A candidate gave you a code. Enter it to see their report.",
        inputLabel: "Report code",
        placeholder: "7KQ4 M2XD",
        submit: "Check",
      },
    },
    report: {
      caption: "Part of a CV seal report",
      candidate: "Sample candidate",
      issued: "Issued 14 Oct 2026 · valid 36 months",
      lines: [
        { item: "MSc Industrial Engineering", detail: "Confirmed with the university", verified: true },
        { item: "Logistics Analyst, 2019–2023", detail: "Confirmed with former employer", verified: true },
        { item: "Swedish, professional level", detail: "Certificate on file", verified: true },
        { item: "Project lead, warehouse system", detail: "Employer did not reply in time", verified: false },
      ],
      summary: "3 of 4 lines verified",
    },
    how: {
      label: "How verification works",
      heading: "Each line on a CV goes through the same three checks.",
      steps: [
        {
          title: "We read the CV and check public sources",
          text: "Software lists every statement on the CV and looks for public records that confirm it, such as company registers and degree registries.",
        },
        {
          title: "You send what we can't find online",
          text: "We ask you for the documents and contacts we need. You answer in your account, in your own time.",
        },
        {
          title: "A verifier confirms with the source",
          text: "A trained verifier contacts universities and former employers, records what was confirmed and signs off the report.",
        },
      ],
      link: "Read our evidence standard",
    },
    jobseekers: {
      label: "For jobseekers",
      heading: "Prove your CV once. Share it with every employer.",
      text: "Employers can see in seconds what was confirmed, by whom and when. You decide who gets the code, and you can see each time it's opened.",
      price: "SEK 1,490",
      priceNote: "One-time fee incl. VAT. Valid 36 months.",
      rows: [
        ["Every line on your CV checked", "Education, jobs, languages, certificates"],
        ["Report ready", "10 working days after your answers"],
        ["Updated CV later", "SEK 690"],
        ["Report languages", "Your CV's language and English"],
      ],
      cta: "Verify my CV",
      sampleCta: "See a sample report",
    },
    employers: {
      label: "For companies",
      heading: "Free to use. Pay only when you hire.",
      text: "Post jobs, run your career page and move candidates through interviews and offers. Verification sits inside the process, so you see confirmed facts before you spend time on interviews.",
      points: [
        "Your career page, job links and a widget for your own website",
        "Candidate profiles read from CVs, checked and corrected by your team",
        "Bring your own AI model, or use none at all",
        "Anonymised screening until the interview stage",
      ],
      cta: "Start free",
      secondary: "Book a demo",
      trialNote: "Three months free. No card needed.",
    },
    trust: {
      label: "What you can rely on",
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
    story: {
      heading: "Three perspectives. One truth.",
      text: "The candidate knows their story. The employer needs to trust it. We stand between them as an independent third view, and we only write down what we can confirm.",
      link: "About Three Eyes",
    },
    jobs: {
      label: "Jobs",
      heading: "Latest jobs on Three Eyes",
      empty: "Jobs appear here as soon as companies publish them on Three Eyes.",
      cta: "Browse all jobs",
    },
  },
};

export type Copy = typeof en;
