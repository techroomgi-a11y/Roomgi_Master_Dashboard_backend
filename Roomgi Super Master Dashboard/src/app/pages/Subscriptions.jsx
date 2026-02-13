import { StatCard } from "../components/StatCard";
import { CircleCheck, AlertCircle, TrendingUp, Crown } from "lucide-react";
import { useGetSubscriptionsQuery } from "../../redux/api/superAdminApi";

export function Subscriptions() {
  const { data, isLoading, error, refetch } = useGetSubscriptionsQuery();

  // Helper to format currency
  const formatCurrency = (amount) => {
    if (amount >= 1000) {
      return `₹${(amount / 1000).toFixed(0)}K`;
    }
    return `₹${amount}`;
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-xl bg-gray-200 dark:bg-gray-700 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-red-600 space-y-3">
        <p>Failed to load subscription stats</p>
        <button
          onClick={refetch}
          className="px-4 py-2 bg-red-600 text-white rounded-lg"
        >
          Retry
        </button>
      </div>
    );
  }

  const stats = data || { active: 0, expired: 0, revenue: 0, enterprise: 0 };

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Subscriptions
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage and monitor property subscriptions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active"
          value={stats.active}
          icon={CircleCheck}
        />
        <StatCard
          title="Expired"
          value={stats.expired}
          icon={AlertCircle}
        />
        <StatCard
          title="Revenue"
          value={formatCurrency(stats.revenue)}
          icon={TrendingUp}
        />
        <StatCard
          title="Enterprise"
          value={stats.enterprise}
          icon={Crown}
        />
      </div>
    </div>
  );
}
