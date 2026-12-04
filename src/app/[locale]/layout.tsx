import "./globals.css";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { WhatsAppWrapper } from "@/components/whatsapp/whatsApp-wrapper";
import { MotionProvider } from "@/contexts/motion-provider";
import { routing } from "@/i18n/routing";
import {
  font__primary,
  font__secondary,
  font__service,
  font__service__secondary,
} from "@/lib/fonts";

const languages = {
  "pt-BR": "/",
  en: "/en",
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");

  return {
    title: t("title"),
    description: t("description"),

    alternates: {
      canonical: "/",
      languages,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface ILocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: ILocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  return (
    <html lang={locale} className="scroll-smooth">
      <body
        className={`${font__primary.variable} ${font__secondary.variable} ${font__service.variable} ${font__service__secondary.variable} 
        bg-background text-foreground antialiased`}
      >
        <NextIntlClientProvider>
          <MotionProvider>{children}</MotionProvider>
        </NextIntlClientProvider>

        <WhatsAppWrapper />
      </body>
    </html>
  );
}
