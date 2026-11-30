import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import About from './pages/About'
import BlueFuture from './pages/BlueFuture'
import Book from './pages/Book'
import Contact from './pages/Contact'
import DhottieGlobal from './pages/DhottieGlobal'
import Gallery from './pages/Gallery'
import Home from './pages/Home'
import Leadership from './pages/Leadership'
import NotFound from './pages/NotFound'

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="leadership" element={<Leadership />} />
        <Route path="blue-future" element={<BlueFuture />} />
        <Route path="dhottie-global" element={<DhottieGlobal />} />
        <Route path="the-book" element={<Book />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
