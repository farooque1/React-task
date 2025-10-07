import React from 'react';
import './DataTable.css';

interface DataTableProps {
  columns: {
    key: string;
    title: string;
    render?: (value: any, row: any) => React.ReactNode;
  }[];
  data: Record<string, any>[];
  title?: string;
  emptyMessage?: string;
}

const DataTable: React.FC<DataTableProps> = ({ 
  columns, 
  data, 
  title,
  emptyMessage = 'No data available'
}) => {
  return (
    <div className="data-table-container">
      {title && <h2 className="table-title">{title}</h2>}
      
      <div className="responsive-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row, rowIndex) => (
                <tr key={`row-${rowIndex}`}>
                  {columns.map((column) => (
                    <td key={`${rowIndex}-${column.key}`}>
                      {column.render 
                        ? column.render(row[column.key], row) 
                        : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="empty-message">
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;