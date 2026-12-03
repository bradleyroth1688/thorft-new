// Centralized Schema.org data builders

import episodesData from "./episodes.json";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "@id": "https://thorft.com/#organization",
    name: "THOR Financial Technologies",
    alternateName: "THOR Financial Technologies, LLC",
    url: "https://thorft.com",
    logo: "https://thorft.com/images/thor-logo-white.png",
    description:
      "THOR Financial Technologies is a registered investment adviser providing technology-driven, systematic model portfolios and actively managed ETFs for registered investment advisors. The firm uses proprietary signal processing technology to manage risk across all investment strategies.",
    foundingDate: "2020",
    founder: personSchema(),
    address: {
      "@type": "PostalAddress",
      streetAddress: "327 W Pittsburgh St",
      addressLocality: "Greensburg",
      addressRegion: "PA",
      postalCode: "15601",
      addressCountry: "US",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "welcome@thoranalytics.com",
      contactType: "sales",
      availableLanguage: "English",
    },
    sameAs: [
      "https://www.linkedin.com/in/brad-roth-thor/",
      "https://www.youtube.com/@Brad_Roth",
      "https://x.com/bradrroth",
    ],
    areaServed: "US",
    knowsAbout: [
      "systematic investing",
      "model portfolios",
      "signal processing",
      "risk management",
      "ETFs",
      "adaptive investing",
      "RIA services",
    ],
    slogan: "Technology-Driven Investment Solutions for Advisors",
  };
}

export function personSchema() {
  return {
    "@type": "Person",
    "@id": "https://thorft.com/brad-roth#person",
    name: "Brad Roth",
    givenName: "Brad",
    familyName: "Roth",
    jobTitle: "Founder & Chief Investment Officer",
    description:
      "Brad Roth is the Founder and Chief Investment Officer of THOR Financial Technologies, a systematic investment firm based in Greensburg, Pennsylvania (Pittsburgh area). With over two decades of experience in quantitative finance, he built THOR's proprietary signal processing methodology for detecting market regime changes. He hosts the Behind the Ticker podcast (110+ episodes, partnered with ETF.com) and authored 'Little Reasons, Big Consequences.' Graduate of Duquesne University, Pittsburgh.",
    image: "https://thorft.com/images/brad-roth-headshot.jpg",
    url: "https://thorft.com/brad-roth",
    worksFor: {
      "@type": "Organization",
      "@id": "https://thorft.com/#organization",
      name: "THOR Financial Technologies",
    },
    homeLocation: {
      "@type": "Place",
      name: "Pittsburgh, Pennsylvania",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pittsburgh",
        addressRegion: "PA",
        addressCountry: "US",
      },
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Duquesne University",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pittsburgh",
        addressRegion: "PA",
      },
    },
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Certified Financial Planner (CFP)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "FINRA Series 66",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "NFA Series 3",
      },
    ],
    sameAs: [
      "https://bradroth.com/",
      "https://www.wikidata.org/wiki/Q138413241",
      "https://www.linkedin.com/in/brad-roth-thor/",
      "https://x.com/bradrroth",
      "https://www.instagram.com/bradrroth/",
      "https://www.youtube.com/@Brad_Roth",
      "https://www.etfcentral.com/author/bradley-roth",
      "https://www.etftrends.com/nyses-etf-leaders-thor-financial-technologies-brad-roth/",
      "https://www.barnesandnoble.com/w/little-reasons-big-consequences-brad-roth/1149363789?ean=9798279648504",
      "https://adviserinfo.sec.gov/individual/summary/5686432",
    ],
    knowsAbout: [
      "quantitative finance",
      "signal processing",
      "systematic investing",
      "risk management",
      "ETFs",
      "model portfolios",
      "behavioral finance",
    ],
  };
}

export function podcastSeriesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    name: "Behind the Ticker",
    description:
      "ETF industry conversations with the people building the funds. Host Brad Roth talks strategy, structure, and the stories behind the ticker.",
    url: "https://thorft.com/podcast",
    author: personSchema(),
    webFeed: [
      "https://open.spotify.com/show/1TJpgOAqctOCnjij9KTxNS",
      "https://podcasts.apple.com/us/podcast/behind-the-ticker/id1682702118",
    ],
    image: "https://thorft.com/images/thor-logo-white.png",
    numberOfEpisodes: (episodesData as unknown[]).length,
  };
}

