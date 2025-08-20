import React from "react";

export default function Header({ columns, rowIds = [], selectedCount = 0, selectAll, clear }) {
    
    return (
        <div className="sticky top-0 z-20 bg-slate-50 border-b border-slate-200 select-none">
            <div className="flex text-xs uppercase tracking-wide text-slate-600">
                <div className="w-10 shrink-0 px-2 py-2 flex items-center">
                    <input
                        type="checkbox"
                        className="h-4 w-4"
                        checked={selectedCount > 0 && selectedCount === rowIds.length}
                        onChange={(e) => e.target.checked ? selectAll() : clear()}
                        aria-label="Select all"
                    />
                </div>
                {columns.map(c => (
                    <div key={c.key} className="flex items-center border-r border-slate-200 font-medium bg-slate-50" style={{ width: c.width, minWidth: c.minWidth }}>
                        <div className="px-3 py-2 text-left">{c.label}</div>
                    </div>
                ))}
            </div>
            <div className="h-0" />
        </div>
    );
}
