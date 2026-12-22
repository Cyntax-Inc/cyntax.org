import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("/careers");
import CompanyPage from "@/components/CompanyPage";
export default function Page() {
  return (
    <CompanyPage
      {...{
        title: "Careers",
        intro:
          "Interested in working on software that you also help operate? Tell us about a system you built, a decision you made and what changed after launch.",
        cta: "Introduce yourself",
        href: "mailto:info@cyntax.org?subject=Careers%20inquiry",
        items: [
          [
            "Areas of interest",
            "Full-stack engineering, cloud infrastructure, deployment automation and technical support are central to our work.",
          ],
          [
            "What to share",
            "Include your preferred role, location and a link to a project or portfolio. Keep client information and private code out of your examples.",
          ],
          [
            "General inquiries",
            "This page accepts introductions. For a specific opening, ask our team about current availability before sending application documents.",
          ],
        ],
      }}
    />
  );
}
