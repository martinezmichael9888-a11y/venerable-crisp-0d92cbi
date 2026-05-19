import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { entities } from '../api/base44Client'
import {
  DollarSign,
  Megaphone,
  Package,
  Zap,
  TrendingUp,
  Activity,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Dashboard,
})

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color,
}: {
  icon: React.ElementType
  label: string
  value: string | number
  sub?: string
  color: string
}) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center gap-4">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-sm text-gray-400">{label}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
        {sub && <p className="text-xs text-gray-500 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}

function Dashboard() {
  const { data: businesses = [] } = useQuery({
    queryKey: ['businesses'],
    queryFn: () => entities.Business.list(),
  })
  const { data: campaigns = [] } = useQuery({
    queryKey: ['campaigns'],
    queryFn: () => entities.Campaign.list(),
  })
  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => entities.Product.list(),
  })
  const { data: logs = [] } = useQuery({
    queryKey: ['logs'],
    queryFn: () => entities.AutomationLog.list('-created_date', 5),
  })
  const { data: transactions = [] } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => entities.WalletTransaction.list(),
  })

  const totalRevenue = campaigns.reduce(
    (s: number, c: any) => s + (c.revenue_generated || 0),
    0,
  )
  const activeCampaigns = campaigns.filter((c: any) => c.status === 'active').length
  const walletBalance = transactions.reduce((s: number, t: any) => {
    if (t.status === 'completed') {
      return t.type === 'deposit' ? s + t.amount : s - t.amount
    }
    return s
  }, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">
          Overview of your automated profit engine
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={DollarSign}
          label="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          sub="From all campaigns"
          color="bg-emerald-600"
        />
        <StatCard
          icon={Megaphone}
          label="Active Campaigns"
          value={activeCampaigns}
          sub={`${campaigns.length} total`}
          color="bg-blue-600"
        />
        <StatCard
          icon={Package}
          label="Products"
          value={products.length}
          sub={`${businesses.length} businesses`}
          color="bg-violet-600"
        />
        <StatCard
          icon={DollarSign}
          label="Wallet Balance"
          value={`$${walletBalance.toLocaleString()}`}
          sub="Available balance"
          color="bg-amber-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Automation Logs */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-blue-400" />
            <h2 className="font-semibold text-white">Recent Automation</h2>
          </div>
          {logs.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-6">
              No automation activity yet
            </p>
          ) : (
            <div className="space-y-3">
              {logs.map((log: any) => (
                <div
                  key={log.id}
                  className="flex items-start gap-3 text-sm"
                >
                  <div
                    className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${
                      log.status === 'success'
                        ? 'bg-emerald-500'
                        : log.status === 'failed'
                          ? 'bg-red-500'
                          : 'bg-yellow-500'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-300 truncate">{log.action}</p>
                    <p className="text-gray-500 text-xs">{log.platform}</p>
                  </div>
                  {log.revenue_impact > 0 && (
                    <span className="text-emerald-400 text-xs font-medium shrink-0">
                      +${log.revenue_impact}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Campaign Performance */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-400" />
            <h2 className="font-semibold text-white">Top Campaigns</h2>
          </div>
          {campaigns.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-6">
              No campaigns yet
            </p>
          ) : (
            <div className="space-y-3">
              {[...campaigns]
                .sort(
                  (a: any, b: any) =>
                    (b.revenue_generated || 0) - (a.revenue_generated || 0),
                )
                .slice(0, 5)
                .map((c: any) => (
                  <div key={c.id} className="flex items-center gap-3 text-sm">
                    <Activity className="w-4 h-4 text-gray-500 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-300 truncate">{c.name}</p>
                      <p className="text-gray-500 text-xs capitalize">
                        {c.platform} · {c.status}
                      </p>
                    </div>
                    <span className="text-white font-medium shrink-0">
                      ${(c.revenue_generated || 0).toLocaleString()}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
