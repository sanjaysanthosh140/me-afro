import type { Metadata } from "next";
import { Epilogue, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/providers/store-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AccountModal } from "@/components/account/account-modal";
import { QuickAddModal } from "@/components/cart/quick-add-modal";
import { StoreToast } from "@/components/layout/store-toast";

const epilogue = Epilogue({
  variable: "--font-epilogue",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Me-Afro | Direct-to-Artisan African Marketplace",
  description:
    "Discover handcrafted African homeware, baobab woodcarvings, bogolan textiles, jewelry, and botanical wellness crafts directly from independent guilds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${epilogue.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-surface text-on-surface">
        <StoreProvider>
          <SiteHeader />
          <main className="flex-1 w-full bg-surface">{children}</main>
          <SiteFooter />
          <QuickAddModal />
          <AccountModal />
          <StoreToast />
        </StoreProvider>
      </body>
    </html>
  );
}
