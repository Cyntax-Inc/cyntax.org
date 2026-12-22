import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("/status");
import CompanyPage from "@/components/CompanyPage";
export default function Page() {
  return (
    <CompanyPage
      {...{
        title: "Service status",
        intro:
          "Live monitoring data is unavailable on this page. For a service update, contact support with the affected domain and the time the issue began.",
        cta: "Report an issue",
        href: "/support",
        items: [
          [
            "Website unavailable",
            "Check whether the issue affects one page or the entire domain. Include the URL and any error code you see.",
          ],
          [
            "Account access",
            "If you cannot sign in, email support@cyntax.org from your account address. Never send passwords or verification codes.",
          ],
          [
            "Existing incident",
            "Reply to the original support thread with the incident reference, time zone and any change in business impact.",
          ],
        ],
      }}
    />
  );
}
