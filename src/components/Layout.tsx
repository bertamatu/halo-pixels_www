import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'

interface LayoutProps {
  children: React.ReactNode
  title?: string
}

const Layout = ({ children, title = 'Halo Pixels' }: LayoutProps) => {
  const router = useRouter()
  const isActive = (path: string) => router.pathname === path

  return (
    <>
      <Head>
        <title>{`${title} | Creative Digital Solutions`}</title>
        <meta name="description" content="Halo Pixels - Transforming ideas into digital excellence" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors">
        <header className="fixed w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-md z-50 shadow-lg">
          <nav className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
                Halo Pixels
              </Link>

              <div className="flex items-center space-x-8">
                {[
                  { path: '/', label: 'Home' },
                  { path: '/about', label: 'About' },
                  { path: '/services', label: 'Services' },
                  { path: '/contact', label: 'Contact' }
                ].map(({ path, label }) => (
                  <Link
                    key={path}
                    href={path}
                    className={`${isActive(path)
                      ? 'text-blue-600 dark:text-blue-400 font-semibold'
                      : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                      } transition-colors text-lg`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </header>

        <main className="flex-grow pt-16">
          {children}
        </main>

        <footer className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Halo Pixels</h3>
                <p className="text-blue-100">Creating digital excellence through innovative solutions</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Contact</h3>
                <p className="text-blue-100">hello@halopixels.com</p>
                <p className="text-blue-100">+1 (555) 123-4567</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  <a href="#" className="text-blue-100 hover:text-white">Twitter</a>
                  <a href="#" className="text-blue-100 hover:text-white">LinkedIn</a>
                  <a href="#" className="text-blue-100 hover:text-white">Instagram</a>
                </div>
              </div>
            </div>
            <div className="border-t border-blue-400 mt-8 pt-8 text-center text-blue-100">
              <p>© {new Date().getFullYear()} Halo Pixels. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default Layout 