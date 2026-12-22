import { paths, origin } from "@/lib/site";
export default function sitemap() {
  return paths.map((path) => ({ url: origin + path }));
}
