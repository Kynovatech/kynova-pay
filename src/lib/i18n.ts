/**
 * Localization Foundation (Stage 02)
 * Prepared for Nigerian English (en-NG) and Hausa (ha) expansion.
 */
export type SupportedLocale = "en-NG" | "ha";

export interface AuthMessages {
  welcomeTitle: string;
  welcomeSubtitle: string;
  demoNotice: string;
}

const dictionaries: Record<SupportedLocale, AuthMessages> = {
  "en-NG": {
    welcomeTitle: "Beyond Payments. Powering Possibilities.",
    welcomeSubtitle: "Simple, transparent financial and digital services built for Nigeria.",
    demoNotice: "Demo Mode active — no real OTP or financial settlement is performed.",
  },
  ha: {
    welcomeTitle: "Fiye da Biyan Kuɗi. Buɗe Sabbin Damarmaki.",
    welcomeSubtitle: "Sabis na kuɗi da fasaha mai sauƙi da gaskiya don Najeriya.",
    demoNotice: "Yanayin Gwaji (Demo) yana aiki — ba a tura ainihin lambar sirri ko kuɗi ba.",
  },
};

export function getMessages(locale: SupportedLocale = "en-NG"): AuthMessages {
  return dictionaries[locale] ?? dictionaries["en-NG"];
}
