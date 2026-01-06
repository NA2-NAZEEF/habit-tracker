'use client'

import './globals.css'
import { ThemeProvider } from "@/components/theme-provider"
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/app-sidebar'
import { useEffect } from 'react'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  useEffect(() => {
    // initializeStorage();
  }, [])

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider>
            <div className="flex h-screen w-full">
              <AppSidebar />

              <main className="flex-1 overflow-auto">
                {/* Mobile menu trigger */}
                <div className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 lg:hidden">
                  <SidebarTrigger />
                  <h1 className="text-lg font-semibold">Habit Tracker</h1>
                </div>

                {/* Main content */}
                <div className="container mx-auto p-6 lg:p-8">
                  {children}
                </div>
              </main>
            </div>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
