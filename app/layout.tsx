import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YDS MASTER",
  description: "Profesyonel YDS sınav hazırlık platformu",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
