import type { Metadata } from "next";
import "./globals.css";
import { GlacixProvider } from "@/lib/context/GlacixContext";

export const metadata: Metadata = {
  title: "GLACIX Control Tower — Cold-Chain Telemetry & AI Intelligence",
  description:
    "Enterprise cold-chain hardware, IoT monitoring and AI risk intelligence platform for refrigerated logistics and pharmaceutical fleets.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-sky-500 selection:text-white">
        <GlacixProvider>{children}</GlacixProvider>
      </body>
    </html>
  );
}
