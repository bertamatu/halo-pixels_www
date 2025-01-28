import { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'

const About: NextPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-anti-flash-500">
      <Head>
        <title>About Berta Matuliauskiene | Halo Pixels</title>
        <meta name="description" content="Meet Berta Matuliauskiene, the independent developer behind Halo Pixels. Specializing in crafting tailored digital solutions with a personal touch." />
        <meta name="keywords" content="Berta Matuliauskiene, independent developer, web developer, digital solutions, personal brand developer" />

        {/* Open Graph / Social Media */}
        <meta property="og:title" content="About Berta Matuliauskiene | Halo Pixels" />
        <meta property="og:description" content="Meet Berta Matuliauskiene, the independent developer behind Halo Pixels" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://halopixels.com/about" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Berta Matuliauskiene | Halo Pixels" />
        <meta name="twitter:description" content="Meet Berta Matuliauskiene, the independent developer behind Halo Pixels" />

        {/* Other Important Meta Tags */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="author" content="Berta Matuliauskiene" />

        <link rel="canonical" href="https://halopixels.com/about" />
      </Head>

      {/* Header */}
      <header className="fixed w-full bg-white/80 backdrop-blur-md z-50">
        <nav className="container mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl md:text-2xl font-bold font-mono text-night-500">
              HALO PIXELS
            </Link>
            <div className="flex items-center gap-8">
              <div className="w-6 h-6 bg-turquoise-500 rounded-full"></div>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center py-24 px-4 md:px-8">
        <div className="w-full max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold font-mono text-night-500 mb-12">
            ABOUT HALO PIXELS
          </h1>

          <div className="space-y-12">
            {/* Introduction */}
            <div className="space-y-8">
              <p className="text-lg text-night-600 leading-relaxed">
                Hi, I'm Berta Matuliauskiene, the developer behind Halo Pixels. As an independent creator, I bring a personal touch to every project I take on. From web development to mobile applications and personal brand building, I thrive on creating projects that inspire and add value.
              </p>

              <hr className="border-night-200" />

              <p className="text-lg text-night-600 leading-relaxed">
                At Halo Pixels, every project is approached with care, creativity, and a focus on meaningful results. Through direct communication and a personalized approach, I ensure every detail gets the attention it deserves. Whether it's a product for my portfolio or a tailored solution for your vision, I'm driven to deliver work that makes an impact.
              </p>
            </div>

            {/* Cards Section */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl">
                <h2 className="text-xl font-bold font-mono text-night-500 mb-4">My Approach</h2>
                <p className="text-night-600 leading-relaxed">
                  Whether I'm working on my own projects or collaborating with clients, my goal is to craft solutions that truly make an impact. Building directly from a vision—be it mine or yours—allows me to understand the core purpose and create something meaningful.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl">
                <h2 className="text-xl font-bold font-mono text-night-500 mb-4">My Values</h2>
                <p className="text-night-600 leading-relaxed">
                  Transparency, quality, and personal commitment drive every project. As your dedicated tech partner, I believe in building lasting relationships through clear communication and exceptional results.
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-col space-y-6 mb-12">
              <h2 className="text-xl font-bold font-mono text-night-500">Let's Connect</h2>
              <div className="flex gap-6">
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/berta.codes/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-night-500 hover:text-turquoise-500 transition-colors"
                  aria-label="Follow me on Instagram @berta.codes"
                >
                  <span className="sr-only">Instagram Profile</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-night-500 hover:text-turquoise-500 transition-colors"
                  aria-label="Connect with me on LinkedIn"
                >
                  <span className="sr-only">LinkedIn Profile</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>

                {/* Personal Website */}
                <a
                  href="https://www.bertacodes.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-night-500 hover:text-turquoise-500 transition-colors"
                  aria-label="Visit my personal website bertacodes.com"
                >
                  <span className="sr-only">Personal Website</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm1 16.057v-3.057h2.994c-.059 1.143-.212 2.24-.456 3.279-.823-.12-1.674-.188-2.538-.222zm1.957 2.162c-.499 1.33-1.159 2.497-1.957 3.456v-3.62c.666.028 1.319.081 1.957.164zm-1.957-7.219v-3.015c.868-.034 1.721-.103 2.548-.224.238 1.027.389 2.111.446 3.239h-2.994zm0-5.014v-3.661c.806.969 1.471 2.15 1.971 3.496-.642.084-1.3.137-1.971.165zm2.703-3.267c1.237.496 2.354 1.228 3.29 2.146-.642.234-1.311.442-2.019.607-.344-.992-.775-1.91-1.271-2.753zm-7.241 13.56c-.244-1.039-.398-2.136-.456-3.279h2.994v3.057c-.865.034-1.714.102-2.538.222zm2.538 1.776v3.62c-.798-.959-1.458-2.126-1.957-3.456.638-.083 1.291-.136 1.957-.164zm-2.994-7.055c.057-1.128.207-2.212.446-3.239.827.121 1.68.19 2.548.224v3.015h-2.994zm1.024-5.179c.5-1.346 1.165-2.527 1.97-3.496v3.661c-.671-.028-1.329-.081-1.97-.165zm-2.005-.35c-.708-.165-1.377-.373-2.018-.607.937-.918 2.053-1.65 3.29-2.146-.496.844-.927 1.762-1.272 2.753zm-.549 1.918c-.264 1.151-.434 2.36-.492 3.611h-3.933c.165-1.658.739-3.197 1.617-4.518.88.361 1.816.67 2.808.907zm.009 9.262c-.988.236-1.92.542-2.797.9-.89-1.328-1.471-2.879-1.637-4.551h3.934c.058 1.265.231 2.488.5 3.651zm.553 1.917c.342.976.768 1.881 1.257 2.712-1.223-.49-2.326-1.211-3.256-2.115.636-.229 1.299-.435 1.999-.597zm9.924 0c.7.163 1.362.367 1.999.597-.931.903-2.034 1.625-3.257 2.116.489-.832.915-1.737 1.258-2.713zm.553-1.917c.27-1.163.442-2.386.501-3.651h3.934c-.167 1.672-.748 3.223-1.638 4.551-.877-.358-1.81-.664-2.797-.9zm.501-5.651c-.058-1.251-.229-2.46-.492-3.611.992-.237 1.929-.546 2.809-.907.877 1.321 1.451 2.86 1.616 4.518h-3.933z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Back to Home button */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-night-500 font-mono hover:text-night-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>BACK TO HOME</span>
            </Link>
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

export default About 