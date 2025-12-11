import type { Metadata } from "next";
import { Work_Sans, PT_Serif, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { GSAPProvider } from "@/app/contexts/GSAPContext";
import SmoothScroll from '@/app//components/SmoothScroll';
// import ToastWrapper from "./components/ToastWrapper";
import { getHeaderFooterData } from '@/utils/headerFooter.fetch';
import PageLoader from "./components/PageLoader";
import { Suspense } from 'react';
import { getServerSession } from "next-auth";
import SessionProvider from '@/app/components/SessionProvider';

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const ptSerif = PT_Serif({
  variable: "--font-pt-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"]
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Dhamecha",
  description: "",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const data = await getHeaderFooterData();
  const session = await getServerSession();

  return (
    <html lang="en">
      <body
        className={`${workSans.variable} ${ptSerif.variable} ${inter.variable} antialiased min-h-screen`}
      >
        <Suspense fallback={null}>
          <PageLoader />
        </Suspense>
        <SessionProvider session={session}>
          <GSAPProvider>
            <SmoothScroll>
              {/* <ToastWrapper /> */}
              {
                data?.header && <Header navbarData={data.header} />
              }
              <main>{children}</main>
              {
                data?.footer && <Footer footerData={data.footer} />
              }
            </SmoothScroll>
          </GSAPProvider>
        </SessionProvider>

      </body>
    </html>
  );
}
