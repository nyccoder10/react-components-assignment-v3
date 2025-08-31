import React, { useState, useMemo } from 'react';

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export function DataTable<T>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());

  const sortedData = useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      if (a[sortKey] === b[sortKey]) return 0;
      if (a[sortKey] == null) return 1;
      if (b[sortKey] == null) return -1;
      if (typeof a[sortKey] === 'number' && typeof b[sortKey] === 'number') {
        return sortOrder === 'asc'
          ? (a[sortKey] as number) - (b[sortKey] as number)
          : (b[sortKey] as number) - (a[sortKey] as number);
      }
      const aStr = String(a[sortKey]).toLowerCase();
      const bStr = String(b[sortKey]).toLowerCase();
      if (aStr < bStr) return sortOrder === 'asc' ? -1 : 1;
      if (aStr > bStr) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortKey, sortOrder]);

  const toggleSort = (key: keyof T, sortable?: boolean) => {
    if (!sortable) return;
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const toggleRowSelection = (index: number) => {
    if (!selectable) return;
    const newSelection = new Set(selectedRows);
    if (newSelection.has(index)) {
      newSelection.delete(index);
    } else {
      newSelection.add(index);
    }
    setSelectedRows(newSelection);
    if (onRowSelect) {
      onRowSelect(Array.from(newSelection).map(i => data[i]));
    }
  };

  if (loading) {
    return <div className="p-4 text-center">Loading...</div>;
  }

  if (data.length === 0) {
    return <div className="p-4 text-center">No data available</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse border border-gray-200">
        <thead>
          <tr>
            {selectable && <th className="border border-gray-300 p-2"></th>}
            {columns.map(col => (
              <th
                key={col.key}
                className={`border border-gray-300 p-2 cursor-pointer select-none ${col.sortable ? 'hover:bg-gray-100' : ''}`}
                aria-sort={sortKey === col.dataIndex ? (sortOrder === 'asc' ? 'ascending' : 'descending') : 'none'}
                onClick={() => toggleSort(col.dataIndex, col.sortable)}
                scope="col"
              >
                {col.title}
                {sortKey === col.dataIndex ? (sortOrder === 'asc' ? ' 🔼' : ' 🔽') : ''}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row, index) => (
            <tr
              key={index}
              className={`${selectedRows.has(index) ? 'bg-blue-100' : ''} hover:bg-gray-50 cursor-pointer`}
              onClick={() => toggleRowSelection(index)}
            >
              {selectable && (
                <td className="border border-gray-300 p-2 text-center">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(index)}
                    onChange={() => toggleRowSelection(index)}
                    aria-label={`Select row ${index + 1}`}
                    onClick={e => e.stopPropagation()}
                  />
                </td>
              )}
              {columns.map(col => (
                <td key={col.key} className="border border-gray-300 p-2">
                  {String(row[col.dataIndex])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
