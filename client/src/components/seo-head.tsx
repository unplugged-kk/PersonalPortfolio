import { useEffect } from "react";
import { siteContent } from "@/data/siteContent";

/**
 * Applies document title and key meta tags from siteContent (including values merged from generated.resume.json).
 */
export function SeoHead() {
  useEffect(() => {
    const { seo, profile, contact } = siteContent;
    const base = seo.siteUrl.replace(/\/$/, "");
    const ogImage = seo.ogImagePath.startsWith("http") ? seo.ogImagePath : `${base}${seo.ogImagePath}`;

    document.title = seo.title;

    const setMeta = (selector: string, attr: "content" | "href", value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", seo.description);
    setMeta('meta[name="keywords"]', "content", seo.keywords);
    setMeta('link[rel="canonical"]', "href", seo.siteUrl);
    setMeta('meta[property="og:url"]', "content", seo.siteUrl);
    setMeta('meta[property="og:title"]', "content", seo.title);
    setMeta('meta[property="og:description"]', "content", seo.description);
    setMeta('meta[property="og:image"]', "content", ogImage);
    setMeta('meta[name="twitter:title"]', "content", seo.title);
    setMeta('meta[name="twitter:description"]', "content", seo.description);
    setMeta('meta[name="twitter:image"]', "content", ogImage);

    const ld = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.fullName,
      jobTitle: seo.jsonLd.jobTitle,
      url: seo.siteUrl,
      sameAs: [contact.linkedinUrl, profile.githubUrl],
      email: `mailto:${contact.email}`,
      knowsAbout: seo.jsonLd.knowsAbout,
    };

    let script = document.getElementById("portfolio-jsonld") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = "portfolio-jsonld";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(ld);
  }, []);

  return null;
}
