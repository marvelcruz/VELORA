import { lazy, Suspense } from 'react'
import { subsectionConfig, type ProductKind } from './catalog'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { useSiteData } from './content'
import { Book } from './pages/Book'
import { Home } from './pages/Home'
import { About, HowItWorks, NotFound, Samples, Weddings } from './pages/Info'
import { Products } from './pages/Products'
import { navigate, usePath } from './router'

const Admin = lazy(() => import('./admin/Admin'))

export default function App() {
  const path = usePath()
  const { catalog, content, refresh } = useSiteData()

  if (path === '/admin') {
    return <Suspense fallback={null}><Admin onExit={() => { void refresh(); navigate('/') }} /></Suspense>
  }

  const [, first, second, ...rest] = path.split('/')
  const page = () => {
    if (first in subsectionConfig && !rest.length) {
      const section = first as ProductKind
      if (!second || subsectionConfig[section].some((item) => item.id === second)) {
        return <Products section={section} sub={second} catalog={catalog} content={content} />
      }
    }
    switch (path) {
      case '/': return <Home content={content} catalog={catalog} />
      case '/weddings': return <Weddings content={content} catalog={catalog} />
      case '/how-it-works': return <HowItWorks content={content} />
      case '/samples': return <Samples />
      case '/about': return <About content={content} />
      case '/book': return <Book business={content.business} />
      default: return <NotFound />
    }
  }

  return (
    <div className="text-[#171719]">
      <Header path={path} />
      <main>{page()}</main>
      <Footer business={content.business} />
    </div>
  )
}
