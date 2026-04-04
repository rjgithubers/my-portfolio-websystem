import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { ThemeProvider } from "@/components/provider/theme-provider";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-sans" 
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Arjay Decio | Web Designer & Developer",
  description: "I build visually stunning and intuitive digital experiences",
  icons: {
    icon: "/favicon.ico",
  },
};

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <>
//     <html lang="en" suppressHydrationWarning>
//       <body
//         className={cn(
//           "flex flex-col min-h-screen font-sans antialiased",
//         )}
//       >
//         <ThemeProvider
//           attribute="class"
//           defaultTheme="system"
//           enableSystem
//           disableTransitionOnChange
//         >
//           <Header />
//           {children}
//           <Footer />
//         </ThemeProvider>
//       </body>
//     </html>
//     </>
//   );
// }

export default function RootLayout({ children }: { children: React.ReactNode}) {
  return (
    <>
      <html lang="en" suppressHydrationWarning>
        <head />
        <body>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            {children}
            <Footer />
          </ThemeProvider>
        </body>
      </html>
    </>
  )
}