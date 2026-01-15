'use client';

import React, { useEffect, useState } from 'react';
import { Users, Building2, MapPin, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardSkeleton, Alert } from '@/components/ui';
import { fetchUsers, ApiUser, getUniqueCompanies, getUniqueCities } from '@/lib/api';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  loading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon, loading }) => {
  if (loading) {
    return <CardSkeleton />;
  }

  return (
    <Card variant="bordered" className="dark:bg-gray-900">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              {change >= 0 ? (
                <ArrowUpRight className="w-4 h-4 text-green-500" />
              ) : (
                <ArrowDownRight className="w-4 h-4 text-red-500" />
              )}
              <span
                className={`text-sm font-medium ${
                  change >= 0 ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {Math.abs(change)}%
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">vs last month</span>
            </div>
          )}
        </div>
        <div className="p-3 bg-[#4F46E5]/10 rounded-lg">{icon}</div>
      </div>
    </Card>
  );
};

export default function DashboardPage() {
  const [users, setUsers] = useState<ApiUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const stats = {
    totalUsers: users.length,
    totalCompanies: getUniqueCompanies(users).length,
    totalCities: getUniqueCities(users).length,
    activeRate: users.length > 0 ? Math.round((users.length / 15) * 100) : 0,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Welcome back! Here&apos;s an overview of your data.
          </p>
        </div>

        {/* Error State */}
        {error && (
          <Alert variant="error" title="Error loading data">
            {error}
          </Alert>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <StatCard
            title="Total Users"
            value={stats.totalUsers}
            change={12.5}
            icon={<Users className="w-6 h-6 text-[#4F46E5]" />}
            loading={loading}
          />
          <StatCard
            title="Companies"
            value={stats.totalCompanies}
            change={8.2}
            icon={<Building2 className="w-6 h-6 text-[#4F46E5]" />}
            loading={loading}
          />
          <StatCard
            title="Cities"
            value={stats.totalCities}
            change={5.1}
            icon={<MapPin className="w-6 h-6 text-[#4F46E5]" />}
            loading={loading}
          />
          <StatCard
            title="Active Rate"
            value={`${stats.activeRate}%`}
            change={-2.3}
            icon={<TrendingUp className="w-6 h-6 text-[#4F46E5]" />}
            loading={loading}
          />
        </div>

        {/* Recent Activity & Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <Card variant="bordered" className="dark:bg-gray-900">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recent Users
              </h2>
              <a
                href="/users"
                className="text-sm text-[#4F46E5] hover:text-[#4338CA] font-medium"
              >
                View all
              </a>
            </div>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center gap-3 animate-pulse">
                    <div className="w-10 h-10 bg-gray-200 dark:bg-gray-800 rounded-full" />
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/2 mb-2" />
                      <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {users.slice(0, 5).map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
                      <span className="text-white font-medium text-sm">
                        {user.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {user.email}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400 dark:text-gray-500">
                      {user.company.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Companies Distribution */}
          <Card variant="bordered" className="dark:bg-gray-900">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Companies
            </h2>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="flex items-center justify-between mb-1">
                      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
                      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-8" />
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {getUniqueCompanies(users)
                  .slice(0, 5)
                  .map((company) => {
                    const count = users.filter(
                      (u) => u.company.name === company
                    ).length;
                    const percentage = Math.round((count / users.length) * 100);
                    return (
                      <div key={company}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                            {company}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {count} users
                          </span>
                        </div>
                        <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </Card>
        </div>

        {/* Quick Actions */}
        <Card variant="bordered" className="dark:bg-gray-900">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'View All Users', href: '/users', icon: Users },
              { label: 'Manage Settings', href: '/settings', icon: Building2 },
              { label: 'Export Data', href: '#', icon: TrendingUp },
              { label: 'View Reports', href: '#', icon: MapPin },
            ].map((action) => (
              <a
                key={action.label}
                href={action.href}
                className="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-[#4F46E5] dark:hover:border-[#4F46E5] hover:bg-[#4F46E5]/5 transition-all text-center group"
              >
                <action.icon className="w-6 h-6 text-gray-400 group-hover:text-[#4F46E5] transition-colors" />
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-[#4F46E5] transition-colors">
                  {action.label}
                </span>
              </a>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
