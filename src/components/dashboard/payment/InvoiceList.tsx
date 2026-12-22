
import React, { useState } from 'react';
import { useInvoiceHistory } from '@/hooks/useInvoiceHistory';
import InvoiceDateRangeSelector from '@/components/dashboard/payment/InvoiceDateRangeSelector.tsx';
import InvoiceHistoryTable from '@/components/dashboard/payment/InvoiceHistoryTable.tsx';

interface InvoiceListProps {
  producerId: string;
  initialStartDate?: Date;
  initialEndDate?: Date;
  autoSearch?: boolean;
  defaultDateRangeMonths?: number;
}

const InvoiceList = ({ 
  producerId,
  initialStartDate,
  initialEndDate,
  autoSearch = true,
  defaultDateRangeMonths = 12
}: InvoiceListProps) => {
  // Default to the last `defaultDateRangeMonths` months when no dates are given
  const [startDate, setStartDate] = useState<Date | undefined>(() => {
    if (initialStartDate) return initialStartDate;
    const start = new Date();
    start.setMonth(start.getMonth() - defaultDateRangeMonths);
    return start;
  });
  const [endDate, setEndDate] = useState<Date | undefined>(() => initialEndDate || new Date());
  const [searchDates, setSearchDates] = useState<{
    startDate: string;
    endDate: string;
  } | null>(autoSearch && startDate && endDate ? {
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0]
  } : null);

  // Fetch invoice history
  const { data: invoices = [], isLoading, error } = useInvoiceHistory({
    producerId: producerId || '',
    startDate: searchDates?.startDate || '',
    endDate: searchDates?.endDate || ''
  });

  const handleSearch = () => {
    if (startDate && endDate) {
      setSearchDates({
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0]
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Date Range Selector */}
      <InvoiceDateRangeSelector
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onSearch={handleSearch}
        onDirectSearch={setSearchDates}
        producerId={producerId}
      />

      {/* Invoice History Table */}
      <InvoiceHistoryTable
        invoices={invoices}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
};

export default InvoiceList;
