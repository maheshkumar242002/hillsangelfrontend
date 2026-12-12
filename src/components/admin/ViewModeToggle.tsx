import React from 'react';
import { List, LayoutGrid } from 'lucide-react';

export type ViewMode = 'table' | 'grid';

interface ViewModeToggleProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  className?: string;
}

export const ViewModeToggle: React.FC<ViewModeToggleProps> = ({
  viewMode,
  onViewModeChange,
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-1 bg-gray-100 p-1 rounded-xl border border-gray-200 ${className}`}>
      <button
        type="button"
        onClick={() => onViewModeChange('table')}
        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
          viewMode === 'table'
            ? 'bg-white text-gray-900 shadow-2xs font-bold'
            : 'text-gray-500 hover:text-gray-900'
        }`}
        title="Table View (Clean & Compact)"
      >
        <List className="w-4 h-4" />
        <span>Table</span>
      </button>
      <button
        type="button"
        onClick={() => onViewModeChange('grid')}
        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
          viewMode === 'grid'
            ? 'bg-white text-gray-900 shadow-2xs font-bold'
            : 'text-gray-500 hover:text-gray-900'
        }`}
        title="Card Grid View"
      >
        <LayoutGrid className="w-4 h-4" />
        <span>Cards</span>
      </button>
    </div>
  );
};

export default ViewModeToggle;
