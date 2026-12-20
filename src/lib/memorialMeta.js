// Page metadata and schema.org data for Yousaf Chaudhry's pages. Used by the
// pages themselves and by api/memorial-page.js, which writes the same tags into
// the page head so Facebook, WhatsApp and X show his photo and name.

import {
  BASE_PATH,
  person,
  writingPath,
} from "../data/yousafChaudhry.js";

export const SITE_URL = "https://www.jklf.org";

export function personSchema() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}${BASE_PATH}#person`,
    name: person.nameEn,
    alternateName: [person.penNameEn, person.nameUr, person.penNameUr],
    birthDate: person.birthDate,
    deathDate: person.deathDate,
    birthPlace: {
      "@type": "Place",
      name: "Kotli, Jammu Kashmir",
    },
    deathPlace: {
      "@type": "Place",
      name: "Luton, United Kingdom",
    },
    jobTitle: person.roleEn,
    memberOf: {
      "@type": "Organization",
      name: "Jammu Kashmir Liberation Front",
      url: SITE_URL,
    },
    image: `${SITE_URL}${person.portrait}`,
    url: `${SITE_URL}${BASE_PATH}`,
  };
}

export function biographyMeta() {
  return {
    title: `${person.penNameEn} (${person.penNameUr}), ${person.datesEn}`,
    description: `${person.nameEn}, ${person.roleEn}. His life, his work for the movement and his writings in Urdu. ${person.nameUr} کی زندگی، خدمات اور تحریریں۔`,
    path: BASE_PATH,
    image: `${SITE_URL}${person.shareImage}`,
    type: "profile",
    schema: {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      mainEntity: personSchema(),
    },
  };
}

export function writingsMeta() {
  return {
    title: `Writings of ${person.penNameEn} (${person.penNameUr})`,
    description: `Columns, articles and statements by ${person.penNameEn}, in Urdu. ${person.penNameUr} کی تحریریں۔`,
    path: `${BASE_PATH}/writings`,
    image: `${SITE_URL}${person.shareImage}`,
    type: "website",
    schema: null,
  };
}

export function writingMeta(item) {
  const path = writingPath(item.slug);

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.description[0],
    inLanguage: "ur",
    author: personSchema(),
    image: `${SITE_URL}${item.scan ? item.scan.src : person.shareImage}`,
    mainEntityOfPage: `${SITE_URL}${path}`,
    publisher: {
      "@type": "Organization",
      name: "Jammu Kashmir Liberation Front",
      url: SITE_URL,
    },
  };

  if (item.date) article.datePublished = item.date;

  return {
    title: `${item.title} | ${person.penNameUr}`,
    description: item.description[0],
    path,
    image: `${SITE_URL}${person.shareImage}`,
    type: "article",
    schema: article,
  };
}
