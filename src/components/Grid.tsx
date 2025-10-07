import React from 'react';
import './Grid.css';

interface GridProps {
  children: React.ReactNode;
  columns?: number;
  gap?: number;
  className?: string;
}

const Grid: React.FC<GridProps> = ({ 
  children, 
  columns = 2, 
  gap = 1.5, 
  className = '' 
}) => {
  return (
    <div 
      className={`responsive-grid ${className}`}
      style={{
        '--grid-columns': columns,
        '--grid-gap': `${gap}rem`
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
};

export default Grid;