import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { entities } from '../api/base44Client'
import { Plus, Package, Pencil, Trash2, X, DollarSign } from 'lucide-react'

export const Route = createFileRoute('/products')({
  component: Products,
})

const SOURCE_PLATFORMS = ['shopify', 'etsy', 'amazon', 'ebay', 'manual']

function ProductForm({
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
      description: '',
      price: '',
      category: '',
      source_platform: 'manual',
      image_url: '',
    },
  )
  const set = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-white text-lg">
            {initial ? 'Edit Product' : 'Add Product'}
          </h2>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Product Name *</label>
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
              <label className="text-xs text-gray-400 mb-1 block">Price ($)</label>
              <input
                type="number"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                value={form.price}
                onChange={(e) => set('price', parseFloat(e.target.value) || '')}
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Category</label>
              <input
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">Source Platform</label>
            <select
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              value={form.source_platform}
              onChange={(e) => set('source_platform', e.target.value)}
            >
              {SOURCE_PLATFORMS.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">Image URL</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              value={form.image_url}
              onChange={(e) => set('image_url', e.target.value)}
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
            disabled={!form.name || !form.business_id}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-lg text-sm font-medium"
          >
            {initial ? 'Update' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Products() {
  const qc = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<any>(null)

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => entities.Product.list(),
  })
  const { data: businesses = [] } = useQuery({
    queryKey: ['businesses'],
    queryFn: () => entities.Business.list(),
  })

  const createMutation = useMutation({
    mutationFn: (data: any) => entities.Product.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['products'] })
      setShowForm(false)
    },
  })
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: any) => entities.Product.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['products'] })
      setEditing(null)
    },
  })
  const deleteMutation = useMutation({
    mutationFn: (id: string) => entities.Product.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['products'] }),
  })

  return (
    <div className="space-y-6">
      {(showForm || editing) && businesses.length > 0 && (
        <ProductForm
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
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <p className="text-gray-400 text-sm mt-1">Catalog of promoted products</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          disabled={businesses.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-lg text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : products.length === 0 ? (
        <div className="text-center py-16 bg-gray-900 border border-gray-800 rounded-xl">
          <Package className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">No products yet</p>
          <p className="text-gray-600 text-sm mt-1">
            {businesses.length === 0
              ? 'Add a business first, then add products'
              : 'Add your first product to start promoting'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {products.map((p: any) => (
            <div
              key={p.id}
              className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden"
            >
              {p.image_url ? (
                <div className="aspect-video bg-gray-800 overflow-hidden">
                  <img
                    src={p.image_url}
                    alt={p.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-video bg-gray-800 flex items-center justify-center">
                  <Package className="w-10 h-10 text-gray-600" />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate">{p.name}</h3>
                    {p.category && (
                      <span className="text-xs text-gray-500">{p.category}</span>
                    )}
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => setEditing(p)}
                      className="p-1.5 text-gray-500 hover:text-white hover:bg-gray-800 rounded"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteMutation.mutate(p.id)}
                      className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-gray-800 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {p.description && (
                  <p className="text-gray-400 text-xs mt-2 line-clamp-2">{p.description}</p>
                )}

                <div className="flex items-center justify-between mt-3">
                  {p.price != null ? (
                    <div className="flex items-center gap-1 text-emerald-400">
                      <DollarSign className="w-3.5 h-3.5" />
                      <span className="font-semibold">{p.price.toFixed(2)}</span>
                    </div>
                  ) : (
                    <span />
                  )}
                  {p.source_platform && (
                    <span className="text-xs px-2 py-0.5 bg-gray-800 text-gray-400 rounded-full capitalize">
                      {p.source_platform}
                    </span>
                  )}
                </div>

                {(p.total_sales > 0 || p.total_revenue > 0) && (
                  <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-gray-800">
                    <div>
                      <p className="text-xs text-gray-500">Total Sales</p>
                      <p className="text-sm font-medium text-white">
                        {(p.total_sales || 0).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Revenue</p>
                      <p className="text-sm font-medium text-white">
                        ${(p.total_revenue || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
