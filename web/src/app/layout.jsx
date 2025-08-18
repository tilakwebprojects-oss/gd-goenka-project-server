// app/layout.js
import './global.css'
import './font.css'
import './globals.scss'
import BootstrapInit from '@/helper/BootstrapInit'
import RouteScrollToTop from '@/helper/RouteScrollToTop'
import LoadPhosphorIcons from '@/helper/LoadPhosphorIcons'
import { Toaster } from 'react-hot-toast'
import Script from 'next/script'
import HeaderThree from '@/components/headerThree/HeaderThree'
import FooterFour from '@/components/FooterFour'
import CertificateFive from '@/components/CertificateFive'
import BlogThree from '@/components/BlogThree'
import BlogService from '@/services/blog'
export const metadata = {
  title: 'GD Goenka Healthcare',
  description:
    'GD Goenka University is one of the best universities in Delhi NCR, India offering a plethora of courses in engineering, management, MBA, fashion design, PhD, law, journalism, medical and hospitality and other. Visit our campus to know more.'
}
const fetchBlogs = async () => {
  try {
    const res = await BlogService.list({ limit: 3 })
    return res.data
  } catch (error) {
    console.error('Error occured while fetching the blogs:', error)
  }
}

export default async function RootLayout ({ children }) {
  const blogList = await fetchBlogs()
  return (
    <html lang='en'>
      <head>
        {/* GTM Script */}
        <Script
          async
          src='https://www.googletagmanager.com/gtag/js?id=GTM-NBQHT5BK'
        />
        <Script id='google-tag-manager-2' strategy='afterInteractive'>
          {` (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-NBQHT5BK');`}
        </Script>
      </head>
      <body suppressHydrationWarning>
        {/* GTM Noscript */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `
              <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NBQHT5BK"
              height="0" width="0" style="display:none;visibility:hidden"
              frameborder="0" scrolling="no"></iframe>
            `
          }}
        />

        <BootstrapInit />
        <LoadPhosphorIcons />
        <RouteScrollToTop />
        {/* <HeaderThree /> */}
        {children}
        <BlogThree blogList={blogList} />
        <CertificateFive />
        <FooterFour />
        <Toaster position='top-center' />
      </body>
    </html>
  )
}
