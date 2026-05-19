import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { entities } from '../api/base44Client'
import { Plus, Building2, Globe, Pencil, Trash2, X } from 'lucide-react'

export const Route = createFileRoute('/businesses')({
  component: Businesses,
})

const INDUSTRIES = [
  'ecommerce', 'fashion', 'beauty', 'electronics', 'food',
  'health', 'home', 'sports', 'other',
]

const STATUS_OPTIONS = ['active', 'paused', 'setup']

const statusColor: Record<string, string> = {
  active: 'bg-emerald-500/20 text-emerald-400',
  paused: 'bg-yellow-500/20 text-yellow-400',
  setup: 'bg-blue-500/20 text-blue-400',
}

function BusinessForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: any
  onSave: (data: any) => void
  onCancel: () => void
}) {
  const [form, setForm] = useState(
    initial || { name: '', description: '', industry: 'ecommerce', status: 'setup', website: '' },
  )
  const set = (k: string, v: string) => setForm((f: any) => ({ ...f, [k]: v }))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-white text-lg">
            {initial ? 'Edit Business' : 'Add Business'}
          </h2>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Name *</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Description</label>
            <textarea
              rows={2}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 resize-none"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Industry</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                value={form.industry}
                onChange={(e) => set('industry', e.target.value)}
              >
                {INDUSTRIES.map((i) => (
                  <option key={i} value={i} className="capitalize">
                    {i}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Status</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                value={form.status}
                onChange={(e) => set('status', e.target.value)}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s} className="capitalize">
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Website</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              value={form.website}
              onChange={(e) => set('website', e.target.value)}
              placeholder="https://"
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
            disabled={!form.name}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-lg text-sm font-medium"
          >
            {initial ? 'Update' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Businesses() {
  const qc = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<any>(null)

  const { data: businesses = [], isLoading } = useQuery({
    queryKey: ['businesses'],
    queryFn: () => entities.Business.list(),
  })

  const createMutation = useMutation({
    mutationFn: (data: any) => entities.Business.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['businesses'] })
      setShowForm(false)
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: any) => entities.Business.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['businesses'] })
      setEditing(null)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => entities.Business.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['businesses'] }),
  })

  return (
    <div className="space-y-6">
      {(showForm || editing) && (
        <BusinessForm
          initial={editing}
          onSave={(data) => {
            if (editing) updateMutation.mutate({ id: editing.id, data })
            else createMutation.mutate(data)
          }}
          onCancel={() => {
            setShowForm(false)
            setEditing(null)
          }}
        />
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Businesses</h1>
          <p className="text-gray-400 text-sm mt-1">Manage your business profiles</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Business
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : businesses.length === 0 ? (
        <div className="text-center py-16 bg-gray-900 border border-gray-800 rounded-xl">
          <Building2 className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">No businesses yet</p>
          <p className="text-gray-600 text-sm mt-1">
            Create your first business to get started
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium"
          >
            Add Business
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {businesses.map((b: any) => (
            <div
              key={b.id}
              className="bg-gray-900 border border-gray-800 rounded-xl p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                  {b.logo_url ? (
                    <img src={b.logo_url} alt={b.name} className="w-8 h-8 rounded object-cover" />
                  ) : (
                    <Building2 className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => setEditing(b)}
                    className="p-1.5 text-gray-500 hover:text-white hover:bg-gray-800 rounded"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteMutation.mutate(b.id)}
                    className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-gray-800 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-white">{b.name}</h3>
              {b.description && (
                <p className="text-gray-400 text-sm mt-1 line-clamp-2">{b.description}</p>
              )}
              <div className="flex items-center gap-2 mt-3 flex-wrap">
                {b.industry && (
                  <span className="text-xs px-2 py-0.5 bg-gray-800 text-gray-400 rounded-full capitalize">
                    {b.industry}
                  </span>
                )}
                {b.status && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full capitalize ${statusColor[b.status] ?? 'bg-gray-700 text-gray-400'}`}
                  >
                    {b.status}
                  </span>
                )}
              </div>
              {b.website && (
                <a
                  href={b.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-blue-400 hover:underline mt-3"
                >
                  <Globe className="w-3 h-3" />
                  {b.website.replace(/^https?:\/\//, '')}
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
