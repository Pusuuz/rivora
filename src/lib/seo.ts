import { siteCopy } from "@/data/site";
import type { Locale } from "@/lib/site-context";

const SITE_URL = "https://pusuuz-rivora.madaminochilov08.workers.dev";

const seoMeta: Record<Locale, { title: string; description: string; ogLocale: string }> = {
  en: {
    title: "RIVORA — AI Business Automation for Uzbekistan & Beyond",
    description:
      "RIVORA builds custom CRM, ERP, clinic platforms, Telegram bots, and multilingual AI assistants (UZ/RU/EN). First production release in 30 days.",
    ogLocale: "en_US",
  },
  ru: {
    title: "RIVORA — AI-автоматизация бизнеса, CRM, ERP и боты",
    description:
      "RIVORA разрабатывает кастомные CRM, ERP, системы для клиник, Telegram-ботов и AI-ассистентов (UZ/RU/EN). Первый релиз за 30 дней.",
    ogLocale: "ru_RU",
  },
  uz: {
    title: "RIVORA — Biznes uchun AI avtomatlashtirish, CRM, ERP va botlar",
    description:
      "RIVORA 30 kun ichida maxsus CRM, ERP, klinika tizimlari, Telegram-botlar va ko‘p tilli AI yordamchilarni (UZ/RU/EN) ishga tushiradi.",
    ogLocale: "uz_UZ",
  },
};

export function buildLocaleHead(locale: Locale, canonicalPath: string) {
  const { title, description, ogLocale } = seoMeta[locale];
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const faqs = siteCopy[locale].faq.items;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "RIVORA",
        url: SITE_URL,
        logo: `${SITE_URL}/favicon.svg`,
        email: "madaminochilov08@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tashkent",
          addressCountry: "UZ",
        },
        sameAs: ["https://t.me/Madamin_IUT"],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: ogLocale },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: `${SITE_URL}/og-image.svg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE_URL}/og-image.svg` },
    ],
    links: [
      { rel: "canonical", href: canonicalUrl },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}/en` },
      { rel: "alternate", hrefLang: "ru", href: `${SITE_URL}/ru` },
      { rel: "alternate", hrefLang: "uz", href: `${SITE_URL}/uz` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  };
}
