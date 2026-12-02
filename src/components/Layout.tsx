import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { getMeta } from '../content/seo'
import { site } from '../content/site'
import { Footer } from './Footer'
import { Header } from './Header'
import { ScrollProgress } from './Motion'

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

/** Keeps <head> in sync on client-side navigation and restores scroll position. */
function useRouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const meta = getMeta(pathname)
    document.title = meta.title
    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
    if (site.siteUrl) {
      const url = `${site.siteUrl}${pathname === '/' ? '/' : pathname}`
      setMeta('link[rel="canonical"]', 'href', url)
      setMeta('meta[property="og:url"]', 'content', url)
    }
  }, [pathname])

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [pathname, hash])
}

export function Layout() {
  useRouteEffects()
  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
