'use client'

import { useState, useEffect, useCallback } from 'react'
import { Chart } from '@/components/Chart'
import { ExpenseForm } from '@/components/ExpenseForm'
import { ExpenseTable } from '@/components/ExpenseTable'
import { FilterBar } from '@/components/FilterBar'
import { SummaryCards } from '@/components/SummaryCards'
import { Toast } from '@/components/Toast'

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Health', 'Other']

export default function Dashboard() {
  const [expenses, setExpenses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [totalPages, setTotalPages] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingExpense, setEditingExpense] = useState<any>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const fetchExpenses = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
      })
      if (search) params.set('search', search)
      if (categoryFilter) params.set('category', categoryFilter)
      if (startDate) params.set('startDate', startDate)
      if (endDate) params.set('endDate', endDate)

      const res = await fetch(`/api/expenses?${params}`)
      if (!res.ok) throw new Error('Failed to fetch')
      const data = await res.json()
      setExpenses(data.expenses)
      setTotalPages(data.pagination.totalPages)
    } catch (error) {
      showToast('Failed to load expenses', 'error')
    } finally {
      setLoading(false)
    }
  }, [currentPage, search, categoryFilter, startDate, endDate])

  useEffect(() => {
    fetchExpenses()
  }, [fetchExpenses])

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleCreate = async (data: any) => {
    try {
      const res = await fetch('/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed to create')
      showToast('Expense added successfully', 'success')
      setIsModalOpen(false)
      fetchExpenses()
    } catch {
      showToast('Failed to add expense', 'error')
    }
  }

  const handleUpdate = async (data: any) => {
    if (!editingExpense) return
    try {
      const res = await fetch(`/api/expenses/${editingExpense.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed to update')
      showToast('Expense updated successfully', 'success')
      setIsModalOpen(false)
      setEditingExpense(null)
      fetchExpenses()
    } catch {
      showToast('Failed to update expense', 'error')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this expense?')) return
    try {
      const res = await fetch(`/api/expenses/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
      showToast('Expense deleted successfully', 'success')
      fetchExpenses()
    } catch {
      showToast('Failed to delete expense', 'error')
    }
  }

  const handleEdit = (expense: any) => {
    setEditingExpense(expense)
    setIsModalOpen(true)
  }

  const openCreateModal = () => {
    setEditingExpense(null)
    setIsModalOpen(true)
  }

  const monthlyTotal = expenses
    .filter((e) => {
      const expenseDate = new Date(e.date)
      const now = new Date()
      return expenseDate.getMonth() === now.getMonth() && expenseDate.getFullYear() === now.getFullYear()
    })
    .reduce((sum, e) => sum + e.amount, 0)

  const categoryData = CATEGORIES.map((cat) => ({
    category: cat,
    total: expenses.filter((e) => e.category === cat).reduce((sum, e) => sum + e.amount, 0),
  })).filter((c) => c.total > 0)

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Budgetly</h1>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Expense
        </button>
      </header>

      <SummaryCards monthlyTotal={monthlyTotal} categoryData={categoryData} />

      <section className="card mt-6">
        <h2 className="text-xl font-semibold mb-4">Expenses by Category</h2>
        <Chart data={categoryData} />
      </section>

      <section className="card mt-6">
        <FilterBar
          search={search}
          setSearch={setSearch}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
        />

        <ExpenseTable
          expenses={expenses}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-4">
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span className="text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </section>

      {isModalOpen && (
        <ExpenseForm
          expense={editingExpense}
          onSubmit={editingExpense ? handleUpdate : handleCreate}
          onClose={() => {
            setIsModalOpen(false)
            setEditingExpense(null)
          }}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  )
}