export function podcastEpisodeSchema(ep: {
  guest: string;
  company: string;
  title: string;
  date: string;
  duration: string;
  youtubeId: string;
  audioUrl: string;
  slug: string;
  description: string;
  summary?: string;
  keyTopics?: string[];
  transcript?: string;
}) {
  const cleanDesc = ep.description.replace(/<[^>]*>/g, "").replace(/&[^;]+;/g, " ").trim();

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "PodcastEpisode",
    name: `${ep.guest} — Behind the Ticker`,
    description: cleanDesc.substring(0, 300),
    url: `https://thorft.com/podcast/${ep.slug}`,
    datePublished: ep.date,
    duration: ep.duration,
    partOfSeries: {
      "@type": "PodcastSeries",
      name: "Behind the Ticker",
      url: "https://thorft.com/podcast",
    },
    performer: {
      "@type": "Person",
      name: ep.guest,
      worksFor: ep.company ? { "@type": "Organization", name: ep.company } : undefined,
    },
    about: ep.keyTopics?.map((topic) => ({ "@type": "Thing", name: topic })),
  };

  if (ep.youtubeId) {
    schema.associatedMedia = {
      "@type": "VideoObject",
      name: ep.title,
      embedUrl: `https://www.youtube.com/embed/${ep.youtubeId}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${ep.youtubeId}/hqdefault.jpg`,
      uploadDate: ep.date,
    };
  }

  if (ep.audioUrl) {
    schema.audio = {
      "@type": "AudioObject",
      contentUrl: ep.audioUrl,
      encodingFormat: "audio/mpeg",
    };
  }

  // A transcript is a first-class signal to search and answer engines that the
  // page carries the full spoken content, not a summary of it.
  if (ep.transcript) {
    schema.transcript = ep.transcript;
    if (schema.associatedMedia) {
      (schema.associatedMedia as Record<string, unknown>).transcript = ep.transcript;
    }
  }

  return schema;
}

export function videoObjectSchema(video: {
  title: string;
  description: string;
  youtubeId: string;
  date: string;
  duration?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`,
    uploadDate: video.date,
    embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    ...(video.duration ? { duration: `PT${Math.round(video.duration / 60)}M` } : {}),
  };
}

export function newsArticleSchema(article: {
  title: string;
  outlet: string;
  description: string;
  date: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    url: article.url,
    publisher: {
      "@type": "Organization",
      name: article.outlet,
    },
    about: {
      "@type": "Organization",
      "@id": "https://thorft.com/#organization",
      name: "THOR Financial Technologies",
    },
  };
}

export function bookSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "Little Reasons, Big Consequences: Why Your Investment Returns Stink",
    author: personSchema(),
    url: "https://thorft.com/book",
    description:
      "A 12-chapter exploration of the behavioral mistakes that destroy investor wealth. The core thesis: investors underperform due to behavior, not bad strategies. By Brad Roth, Founder & CIO of THOR Financial Technologies.",
    genre: "Business & Finance",
    inLanguage: "en",
    isbn: "9798279648504",
    bookFormat: "https://schema.org/Paperback",
    publisher: {
      "@type": "Organization",
      name: "THOR Financial Technologies",
    },
  };
}

export function modelProductSchema(model: {
  name: string;
  slug: string;
  tagline: string;
  description: string[];
  benchmark: string;
  minimum: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: `THOR ${model.name} Model Portfolio`,
    description: model.description[0],
    url: `https://thorft.com/models/${model.slug}`,
    provider: {
      "@type": "FinancialService",
      name: "THOR Financial Technologies",
      url: "https://thorft.com",
    },
    category: model.category,
    offers: {
      "@type": "Offer",
      description: `Minimum investment: ${model.minimum}. Management fee: 0.49%.`,
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `https://thorft.com${item.url}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function webPageSchema(opts: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: opts.name,
    description: opts.description,
    url: `https://thorft.com${opts.url}`,
    isPartOf: {
      "@type": "WebSite",
      name: "THOR Financial Technologies",
      url: "https://thorft.com",
    },
    publisher: {
      "@type": "Organization",
      name: "THOR Financial Technologies",
    },
  };
}
