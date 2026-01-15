'use client';

import React, { useState } from 'react';
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Eye,
  Mail,
  Phone,
  Globe,
  Building2,
  MapPin,
  RefreshCw,
  Users as UsersIcon,
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import {
  Card,
  Input,
  Button,
  Modal,
  Pagination,
  Badge,
  Alert,
  TableSkeleton,
} from '@/components/ui';
import { useUsers } from '@/hooks/useUsers';
import { ApiUser, SortField, SortOrder } from '@/lib/api';

// User Detail Modal Component
const UserDetailModal: React.FC<{
  user: ApiUser | null;
  isOpen: boolean;
  onClose: () => void;
}> = ({ user, isOpen, onClose }) => {
  if (!user) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="User Details" size="lg">
      <div className="space-y-6">
        {/* User Header */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
            <span className="text-white font-bold text-2xl">
              {user.name.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              {user.name}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">@{user.username}</p>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Mail className="w-5 h-5 text-[#4F46E5]" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {user.email}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Phone className="w-5 h-5 text-[#4F46E5]" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {user.phone}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Globe className="w-5 h-5 text-[#4F46E5]" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Website</p>
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#4F46E5] hover:underline"
              >
                {user.website}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <MapPin className="w-5 h-5 text-[#4F46E5]" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">City</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {user.address.city}
              </p>
            </div>
          </div>
        </div>

        {/* Company Info */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
            <Building2 className="w-4 h-4" /> Company
          </h4>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <p className="font-semibold text-gray-900 dark:text-white mb-1">
              {user.company.name}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 italic mb-2">
              &ldquo;{user.company.catchPhrase}&rdquo;
            </p>
            <Badge variant="primary" size="sm">
              {user.company.bs}
            </Badge>
          </div>
        </div>

        {/* Address */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Address
          </h4>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <p className="text-sm text-gray-900 dark:text-white">
              {user.address.street}, {user.address.suite}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {user.address.city}, {user.address.zipcode}
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default function UsersPage() {
  const {
    users,
    stats,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    sortField,
    setSortField,
    sortOrder,
    setSortOrder,
    currentPage,
    setCurrentPage,
    totalPages,
    refetch,
  } = useUsers({ pageSize: 5 });

  const [selectedUser, setSelectedUser] = useState<ApiUser | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4 text-gray-400" />;
    }
    return sortOrder === 'asc' ? (
      <ArrowUp className="w-4 h-4 text-[#4F46E5]" />
    ) : (
      <ArrowDown className="w-4 h-4 text-[#4F46E5]" />
    );
  };

  const handleViewUser = (user: ApiUser) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Users</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Manage and view all users in the system
            </p>
          </div>
          <Button
            onClick={refetch}
            variant="outline"
            leftIcon={<RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />}
            disabled={loading}
          >
            Refresh
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Users</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {stats.totalUsers}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">Companies</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {stats.totalCompanies}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">Cities</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {stats.totalCities}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">Showing</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {stats.filteredCount}
            </p>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <Alert variant="error" title="Error loading users">
            {error}
            <Button onClick={refetch} size="sm" variant="outline" className="mt-2">
              Try Again
            </Button>
          </Alert>
        )}

        {/* Search and Filters */}
        <Card variant="bordered" className="dark:bg-gray-900">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search className="w-5 h-5" />}
                className="bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={`${sortField}-${sortOrder}`}
                onChange={(e) => {
                  const [field, order] = e.target.value.split('-') as [SortField, SortOrder];
                  setSortField(field);
                  setSortOrder(order);
                }}
                className="px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
              >
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
                <option value="email-asc">Email (A-Z)</option>
                <option value="email-desc">Email (Z-A)</option>
                <option value="company-asc">Company (A-Z)</option>
                <option value="company-desc">Company (Z-A)</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Users Table */}
        <Card variant="bordered" padding="none" className="dark:bg-gray-900 overflow-hidden">
          {loading ? (
            <div className="p-4">
              <TableSkeleton rows={5} cols={5} />
            </div>
          ) : users.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              <UsersIcon className="w-12 h-12 text-gray-300 dark:text-gray-700 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">
                No users found
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-center max-w-sm">
                {searchQuery
                  ? `No users matching "${searchQuery}". Try a different search term.`
                  : 'There are no users to display.'}
              </p>
              {searchQuery && (
                <Button
                  onClick={() => setSearchQuery('')}
                  variant="outline"
                  size="sm"
                  className="mt-4"
                >
                  Clear Search
                </Button>
              )}
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                    <tr>
                      <th
                        className="px-6 py-4 text-left cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        onClick={() => handleSort('name')}
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Name
                          {getSortIcon('name')}
                        </div>
                      </th>
                      <th
                        className="px-6 py-4 text-left cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        onClick={() => handleSort('email')}
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Email
                          {getSortIcon('email')}
                        </div>
                      </th>
                      <th
                        className="px-6 py-4 text-left cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        onClick={() => handleSort('company')}
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Company
                          {getSortIcon('company')}
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left">
                        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          City
                        </span>
                      </th>
                      <th className="px-6 py-4 text-right">
                        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Actions
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                    {users.map((user) => (
                      <tr
                        key={user.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center flex-shrink-0">
                              <span className="text-white font-medium text-sm">
                                {user.name.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {user.name}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                @{user.username}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-gray-600 dark:text-gray-300">
                            {user.email}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant="default">{user.company.name}</Badge>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-gray-600 dark:text-gray-300">
                            {user.address.city}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewUser(user)}
                            leftIcon={<Eye className="w-4 h-4" />}
                          >
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden divide-y divide-gray-200 dark:divide-gray-800">
                {users.map((user) => (
                  <div
                    key={user.id}
                    className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-medium">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {user.name}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewUser(user)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge variant="default" size="sm">
                        {user.company.name}
                      </Badge>
                      <Badge variant="primary" size="sm">
                        {user.address.city}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Pagination */}
          {!loading && users.length > 0 && (
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Showing{' '}
                  <span className="font-medium text-gray-900 dark:text-white">
                    {(currentPage - 1) * 5 + 1}
                  </span>{' '}
                  to{' '}
                  <span className="font-medium text-gray-900 dark:text-white">
                    {Math.min(currentPage * 5, stats.filteredCount)}
                  </span>{' '}
                  of{' '}
                  <span className="font-medium text-gray-900 dark:text-white">
                    {stats.filteredCount}
                  </span>{' '}
                  results
                </p>
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* User Detail Modal */}
      <UserDetailModal
        user={selectedUser}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedUser(null);
        }}
      />
    </DashboardLayout>
  );
}
