import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { entities } from '../api/base44Client'
import {
  Plus,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  X,
  CreditCard,
  Landmark,
} from 'lucide-react'

export const Route = createFileRoute('/wallet')({
  component: WalletPage,
})

const TX_TYPES = ['deposit', 'withdrawal', 'pending', 'fee']
const TX_STATUSES = ['completed', 'pending', 'failed', 'processing']

const statusColor: Record<string, string> = {
  completed: 'bg-emerald-500/20 text-emerald-400',
  pending: 'bg-yellow-500/20 text-yellow-400',
  failed: 'bg-red-500/20 text-red-400',
  processing: 'bg-blue-500/20 text-blue-400',
}

function txIcon(type: string) {
  if (type === 'deposit') return <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
  if (type === 'withdrawal') return <ArrowUpRight className="w-4 h-4 text-red-400" />
  if (type === 'fee') return <ArrowUpRight className="w-4 h-4 text-yellow-400" />
  return <Clock className="w-4 h-4 text-gray-400" />
}

function TransactionForm({
  businesses,
  onSave,
  onCancel,
}: {
  businesses: any[]
  onSave: (data: any) => void
  onCancel: () => void
}) {
  const [form, setForm] = useState({
    business_id: businesses[0]?.id || '',
    type: 'deposit',
    amount: '',
    status: 'completed',
    description: '',
    destination: '',
  })
  const set = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-white text-lg">Add Transaction</h2>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Business *</label>
            <select
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              value={form.business_id}
              onChange={(e) => set('business_id', e.target.value)}
            >
              {businesses.map((b: any) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Type *</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                value={form.type}
                onChange={(e) => set('type', e.target.value)}
              >
                {TX_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Amount ($) *</label>
              <input
                type="number"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                value={form.amount}
                onChange={(e) => set('amount', parseFloat(e.target.value) || '')}
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">Status</label>
            <select
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              value={form.status}
              onChange={(e) => set('status', e.target.value)}
            >
              {TX_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">Description</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">Destination</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              value={form.destination}
              onChange={(e) => set('destination', e.target.value)}
              placeholder="Bank or PayPal label"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg text-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(form)}
            disabled={!form.business_id || !form.amount}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-lg text-sm font-medium"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  )
}

function WalletPage() {
  const qc = useQueryClient()
  const [showForm, setShowForm] = useState(false)

  const { data: transactions = [], isLoading } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => entities.WalletTransaction.list('-created_date'),
  })
  const { data: businesses = [] } = useQuery({
    queryKey: ['businesses'],
    queryFn: () => entities.Business.list(),
  })
  const { data: payoutMethods = [] } = useQuery({
    queryKey: ['payoutMethods'],
    queryFn: () => entities.PayoutMethod.list(),
  })

  const createMutation = useMutation({
    mutationFn: (data: any) => entities.WalletTransaction.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['transactions'] })
      setShowForm(false)
    },
  })

  const completedTxs = (transactions as any[]).filter((t) => t.status === 'completed')
  const balance = completedTxs.reduce((s, t) => {
    return t.type === 'deposit' ? s + t.amount : s - t.amount
  }, 0)
  const totalDeposits = completedTxs
    .filter((t) => t.type === 'deposit')
    .reduce((s, t) => s + t.amount, 0)
  const totalWithdrawals = completedTxs
    .filter((t) => t.type === 'withdrawal' || t.type === 'fee')
    .reduce((s, t) => s + t.amount, 0)

  return (
    <div className="space-y-6">
      {showForm && businesses.length > 0 && (
        <TransactionForm
          businesses={businesses}
          onSave={(data) => createMutation.mutate(data)}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Wallet</h1>
          <p className="text-gray-400 text-sm mt-1">Earnings and payouts</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          disabled={businesses.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-lg text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Transaction
        </button>
      </div>

      {/* Balance overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-1 bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl p-5">
          <p className="text-blue-200 text-sm">Available Balance</p>
          <p className="text-3xl font-bold text-white mt-1">
            ${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </p>
          <div className="flex items-center gap-2 mt-3">
            <Wallet className="w-4 h-4 text-blue-300" />
            <span className="text-blue-200 text-xs">
              {(payoutMethods as any[]).find((m) => m.is_default)?.label ?? 'No payout method'}
            </span>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center gap-2 text-emerald-400 mb-2">
            <ArrowDownLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Total Deposits</span>
          </div>
          <p className="text-2xl font-bold text-white">
            ${totalDeposits.toLocaleString()}
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center gap-2 text-red-400 mb-2">
            <ArrowUpRight className="w-4 h-4" />
            <span className="text-sm font-medium">Total Withdrawn</span>
          </div>
          <p className="text-2xl font-bold text-white">
            ${totalWithdrawals.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Payout Methods */}
      {(payoutMethods as any[]).length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3">
            Payout Methods
          </h2>
          <div className="flex flex-wrap gap-3">
            {(payoutMethods as any[]).map((m) => (
              <div
                key={m.id}
                className="flex items-center gap-3 bg-gray-900 border border-gray-800 rounded-lg px-4 py-3"
              >
                {m.type === 'bank' ? (
                  <Landmark className="w-5 h-5 text-gray-400" />
                ) : (
                  <CreditCard className="w-5 h-5 text-gray-400" />
                )}
                <div>
                  <p className="text-sm text-white">{m.label}</p>
                  {m.is_default && (
                    <p className="text-xs text-blue-400">Default</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Transactions */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl">
        <div className="px-5 py-4 border-b border-gray-800">
          <h2 className="font-semibold text-white">Transaction History</h2>
        </div>

        {isLoading ? (
          <div className="text-center py-10 text-gray-500">Loading...</div>
        ) : (transactions as any[]).length === 0 ? (
          <div className="text-center py-14">
            <Wallet className="w-10 h-10 text-gray-700 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No transactions yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-800">
            {(transactions as any[]).map((t) => (
              <div key={t.id} className="flex items-center gap-4 px-5 py-3.5">
                <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center shrink-0">
                  {txIcon(t.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">
                    {t.description || t.source_campaign || t.type}
                  </p>
                  {t.destination && (
                    <p className="text-xs text-gray-500">{t.destination}</p>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <p
                    className={`text-sm font-semibold ${
                      t.type === 'deposit'
                        ? 'text-emerald-400'
                        : 'text-red-400'
                    }`}
                  >
                    {t.type === 'deposit' ? '+' : '-'}$
                    {(t.amount || 0).toLocaleString()}
                  </p>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full capitalize ${statusColor[t.status] ?? 'bg-gray-700 text-gray-400'}`}
                  >
                    {t.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
