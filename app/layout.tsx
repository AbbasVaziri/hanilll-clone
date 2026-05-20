import localFont from "next/font/local";
import "./globals.css";
import "@neshan-maps-platform/mapbox-gl/dist/NeshanMapboxGl.css";
import { Providers } from "./provider";
import { Toaster } from "@/components/ui/sonner";
import ProviderHeader from "@/components/layout/ProviderHeader";
import ProviderFooter from "@/components/layout/ProviderFooter";
import Analytics from "@/components/Analytics";
import { AuthProvider } from "@/providers/AuthProvider";
import { MetadataProvider } from "@/providers/MetadataProvider";
import ScrollToTop from "@/components/ScrollToTop";

const iranSansX = localFont({
  src: [
    {
      path: "../public/fonts/IRANSansXFaNum-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/IRANSansXFaNum-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/IRANSansXFaNum-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/IRANSansXFaNum-DemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/IRANSansXFaNum-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-iranSansX",
});

// function DefaultHead() {
//   return (
//     <>
//       <title key="app-title">هانیل</title>
//       <meta
//         key="app-desc"
//         name="description"
//         content="پلتفرمی نوین و جامع برای زنان است که بستری برای ارتقای سبک زندگی، ایفای نقش‌های اجتماعی و اشتغال منعطف را فراهم می‌کند."
//       />
//     </>
//   );
// }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${iranSansX.className} antialiased scroll-smooth flex flex-col min-h-screen`}
      >
        <Providers>
          <AuthProvider>
            <MetadataProvider>
              <ProviderHeader />
              <main className="flex-1">{children}</main>
              <ProviderFooter />
              <Toaster
                position="top-center"
                richColors
                expand
                visibleToasts={5}
                className="flex flex-row-reverse"
              />
            </MetadataProvider>
          </AuthProvider>
        </Providers>
        <ScrollToTop />
        <Analytics />
      </body>
    </html>
  );
}
