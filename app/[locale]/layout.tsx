import type { Metadata } from "next";
import { Readex_Pro } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { DirectionProvider } from "@/components/ui/direction";
import { routing } from "@/i18n/routing";
import { SiteHeader } from "@/components/layout/site-header";
import { QueryProvider } from "@/components/query-provider";
import { SavedTendersProvider } from "@/features/tenders/saved-tenders-context";
import "../globals.css";

const readexPro = Readex_Pro({
  subsets: ["arabic", "latin"],
  variable: "--font-readex",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return { title: t("title") };
}

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await getLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} className={`${readexPro.variable} h-full antialiased`}>
      <body className="min-h-full">
        <NextIntlClientProvider>
          <QueryProvider>
            <SavedTendersProvider>
              <DirectionProvider direction={dir}>
                <SiteHeader />
                <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
              </DirectionProvider>
            </SavedTendersProvider>
          </QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}