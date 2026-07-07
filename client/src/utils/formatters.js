import { format } from 'date-fns';

export const formatCurrency = (value = 0) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);

export const formatDate = (value) => (value ? format(new Date(value), 'MMM d, yyyy') : '');

export const toInputDate = (value) => {
  if (!value) return format(new Date(), 'yyyy-MM-dd');
  return format(new Date(value), 'yyyy-MM-dd');
};

export const getErrorMessage = (error) => error.response?.data?.message || error.message || 'Something went wrong.';
