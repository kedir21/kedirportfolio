
import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
	metadataBase: new URL("http://localhost:3000/"),

	title: {
		template: "%s | Kedir Portfolio",
		default: "kedir portfolio",
	},
	authors: {
		name: "kedir nasir",
	},

	description:
		"A 💻 developer from Addis Ababa, Ethiopia. I love writing neat, fast code and staying updated with the newest tech tools. This helps me specialize in React, Next.js, and Full Stack development. 🚀",
	openGraph: {
		title: "kedir portfolio",
		description:
			"A 💻 developer from Addis Ababa, Ethiopia. I love writing neat, fast code and staying updated with the newest tech tools. This helps me specialize in React, Next.js, and Full Stack development. 🚀",
		url: "",
		siteName: "kedir portfolio website",
		images: "/kedirportfolio.png",
		type: "website",
	},
	keywords: ["next js portfolio", "ethiopian developer", "react developer"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={spaceGrotesk.className}>
      <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </body>
    </html>
  );
}
