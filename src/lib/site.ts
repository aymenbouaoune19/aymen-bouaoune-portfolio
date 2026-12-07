export const site = {
  url: "https://aymen.wander-dz.com",
  name: "Aymen Bouaoune",
  altName: "Bouaoune Aymen",
  email: "bouaouneaymen3@gmail.com",
  whatsapp: "https://wa.me/213793479117",
  phoneDisplay: "+213 793 47 91 17",
  city: "Sétif",
  country: "Algeria",
  photo: "/aymen-bouaoune.jpg",
  photoWebp: "/aymen-bouaoune.webp",
  cv: "/aymen-bouaoune-cv.pdf",
  agency: {
    name: "Wander Agency",
    url: "https://www.wander-dz.com",
  },
  social: {
    github: "https://github.com/aymenbouaoune19",
    linkedin: "https://www.linkedin.com/in/aymen-bouaoune-4aa43a284/",
    facebook: "https://www.facebook.com/profile.php?id=61586118411103",
  },
  university: {
    name: "Université Ferhat Abbas Sétif 1",
    url: "https://www.univ-setif.dz",
  },
} as const;

export type Locale = "en" | "fr";

export const locales: Locale[] = ["en", "fr"];

export const localePath = (locale: Locale, hash = ""): string =>
  `${locale === "en" ? "/" : "/fr/"}${hash}`;
