import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const expenseSchema = z.object({
  amount: z.number().positive('Amount must be positive').optional(),
  category: z.string().min(1, 'Category is required').optional(),
  description: z.string().optional(),
  date: z.string().datetime().optional(),
})

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const validated = expenseSchema.parse(body)

    const data: any = {}
    if (validated.amount !== undefined) data.amount = validated.amount
    if (validated.category !== undefined) data.category = validated.category
    if (validated.description !== undefined) data.description = validated.description
    if (validated.date !== undefined) data.date = new Date(validated.date)

    const expense = await prisma.expense.update({
      where: { id },
      data,
    })

    return NextResponse.json(expense)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    console.error('Error updating expense:', error)
    return NextResponse.json({ error: 'Failed to update expense' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await prisma.expense.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting expense:', error)
    return NextResponse.json({ error: 'Failed to delete expense' }, { status: 500 })
  }
}