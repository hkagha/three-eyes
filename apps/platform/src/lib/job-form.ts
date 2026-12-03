import type { JobInput } from "./repo/jobs";
import { formNumber, str } from "./scope-from";
export function readJobForm(f: FormData): JobInput {
  const min = formNumber(f.get("salaryMin"));
  const max = formNumber(f.get("salaryMax"));
  return {
    title: str(f.get("title")), location: str(f.get("location")), employmentType: str(f.get("employmentType")), workMode: str(f.get("workMode")),
    description: str(f.get("description")).slice(0, 20000), closesOn: str(f.get("closesOn")) || null,
    salaryMin: Number.isNaN(min) ? null : min, salaryMax: Number.isNaN(max) ? null : max,
    salaryCurrency: str(f.get("salaryCurrency")) || null, salaryPeriod: str(f.get("salaryPeriod")) || null,
  };
}
export const blankJob: JobInput = { title: "", location: "", employmentType: "full_time", workMode: "on_site", description: "", salaryPeriod: "month" };
export const labels = {
  employment: { full_time: "Full-time", part_time: "Part-time", temporary: "Temporary", internship: "Internship" } as Record<string, string>,
  mode: { on_site: "On site", hybrid: "Hybrid", remote: "Remote" } as Record<string, string>,
  status: { draft: "Draft", published: "Published", closed: "Closed" } as Record<string, string>,
  stage: { applied: "Applied", screening: "Screening", interview: "Interview", offer: "Offer", hired: "Hired", rejected: "Rejected", withdrawn: "Withdrawn" } as Record<string, string>,
};
export const fmtDate = (iso: string | null | undefined) => (iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Stockholm" }) : "");
export function ago(iso: string) {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  return d <= 0 ? "Today" : `${d} d`;
}
