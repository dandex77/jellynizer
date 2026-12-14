/**
 * PreviewSeason component to display a single season's moves.
 * @param {Object} props
 * @param {string} props.seasonName - The name of the season (e.g., "Season 01").
 * @param {Array} props.moves - The list of move objects in this season.
 * @param {Set} props.selectedPaths - The set of currently selected paths.
 * @param {Function} props.onToggleSelect - Callback to toggle selection for a path.
 * @param {Function} props.onToggleGroupSelect - Callback to toggle selection for a group of paths.
 * @param {boolean} props.isExpanded - Whether this season is expanded.
 * @param {Function} props.onToggleExpand - Callback to toggle expansion.
 * @param {boolean} props.isProcessing - Whether the overall organization is in progress.
 */
import React from 'react';
import PreviewItem from './PreviewItem';

const PreviewSeason = ({ 
  seasonName, 
  moves, 
  selectedPaths, 
  onToggleSelect, 
  onToggleGroupSelect,
  isExpanded, 
  onToggleExpand,
  isProcessing,
  seasonGroupKey
}) => {
  const seasonPaths = moves.map(m => m.source.replace(/\\/g, '/'));
  const isSeasonSelected = seasonPaths.length > 0 && seasonPaths.every(p => selectedPaths.has(p));

  return (
    <div className="space-y-3">
      <div 
        className="flex items-center justify-between gap-2 cursor-pointer group/season"
        onClick={() => onToggleExpand(seasonGroupKey)}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="text-xs text-gray-500 group-hover/season:text-gray-400 shrink-0">
            {isExpanded ? '▾' : '▸'}
          </span>
          <span className="text-sm font-medium text-gray-400 break-words min-w-0">{seasonName}</span>
        </div>
        
        <label
          className="flex items-center gap-2 shrink-0 cursor-pointer"
          onClick={(e) => e.stopPropagation()}
        >
          <input 
            type="checkbox"
            checked={isSeasonSelected}
            onChange={(e) => {
              onToggleGroupSelect(seasonPaths, e.target.checked);
            }}
            className="w-3.5 h-3.5 rounded border-white/10 bg-white/5 text-purple-500 focus:ring-purple-500 focus:ring-offset-0 cursor-pointer"
            disabled={isProcessing}
          />
          <span className="text-[10px] text-gray-500 uppercase font-bold whitespace-nowrap">
            <span className="hidden sm:inline">Select Season</span>
            <span className="sm:hidden">Select</span>
          </span>
        </label>
      </div>

      {isExpanded && (
        <div className="grid grid-cols-1 gap-3 ml-1.5 pl-2.5 sm:ml-4 sm:pl-4 border-l border-white/5">
          {moves.map((move) => (
            <PreviewItem
              key={move.source}
              move={move}
              isSelected={selectedPaths.has(move.source.replace(/\\/g, '/'))}
              onSelect={onToggleSelect}
              isProcessing={isProcessing}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default PreviewSeason;