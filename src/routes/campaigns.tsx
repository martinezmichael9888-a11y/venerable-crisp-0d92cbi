import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { entities } from '../api/base44Client'
import { Plus, Megaphone, Pencil, Trash2, X, TrendingUp } from 'lucide-react'

export const Route = createFileRoute('/campaigns')({
  component: Campaigns,
})

const PLATFORMS = [
  'tiktok', 'facebook', 'instagram', 'google_ads', 'youtube', 'pinterest', 'twitter',
]
const TYPES = [
  'product_ad', 'brand_awareness', 'retargeting', 'flash_sale', 'seasonal', 'influencer',
]
const STATUSES = ['draft', 'active', 'paused', 'completed']

const statusColor: Record<string, string> = {
  active: 'bg-emerald-500/20 text-emerald-400',
  draft: 'bg-gray-500/20 text-gray-400',
  paused: 'bg-yellow-500/20 text-yellow-400',
  completed: 'bg-blue-500/20 text-blue-400',
}

const platformColor: Record<string, string> = {
  tiktok: 'bg-pink-500/20 text-pink-400',
  facebook: 'bg-blue-600/20 text-blue-400',
  instagram: 'bg-purple-500/20 text-purple-400',
  google_ads: 'bg-red-500/20 text-red-400',
  youtube: 'bg-red-600/20 text-red-400',
  pinterest: 'bg-red-400/20 text-red-300',
  twitter: 'bg-sky-500/20 text-sky-400',
}

function CampaignForm({
  initial,
  businesses,
  onSave,
  onCancel,
}: {
  initial?: any
  businesses: any[]
  onSave: (data: any) => void
  onCancel: () => void
}) {
  const [form, setForm] = useState(
    initial || {
      name: '',
      business_id: businesses[0]?.id || '',
      platform: 'facebook',
      type: 'product_ad',
      status: 'draft',
      target_audience: '',
      budget_daily: '',
    },
  )
  const set = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-white text-lg">
            {initial ? 'Edit Campaign' : 'New Campaign'}
          </h2>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Campaign Name *</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
            />
          </div>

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
              <label className="text-xs text-gray-400 mb-1 block">Platform *</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                value={form.platform}
                onChange={(e) => set('platform', e.target.value)}
              >
                {PLATFORMS.map((p) => (
                  <option key={p} value={p}>{p.replace('_', ' ')}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Type</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                value={form.type}
                onChange={(e) => set('type', e.target.value)}
              >
                {TYPES.map((t) => (
                  <option key={t} value={t}>{t.replace('_', ' ')}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Status</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                value={form.status}
                onChange={(e) => set('status', e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Daily Budget ($)</label>
              <input
                type="number"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                value={form.budget_daily}
                onChange={(e) => set('budget_daily', parseFloat(e.target.value) || '')}
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">Target Audience</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              value={form.target_audience}
              onChange={(e) => set('target_audience', e.target.value)}
              placeholder="e.g. Women 25-45 interested in fashion"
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
            disabled={!form.name || !form.business_id}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-lg text-sm font-medium"
          >
            {initial ? 'Update' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Campaigns() {
  const qc = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<any>(null)

  const { data: campaigns = [], isLoading } = useQuery({
    queryKey: ['campaigns'],
    queryFn: () => entities.Campaign.list(),
  })
  const { data: businesses = [] } = useQuery({
    queryKey: ['businesses'],
    queryFn: () => entities.Business.list(),
  })

  const businessMap = Object.fromEntries(businesses.map((b: any) => [b.id, b.name]))

  const createMutation = useMutation({
    mutationFn: (data: any) => entities.Campaign.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['campaigns'] })
      setShowForm(false)
    },
  })
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: any) => entities.Campaign.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['campaigns'] })
      setEditing(null)
    },
  })
  const deleteMutation = useMutation({
    mutationFn: (id: string) => entities.Campaign.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['campaigns'] }),
  })

  return (
    <div className="space-y-6">
      {(showForm || editing) && businesses.length > 0 && (
        <CampaignForm
          initial={editing}
          businesses={businesses}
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
          <h1 className="text-2xl font-bold text-white">Campaigns</h1>
          <p className="text-gray-400 text-sm mt-1">Track and manage ad campaigns</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          disabled={businesses.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-lg text-sm font-medium"
          title={businesses.length === 0 ? 'Add a business first' : ''}
        >
          <Plus className="w-4 h-4" />
          New Campaign
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : campaigns.length === 0 ? (
        <div className="text-center py-16 bg-gray-900 border border-gray-800 rounded-xl">
          <Megaphone className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">No campaigns yet</p>
          <p className="text-gray-600 text-sm mt-1">
            {businesses.length === 0
              ? 'Add a business first, then create campaigns'
              : 'Create your first campaign to start advertising'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {campaigns.map((c: any) => {
            const roas =
              c.spend > 0
                ? ((c.revenue_generated || 0) / c.spend).toFixed(2)
                : null
            return (
              <div
                key={c.id}
                className="bg-gray-900 border border-gray-800 rounded-xl p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-white">{c.name}</h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full capitalize ${statusColor[c.status] ?? 'bg-gray-700 text-gray-400'}`}
                      >
                        {c.status}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full capitalize ${platformColor[c.platform] ?? 'bg-gray-700 text-gray-400'}`}
                      >
                        {c.platform?.replace('_', ' ')}
                      </span>
                    </div>
                    {businessMap[c.business_id] && (
                      <p className="text-gray-500 text-xs mt-1">
                        {businessMap[c.business_id]}
                      </p>
                    )}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
                      {[
                        { label: 'Impressions', value: (c.impressions || 0).toLocaleString() },
                        { label: 'Clicks', value: (c.clicks || 0).toLocaleString() },
                        { label: 'Conversions', value: (c.conversions || 0).toLocaleString() },
                        {
                          label: 'Revenue',
                          value: `$${(c.revenue_generated || 0).toLocaleString()}`,
                        },
                      ].map(({ label, value }) => (
                        <div key={label}>
                          <p className="text-xs text-gray-500">{label}</p>
                          <p className="text-sm font-medium text-white">{value}</p>
                        </div>
                      ))}
                    </div>
                    {roas && (
                      <div className="flex items-center gap-1 mt-2">
                        <TrendingUp className="w-3 h-3 text-emerald-400" />
                        <span className="text-xs text-emerald-400">
                          {roas}x ROAS
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => setEditing(c)}
                      className="p-1.5 text-gray-500 hover:text-white hover:bg-gray-800 rounded"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteMutation.mutate(c.id)}
                      className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-gray-800 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
