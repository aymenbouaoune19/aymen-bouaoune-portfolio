import { site, localePath, type Locale } from "./site";
import type { Dictionary } from "./content";

export const buildSchema = (locale: Locale, dict: Dictionary) => {
  const pageUrl = `${site.url}${localePath(locale)}`;
  const personId = `${site.url}/#person`;
  const orgId = `${site.url}/#wander-agency`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: [site.altName, "Aymen Bouaoune Wander Agency"],
        givenName: "Aymen",
        familyName: "Bouaoune",
        url: site.url,
        image: `${site.url}${site.photo}`,
        email: `mailto:${site.email}`,
        jobTitle: ["Full-Stack Developer", "Mobile Developer", "Founder"],
        description: dict.meta.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressCountry: "DZ",
        },
        nationality: { "@type": "Country", name: "Algeria" },
        founder: { "@id": orgId },
        worksFor: { "@id": orgId },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: site.university.name,
          url: site.university.url,
        },
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "Bachelor's degree in Information Systems",
            recognizedBy: { "@type": "CollegeOrUniversity", name: site.university.name },
          },
        ],
        knowsAbout: [
          "Full-stack web development",
          "Mobile application development",
          "Flutter",
          "Android",
          "React",
          "Next.js",
          "Laravel",
          "Node.js",
          "Python",
          "Data Science",
          "Artificial Intelligence",
          "Computer networks",
        ],
        knowsLanguage: ["ar", "fr", "en"],
        sameAs: [site.social.github, site.social.linkedin, site.social.facebook, site.agency.url],
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.agency.name,
        url: site.agency.url,
        founder: { "@id": personId },
        foundingDate: "2024",
        address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "DZ" },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile`,
        url: pageUrl,
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage: locale,
        mainEntity: { "@id": personId },
        isPartOf: { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name },
      },
    ],
  };
};
