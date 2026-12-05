import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import BootstrapClient from './components/BootstrapClient';
import DashboardShell from "@/app/components/DashboardShell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: 'EXIM & DGFT Consultancy | Export-Import Licensing',
    template: '%s | EXIM & DGFT Consultancy',
  },
  description:
    'Expert assistance for Advance Authorisation, DFIA, EPCG, RoDTEP, RoSCTL, and EODC closure for exporters and importers.',
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <BootstrapClient />
        <DashboardShell>
          {children}
        </DashboardShell>
      </body>
    </html>
  );
}
