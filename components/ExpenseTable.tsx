'use client'

import { format } from 'date-fns'

interface ExpenseTableProps {
  expenses: any[]
  loading: boolean
  onEdit: (expense: any) => void
  onDelete: (id: string) => void
}

const CATEGORY_BADGES: Record<string, string> = {
  Food: 'badge-food',
  Transport: 'badge-transport',
  Entertainment: 'badge-entertainment',
  Shopping: 'badge-shopping',
  Health: 'badge-health',
  Other: 'badge-other',
}

export function ExpenseTable({ expenses, loading, onEdit, onDelete }: ExpenseTableProps) {
  if (loading) {
    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, i) => (
              <tr key={i}>
                <td><div className="h-4 bg-muted rounded w-24 animate-pulse"></div></td>
                <td><div className="h-4 bg-muted rounded w-20 animate-pulse"></div></td>
                <td><div className="h-4 bg-muted rounded w-32 animate-pulse"></div></td>
                <td><div className="h-4 bg-muted rounded w-20 animate-pulse"></div></td>
                <td><div className="h-4 bg-muted rounded w-16 animate-pulse"></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (expenses.length === 0) {
    return (
      <div className="text-center py-8 text-muted">
        No expenses found. Add your first expense!
      </div>
    )
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Description</th>
            <th className="text-right">Amount</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td className="text-sm">{format(new Date(expense.date), 'MMM d, yyyy')}</td>
              <td>
                <span className={`badge ${CATEGORY_BADGES[expense.category] || 'badge-other'}`}>
                  {expense.category}
                </span>
              </td>
              <td className="text-sm">{expense.description || '-'}</td>
              <td className="text-right font-medium amount-negative">
                -${expense.amount.toFixed(2)}
              </td>
              <td>
                <div className="flex items-center gap-1">
                  <button
                    className="btn btn-secondary btn-sm text-primary hover:text-primary-hover"
                    onClick={() => onEdit(expense)}
                    aria-label="Edit expense"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <button
                    className="btn btn-secondary btn-sm text-danger hover:text-danger"
                    onClick={() => onDelete(expense.id)}
                    aria-label="Delete expense"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}