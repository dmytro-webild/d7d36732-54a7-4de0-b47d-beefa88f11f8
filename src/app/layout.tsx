import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";



export const metadata: Metadata = {
  title: 'ZINGER | Ultrapremium Luxury Fast Food, Minya',
  description: 'Experience ZINGER, a Hollywood-caliber luxury fast-food restaurant in Bani Mazar, Minya, serving crispy perfection until 4 AM. Indulge in gourmet burgers, chicken, pasta & pizza.',
  openGraph: {
    "title": "ZINGER | Ultrapremium Luxury Fast Food",
    "description": "Experience ZINGER, a Hollywood-caliber luxury fast-food restaurant in Bani Mazar, Minya, serving crispy perfection until 4 AM.",
    "url": "https://www.zingerrestaurant.com",
    "siteName": "ZINGER Restaurant",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/delicious-sandwich-fries-arrangemetn_23-2149235927.jpg",
        "alt": "ZINGER cinematic food presentation"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "ZINGER | Ultrapremium Luxury Fast Food",
    "description": "Experience ZINGER, a Hollywood-caliber luxury fast-food restaurant in Bani Mazar, Minya, serving crispy perfection until 4 AM.",
    "images": [
      "http://img.b2bpic.net/free-photo/delicious-sandwich-fries-arrangemetn_23-2149235927.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${sourceSans3.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
