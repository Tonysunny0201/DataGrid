import React, { memo } from "react";
import { useGrid } from "../context/GridContext";
import Cell from "./Cell";

const Row = memo(function Row({ row, rowIndex, isSelected, onClick, editing, startEdit, setDraft, commitEdit, cancelEdit, columns }) {
    const { rowHeight } = useGrid();
    return (
        <div
            className={`flex items-stretch text-sm border-b border-slate-100 ${isSelected ? "bg-blue-50" : rowIndex % 2 ? "bg-white" : "bg-slate-50/40"}`}
            style={{ height: rowHeight }}
            onClick={onClick}
            role="row"
            aria-selected={isSelected}
        >
            <div className="w-10 shrink-0 px-2 flex items-center">
                <input type="checkbox" className="h-4 w-4" checked={isSelected} readOnly />
            </div>

            {columns.map(c => (
                <Cell
                    key={c.key}
                    row={row}
                    column={c}
                    editing={editing}
                    setDraft={setDraft}
                    startEdit={startEdit}
                    commitEdit={commitEdit}
                    cancelEdit={cancelEdit}
                />
            ))}
        </div>
    );
});

export default Row;
