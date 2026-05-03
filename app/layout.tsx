import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Startup Growth KPI Alerter — Alert When Metrics Hit Danger Zones',
  description: 'Monitor CAC, LTV, burn rate, and runway. Get instant alerts when your startup KPIs cross critical thresholds before it is too late.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ad58aee7-a2c5-486f-b49c-0dbb2e3c203a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
