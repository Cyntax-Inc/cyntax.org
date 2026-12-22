import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("/about");
import CompanyPage from "@/components/CompanyPage";
export default function Page() {
  return (
    <CompanyPage
      {...{
        title: "About Cyntax",
        intro:
          "We build software and run the infrastructure behind it. Our work spans the first architecture review, production deployment and ongoing support.",
        cta: "Discuss a project",
        href: "/contact",
        items: [
          [
            "Software engineering",
            "We map the workflows your team relies on, then build the interfaces, APIs and data services that connect them.",
          ],
          [
            "Cloud operations",
            "We configure hosting, DNS, access controls and monitoring around the availability and recovery needs of your application.",
          ],
          [
            "Release engineering",
            "We automate builds and testing, define how changes reach production and document how to roll back a release.",
          ],
        ],
      }}
    />
  );
}
