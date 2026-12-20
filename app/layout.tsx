import type { Metadata } from "next"
import { JetBrains_Mono, Poppins } from "next/font/google"

import { SiteChrome } from "@/components/layout/site-chrome"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { getCmsSnapshot } from "@/lib/cms/db"
import { buildThemeCssOverrides } from "@/lib/cms/theme"
import { cn } from "@/lib/utils"

import "./globals.css"

export const revalidate = 3600

const fontPoppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
})

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
})

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getCmsSnapshot()
  const customFavicon = settings.branding.faviconUrl?.trim()
  return {
    title: {
      default: `${settings.name} | UK Road Freight & Commercial Haulage`,
      template: `%s | ${settings.name}`,
    },
    description: settings.description,
    keywords: [
      "UK Road Freight",
      "Wolverhampton Haulage",
      "West Midlands Transport",
      "Pallet Distribution UK",
      "Dedicated Freight Transport",
      settings.name,
    ],
    ...(customFavicon
      ? {
          icons: {
            icon: [{ url: customFavicon }],
            apple: [{ url: customFavicon }],
          },
        }
      : {}),
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { settings, pages } = await getCmsSnapshot()
  const themeCss = buildThemeCssOverrides(settings.branding)
  const defaultThemeMode = settings.branding.defaultThemeMode || "light"

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-sans antialiased",
        fontPoppins.variable,
        fontMono.variable
      )}
    >
      <head>
        {themeCss ? (
          <style
            id="cms-theme-overrides"
            dangerouslySetInnerHTML={{ __html: themeCss }}
          />
        ) : null}
      </head>
      <body className="flex min-h-svh flex-col bg-background text-foreground selection:bg-signal/25 selection:text-foreground">
        <ThemeProvider defaultTheme={defaultThemeMode}>
          <SiteChrome
            header={<SiteHeader settings={settings} pages={pages} />}
            footer={<SiteFooter settings={settings} pages={pages} />}
          >
            {children}
          </SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  )
}
