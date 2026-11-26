import { ButtonLink } from '../components/Button'

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ivory pb-24 pt-36">
      <div className="container-x">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-6 max-w-3xl">
          This page has <span className="accent">moved on.</span>
        </h1>
        <p className="lede mt-8 max-w-lg">The page you were looking for doesn’t exist or may have been moved.</p>
        <div className="mt-11 flex flex-col gap-4 sm:flex-row">
          <ButtonLink to="/">Return Home</ButtonLink>
          <ButtonLink to="/contact" variant="outline">
            Contact
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
