import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'روانلاین | مسیر آگاهانه‌تر زندگی',
  description: 'زیست‌بوم خودشناسی، آموزش روان‌شناختی و خدمات تخصصی روانلاین',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
