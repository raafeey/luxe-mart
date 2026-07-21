import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search as SearchIcon, X, Clock, Flame } from 'lucide-react'
import { motion } from 'framer-motion'
import { getSearchKeywords, searchProducts } from '@/api/search'
import ProductGrid from '@/components/product/ProductGrid'
import EmptyState from '@/components/ui/EmptyState'

const HISTORY_KEY = 'luxe-search-history'

function readHistory() {
  try {
    const v = localStorage.getItem(HISTORY_KEY)
    return v ? JSON.parse(v) : []
  } catch {
    return []
  }
}
function writeHistory(arr) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(arr.slice(0, 10)))
}

export default function Search() {
  const navigate = useNavigate()
  const [value, setValue] = useState('')
  const [hot, setHot] = useState([])
  const [history, setHistory] = useState(readHistory())
  const [results, setResults] = useState(null)
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    getSearchKeywords()
      .then((res) => setHot(res?.data ?? []))
      .catch(() => {})
  }, [])

  const runSearch = async (kw) => {
    const term = (kw ?? value).trim()
    if (!term) return
    setValue(term)
    setSearching(true)
    try {
      const res = await searchProducts({ keyword: term, limit: 24 })
      const content = res?.data?.content ?? res?.data ?? []
      setResults(content)
      const next = [term, ...history.filter((h) => h !== term)].slice(0, 10)
      setHistory(next)
      writeHistory(next)
    } catch {
      setResults([])
    } finally {
      setSearching(false)
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    runSearch()
  }

  const clearHistory = () => {
    setHistory([])
    writeHistory([])
  }

  return (
    <div className="container-wide py-8 lg:py-10">
      {/* Hero search */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto text-center mb-10"
      >
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-brand-600 mb-2">
          Search
        </p>
        <h1 className="text-4xl lg:text-5xl font-extrabold text-ink-900">
          What are you looking for?
        </h1>
        <p className="mt-3 text-sm lg:text-base text-ink-500">
          Search across thousands of curated premium products.
        </p>

        <form onSubmit={onSubmit} className="mt-6 relative max-w-2xl mx-auto">
          <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-400" />
          <input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Try headphones, jewelry, coffee…"
            className="w-full h-14 lg:h-16 pl-14 pr-40 rounded-full bg-white border border-ink-200 text-base lg:text-lg focus:border-brand-400 focus:ring-4 focus:ring-brand-100 outline-none shadow-soft transition"
          />
          {value && (
            <button
              type="button"
              onClick={() => {
                setValue('')
                setResults(null)
              }}
              className="absolute right-32 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-ink-200 text-white flex items-center justify-center"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="submit"
            className="absolute right-1.5 top-1.5 bottom-1.5 px-6 rounded-full bg-brand-gradient text-white text-sm font-semibold shadow-luxe hover:shadow-glow transition"
          >
            Search
          </button>
        </form>
      </motion.div>

      {results === null ? (
        <div className="max-w-3xl mx-auto space-y-8">
          {history.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-ink-900 inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-ink-500" /> Recent searches
                </h3>
                <button
                  onClick={clearHistory}
                  className="text-xs text-ink-500 hover:text-ink-900"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {history.map((h) => (
                  <button
                    key={h}
                    onClick={() => runSearch(h)}
                    className="px-4 py-2 rounded-full bg-white border border-ink-200 text-sm text-ink-700 hover:bg-brand-50 hover:border-brand-300 transition"
                  >
                    {h}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {hot.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
            >
              <h3 className="text-sm font-bold text-ink-900 mb-3 inline-flex items-center gap-2">
                <Flame className="h-4 w-4 text-accent-500" /> Trending searches
              </h3>
              <div className="flex flex-wrap gap-2">
                {hot.map((h, i) => (
                  <button
                    key={h + i}
                    onClick={() => runSearch(h)}
                    className="px-4 py-2 rounded-full bg-brand-gradient-soft border border-brand-100 text-sm text-brand-700 hover:bg-brand-100 transition"
                  >
                    {h}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {!history.length && !hot.length && (
            <EmptyState
              title="Start typing"
              description="Search for products, brands or categories."
            />
          )}
        </div>
      ) : (
        <div>
          <h2 className="text-xl font-bold text-ink-900 mb-6">
            {searching
              ? 'Searching…'
              : `${results.length} results for "${value}"`}
          </h2>
          {searching ? (
            <ProductGrid loading cols={4} skeletonCount={8} />
          ) : results.length === 0 ? (
            <EmptyState
              title="No matches"
              description={`Nothing found for "${value}". Try a different keyword.`}
            />
          ) : (
            <ProductGrid products={results} cols={4} />
          )}
        </div>
      )}
    </div>
  )
}
