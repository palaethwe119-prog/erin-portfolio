import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'Erin — Palae Thwe', template: '%s — Erin' },
  description: 'Palae Thwe — Bangkok based Burmese Graphic Designer. Branding, illustration, photography and multi media.',
}
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body id="top">{children}</body></html>
}