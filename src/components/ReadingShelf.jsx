import { lazy, Suspense, useState } from 'react'
import './ReadingShelf.css'

const Showcase = lazy(() => import('./BookShowcase').catch(() => ({
  default: () => <p role="status">3D unavailable. Switch back to reading notes.</p>,
})))

function Cover({ book }) {
  const [src, setSrc] = useState(book.coverURL)
  return (
    <span className="shelf-cover" aria-hidden="true" style={{ background: book.spineBg, color: book.spineInk }}>
      {src ? (
        <img src={src} alt="" loading="lazy" decoding="async"
          onError={() => setSrc(src === book.coverURL ? book.coverFallbackURL : null)} />
      ) : book.title}
    </span>
  )
}

export default function ReadingShelf({ books }) {
  const [interactive, setInteractive] = useState(false)
  const ordered = [
    ...books.filter(book => book.review),
    ...books.filter(book => !book.review && book.status === 'Reading'),
    ...books.filter(book => !book.review && book.status !== 'Reading'),
  ]
  return (
    <>
      <button type="button" className="shelf-mode" onClick={() => setInteractive(!interactive)}>
        {interactive ? 'Back to reading notes' : 'View in 3D'}
      </button>
      {interactive ? (
        <Suspense fallback={<p role="status" className="shelf-loading">Loading the 3D shelf…</p>}>
          <Showcase books={books} ariaLabel="Interactive 3D bookshelf" />
        </Suspense>
      ) : (
        <div className="shelf-notes">
          {ordered.map(book => (
            <article key={book.id} className={book.review ? 'shelf-entry shelf-review' : book.status === 'Reading' ? 'shelf-entry shelf-current' : 'shelf-entry'}>
              <Cover book={book} />
              <header>
                <span className="shelf-status">{book.status === 'Reading' ? 'Reading now' : book.status}{book.rating != null && ` · ${book.rating}/10`}</span>
                <h3><a href={book.trackUrl} target="_blank" rel="noreferrer">{book.title}</a></h3>
                <span>{book.author}</span>
              </header>
              <p>{book.review ?? book.desc}</p>
            </article>
          ))}
        </div>
      )}
    </>
  )
}
