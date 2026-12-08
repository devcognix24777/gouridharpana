import { Cormorant_Garamond, Jost, Noto_Serif_Malayalam, Manjari, Noto_Sans_Devanagari, Tiro_Devanagari_Hindi } from 'next/font/google';

export const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});
export const sans = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-jost', display: 'swap' });
export const mlSerif = Noto_Serif_Malayalam({ subsets: ['malayalam'], weight: ['400', '500', '600'], variable: '--font-ml-serif', display: 'swap', preload: false });
export const mlSans = Manjari({ subsets: ['malayalam'], weight: ['400', '700'], variable: '--font-ml-sans', display: 'swap', preload: false });
export const hiSans = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['300', '400', '500'], variable: '--font-hi-sans', display: 'swap', preload: false });
export const hiSerif = Tiro_Devanagari_Hindi({ subsets: ['devanagari'], weight: ['400'], style: ['normal', 'italic'], variable: '--font-hi-serif', display: 'swap', preload: false });

export const fontVariables = [display, sans, mlSerif, mlSans, hiSans, hiSerif].map((f) => f.variable).join(' ');
