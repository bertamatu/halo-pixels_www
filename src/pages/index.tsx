import { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'

const Home: NextPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-anti-flash-500">
      <Head>
        <title>Halo Pixels | Creative Digital Solutions</title>
        <meta name="description" content="Independent web development and digital solutions by Berta Matuliauskiene. Specializing in web development, mobile applications, and personal brand building." />
        <meta name="keywords" content="web development, mobile apps, personal branding, digital solutions, full stack developer, independent developer" />

        {/* Open Graph / Social Media */}
        <meta property="og:title" content="Halo Pixels | Creative Digital Solutions" />
        <meta property="og:description" content="Independent web development and digital solutions by Berta Matuliauskiene" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://halopixels.com" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Halo Pixels | Creative Digital Solutions" />
        <meta name="twitter:description" content="Independent web development and digital solutions by Berta Matuliauskiene" />

        {/* Other Important Meta Tags */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="author" content="Berta Matuliauskiene" />

        <link rel="canonical" href="https://halopixels.com" />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "http://schema.org",
              "@type": "ProfessionalService",
              "name": "Halo Pixels",
              "description": "Independent web development and digital solutions",
              "url": "https://halopixels.com",
              "founder": {
                "@type": "Person",
                "name": "Berta Matuliauskiene"
              },
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "Your Country"
              },
              "sameAs": [
                "https://www.instagram.com/berta.codes/",
                "https://www.linkedin.com/",
                "https://www.bertacodes.com/"
              ]
            })
          }}
        />
      </Head>

      {/* Header */}
      <header className="fixed w-full bg-white/80 backdrop-blur-md z-50">
        <nav className="container mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <span className="text-xl md:text-2xl font-bold font-mono text-night-500">HALO PIXELS</span>
            {/* Mobile menu button */}
            <button className="md:hidden">
              <div className="w-6 h-6 bg-turquoise-500 rounded-full"></div>
            </button>
            {/* Desktop menu */}
            <div className="hidden md:flex items-center gap-8">
              <div className="w-6 h-6 bg-turquoise-500 rounded-full"></div>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center py-24 px-4 md:px-8">
        <div className="w-full max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            {/* Middle Column */}
            <div className="hidden md:flex md:col-span-4 flex-col items-center">
              <div className="bg-turquoise-500 rounded-full p-6 md:p-8 mb-8">
                <div className="w-12 md:w-16 h-12 md:h-16 flex items-center justify-center">
                  <svg className="w-6 md:w-8 h-6 md:h-8" viewBox="0 0 24 24" fill="none">
                    <path d="M12 15.2L7.4 10.6L8.8 9.2L12 12.4L15.2 9.2L16.6 10.6L12 15.2Z" fill="currentColor" />
                  </svg>
                </div>
              </div>
              <div className="text-center space-y-2">
                <p className="text-night-500 font-mono text-sm">INNOVATIVE</p>
                <p className="text-night-500 font-bold font-mono">SOLUTIONS</p>
              </div>
              <div className="w-px h-32 bg-night-200 my-8"></div>
              <div className="text-center font-mono">
                <p>TRANSFORM</p>
                <p>YOUR</p>
                <p className="font-bold">VISION</p>
              </div>
              <div className="mt-8">
                <p className="text-night-500 font-mono text-sm">COLLABORATE AS</p>
                <p className="text-night-500 font-bold">TECH PARTNER</p>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-span-1 md:col-span-8 md:col-start-5">
              <h1
                className="text-4xl md:text-7xl font-bold font-mono text-night-500 mb-12"
                style={{ contentVisibility: 'auto' }}
              >
                <span className="inline-block">ELEVATE</span>
                <br />
                <span className="inline-block">YOUR DIGITAL</span>
                <br />
                <span className="inline-block">PRESENCE</span>
              </h1>

              <div className="flex flex-col md:flex-row gap-4 mb-16">
                <Link href="/about" className="bg-night-500 text-turquoise-500 px-8 py-3 rounded-full font-mono text-sm hover:bg-night-400 transition-colors text-center">
                  ABOUT
                </Link>
                <a
                  href="mailto:info.halopixels@gmail.com"
                  className="bg-white text-night-500 px-8 py-3 rounded-full border border-night-200 font-mono text-sm hover:bg-gray-50 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Let's talk</span>
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>

              {/* Timeline */}
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <span className="text-3xl md:text-4xl font-bold font-mono">01</span>
                  <div className="flex-1 border-b border-night-200"></div>
                  <div className="flex gap-4 items-center">
                    <div className="w-10 md:w-12 h-10 md:h-12 bg-munsell-500 rounded-full"></div>
                    <div className="block">
                      <p className="text-sm font-mono">Personal Brand</p>
                      <p className="text-sm font-mono text-night-400">Social Media Growth</p>
                    </div>
                    <span className="text-night-400 font-mono text-sm">/2020</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-3xl md:text-4xl font-bold font-mono">02</span>
                  <div className="flex-1 border-b border-night-200"></div>
                  <div className="flex gap-4 items-center">
                    <div className="w-10 md:w-12 h-10 md:h-12 bg-turquoise-500 rounded-full"></div>
                    <div className="block">
                      <p className="text-sm font-mono">Web Development</p>
                      <p className="text-sm font-mono text-night-400">Full-stack Solutions</p>
                    </div>
                    <span className="text-night-400 font-mono text-sm">/2021</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-3xl md:text-4xl font-bold font-mono">03</span>
                  <div className="flex-1 border-b border-night-200"></div>
                  <div className="flex gap-4 items-center">
                    <div className="w-10 md:w-12 h-10 md:h-12 bg-icterine-500 rounded-full"></div>
                    <div className="block">
                      <p className="text-sm font-mono">Mobile Apps</p>
                      <p className="text-sm font-mono text-night-400">Cross-platform Development</p>
                    </div>
                    <span className="text-night-400 font-mono text-sm">/2025</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-4 bg-white">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-mono text-sm">HALO PIXELS</span>
          <span className="font-mono text-sm text-black/60">
            © {new Date().getFullYear()} All rights reserved
          </span>
        </div>
      </footer>
    </div>
  )
}

export default Home 