import "@/styles/globals.css";

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getTranslations } from "next-intl/server";

import { Backdrop } from "@/components/atoms/Backdrop";
import { Footer } from "@/components/organisms/Footer";
import { Header } from "@/components/organisms/Header";
import { AUTHOR, SITE_NAME, SITE_URL } from "@/constants/site";
import { GITHUB_URL, LINKEDIN_URL } from "@/constants/socialMedia";
import { AppProvider } from "@/provider/AppProvider";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

type RootLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const OPEN_GRAPH_LOCALES: Record<string, string> = {
  en: "en_US",
  pt: "pt_BR",
};

export const viewport: Viewport = {
  themeColor: "#0d020d",
  colorScheme: "dark",
};

export const generateMetadata = async ({
  params,
}: Pick<RootLayoutProps, "params">): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations("metadata");
  const title = t("title");
  const description = t("description");

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: SITE_NAME,
    authors: { name: AUTHOR, url: SITE_URL },
    creator: AUTHOR,
    referrer: "origin-when-cross-origin",
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      siteName: SITE_NAME,
      title,
      description,
      locale: OPEN_GRAPH_LOCALES[locale],
      images: {
        url: "/share-image.png",
        width: 1200,
        height: 630,
        alt: t("image-alt"),
      },
    },
    twitter: { card: "summary_large_image", title, description },
  };
};

const profileData = ({ jobTitle }: { jobTitle: string }) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: AUTHOR,
    url: SITE_URL,
    jobTitle,
    sameAs: [LINKEDIN_URL, GITHUB_URL],
  },
});

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { locale } = await params;
  const t = await getTranslations("presentation");

  return (
    <html
      className={`${geist.variable} ${geistMono.variable} scroll-pt-20 antialiased motion-safe:scroll-smooth`}
      data-scroll-behavior="smooth"
      lang={locale}
    >
      <body className="relative flex min-h-dvh w-full flex-col overflow-x-hidden bg-bg-canvas font-body text-text-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profileData({ jobTitle: t("title") })),
          }}
        />
        <AppProvider>
          <Backdrop />
          <Header />

          <main
            id="top"
            className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 md:px-8"
          >
            {children}
          </main>

          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
