import type { AppProps } from 'next/app'
import Script from 'next/script'
import '../styles/fonts.css'
import '../styles/globals.css'
import { useWebSocketCleanup } from '../hooks/useWebSocketCleanup'

function MyApp({ Component, pageProps }: AppProps) {
  useWebSocketCleanup()
  return (
    <>
      <Script
        src="/chunks/react-refresh.js"
        strategy="lazyOnload"
        id="react-refresh"
      />
      <Component {...pageProps} />
    </>
  )
}

export default MyApp 