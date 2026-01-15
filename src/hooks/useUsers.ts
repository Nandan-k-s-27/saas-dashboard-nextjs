'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  fetchUsers,
  searchUsers,
  sortUsers,
  ApiUser,
  SortField,
  SortOrder,
} from '@/lib/api';
import { paginate, getTotalPages } from '@/lib/utils';

interface UseUsersOptions {
  pageSize?: number;
}

export function useUsers(options: UseUsersOptions = {}) {
  const { pageSize = 5 } = options;

  const [users, setUsers] = useState<ApiUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filters and pagination
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch users on mount
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load users');
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, sortField, sortOrder]);

  // Process users: filter -> sort -> paginate
  const processedUsers = useMemo(() => {
    let result = users;

    // Search
    if (searchQuery) {
      result = searchUsers(result, searchQuery);
    }

    // Sort
    result = sortUsers(result, sortField, sortOrder);

    return result;
  }, [users, searchQuery, sortField, sortOrder]);

  // Paginated users
  const paginatedUsers = useMemo(() => {
    return paginate(processedUsers, currentPage, pageSize);
  }, [processedUsers, currentPage, pageSize]);

  // Total pages
  const totalPages = useMemo(() => {
    return getTotalPages(processedUsers.length, pageSize);
  }, [processedUsers.length, pageSize]);

  // Statistics
  const stats = useMemo(() => {
    const uniqueCompanies = new Set(users.map(u => u.company.name));
    const uniqueCities = new Set(users.map(u => u.address.city));

    return {
      totalUsers: users.length,
      totalCompanies: uniqueCompanies.size,
      totalCities: uniqueCities.size,
      filteredCount: processedUsers.length,
    };
  }, [users, processedUsers.length]);

  // Retry function
  const refetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  return {
    // Data
    users: paginatedUsers,
    allUsers: users,
    stats,
    
    // Loading states
    loading,
    error,
    
    // Search
    searchQuery,
    setSearchQuery,
    
    // Sort
    sortField,
    setSortField,
    sortOrder,
    setSortOrder,
    
    // Pagination
    currentPage,
    setCurrentPage,
    totalPages,
    pageSize,
    
    // Actions
    refetch,
  };
}
