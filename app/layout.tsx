import './globals.css';
import { ReactNode } from 'react';
import Toast from '@/components/Providers/ToastProvider';

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="h-screen w-full bg-gradient-to-br from-[#B0BDE5] to-[#C5B3DC]">
        {children}

        <Toast />
      </body>
    </html>
  );
}
