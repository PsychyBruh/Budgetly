# Budgetly - Personal Expense Tracker

A modern, full-stack personal expense tracker built with Next.js 14 (App Router), Prisma 5, SQLite, and Chart.js.

## Features

- 📊 **Dashboard** - Monthly spending summary with category breakdown
- 📈 **Visual Charts** - Interactive doughnut chart showing expenses by category
- 📝 **Expense Management** - Add, edit, and delete expenses
- 🔍 **Search & Filter** - Search by description/category, filter by category and date range
- 📱 **Responsive Design** - Works on desktop and mobile
- 🌙 **Dark Mode** - Automatic dark mode support
- ⚡ **Fast** - Built with Next.js 14 App Router and Server Components

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: SQLite with Prisma 5 ORM
- **Charts**: Chart.js + react-chartjs-2
- **Validation**: Zod
- **Styling**: CSS Variables (no external CSS framework)
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/PsychyBruh/Budgetly.git
cd Budgetly
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
# Copy the example environment file
cp .env.example .env

# Generate Prisma client and push schema to database
npm run db:generate
npm run db:push
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema changes to database |
| `npm run db:migrate` | Run migrations |
| `npm run db:studio` | Open Prisma Studio |

## Project Structure

```
budgetly/
├── app/
│   ├── api/
│   │   └── expenses/
│   │       ├── route.ts          # GET (list) & POST (create)
│   │       └── [id]/route.ts     # PUT (update) & DELETE
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Dashboard page
├── components/
│   ├── Chart.tsx                 # Doughnut chart component
│   ├── ExpenseForm.tsx           # Add/Edit expense modal
│   ├── ExpenseTable.tsx          # Expense list table
│   ├── FilterBar.tsx             # Search & filter controls
│   ├── SummaryCards.tsx          # Summary statistic cards
│   └── Toast.tsx                 # Notification toast
├── lib/
│   └── prisma.ts                 # Prisma client singleton
├── prisma/
│   └── schema.prisma             # Database schema
├── .env.example                  # Environment variables template
├── .gitignore
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```

## API Endpoints

### GET `/api/expenses`
List expenses with pagination, search, and filters.

**Query Parameters:**
- `page` (default: 1)
- `limit` (default: 10)
- `search` - Search in description and category
- `category` - Filter by category
- `startDate` - Filter by date (ISO string)
- `endDate` - Filter by date (ISO string)

### POST `/api/expenses`
Create a new expense.

**Body:**
```json
{
  "amount": 25.50,
  "category": "Food",
  "description": "Lunch",
  "date": "2024-01-15T12:00:00.000Z"
}
```

### PUT `/api/expenses/[id]`
Update an expense.

### DELETE `/api/expenses/[id]`
Delete an expense.

## Categories

- Food 🍔
- Transport 🚌
- Entertainment 🎮
- Shopping 🛍️
- Health 🏥
- Other 📦

## License

MIT