import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import { fontVariables } from '@/lib/fonts';
import { getDictionary, isLocale, locales, localeMeta } from '@/lib/i18n';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Loader, loaderHeadScript } from '@/components/Loader';
import { MotionProvider } from '@/components/Motion';
import { JsonLd, organizationLd } from '@/components/JsonLd';
import { SITE_URL, asset } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#5c1a1f',
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL + '/'),
    title: { default: dict.meta.siteTitle, template: `%s` },
    description: dict.meta.siteDescription,
    applicationName: 'Gouridharpana Dance Academy',
    icons: { icon: asset('/favicon.svg') },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <html lang={localeMeta[locale].htmlLang} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderHeadScript }} />
        <JsonLd data={organizationLd()} />
        <noscript>
          <style>{'[style*="opacity:0"]{opacity:1!important}[style*="transform"]{transform:none!important}.gd-loader{display:none!important}'}</style>
        </noscript>
      </head>
      <body className="min-h-screen">
        <Loader label={dict.common.loading} skip={dict.cta.skipIntro} />
        <MotionProvider>
          <Header locale={locale} dict={dict} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer locale={locale} dict={dict} />
        </MotionProvider>
      </body>
    </html>
  );
}
