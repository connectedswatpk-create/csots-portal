
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CSOTS | Connected Swat Online Testing System",
  description: "Online examination and evaluation platform for Swat, KPK.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
