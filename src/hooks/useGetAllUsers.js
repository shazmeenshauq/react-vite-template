import { useGetUsersQuery } from '@/store/features/userApi';
import { paginationInitial } from '@constants/globals';
import { useState, useEffect } from 'react';

export const useGetAllUsers = () => {
  const [pagination, setPagination] = useState(paginationInitial);
  const [status, setStatus] = useState('');

  const { data, isFetching, refetch } = useGetUsersQuery({
    page: pagination?.page,
    per_page: pagination?.per_page,
    status,
  });
  useEffect(() => {
    if (data?.data) {
      setPagination(data?.meta ? data?.meta : paginationInitial);
    }
  }, [isFetching, data]);

  return {
    users: data?.data,
    isFetching,
    setPagination,
    setStatus,
    pagination,
    refetch,
  };
};
