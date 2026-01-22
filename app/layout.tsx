import "./globals.css";

import { ProviderLayout } from "./providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ProviderLayout>{children}</ProviderLayout>
      </body>
    </html>
  );
}
