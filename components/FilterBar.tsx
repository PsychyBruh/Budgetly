'use client'

interface FilterBarProps {
  search: string
  setSearch: (value: string) => void
  categoryFilter: string
  setCategoryFilter: (value: string) => void
  startDate: string
  setStartDate: (value: string) => void
  endDate: string
  setEndDate: (value: string) => void
}

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Health', 'Other']

export function FilterBar({
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
}: FilterBarProps) {
  const hasFilters = search || categoryFilter || startDate || endDate

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6 flex-wrap">
      <div className="flex-1 min-w-[200px]">
        <label htmlFor="search" className="sr-only">Search expenses</label>
        <input
          type="text"
          id="search"
          className="input"
          placeholder="Search by description or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex-1 min-w-[150px]">
        <label htmlFor="category" className="sr-only">Filter by category</label>
        <select
          id="category"
          className="input"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="flex-1 min-w-[150px]">
        <label htmlFor="startDate" className="sr-only">Start date</label>
        <input
          type="date"
          id="startDate"
          className="input"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </div>

      <div className="flex-1 min-w-[150px]">
        <label htmlFor="endDate" className="sr-only">End date</label>
        <input
          type="date"
          id="endDate"
          className="input"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      {hasFilters && (
        <button
          className="btn btn-secondary"
          onClick={() => {
            setSearch('')
            setCategoryFilter('')
            setStartDate('')
            setEndDate('')
          }}
        >
          Clear Filters
        </button>
      )}
    </div>
  )
}