import React, { memo } from "react";


const Cell = memo(function Cell({ row, column, editing, setDraft, startEdit, commitEdit, cancelEdit }) {
    const key = column.key;
    const value = row[key];

    const isEditing = editing && editing.rowId === row.id && editing.key === key;

    if (isEditing) {
        return (
            <div className="relative border-r border-slate-100 px-2 flex items-center" style={{ width: column.width, minWidth: column.minWidth }}>
                <input
                    autoFocus
                    className="absolute inset-0 w-full h-full px-2 outline-none bg-white"
                    value={editing.value}
                    onChange={(e) => setDraft(e.target.value)}
                    onBlur={() => commitEdit()}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") commitEdit();
                        if (e.key === "Escape") cancelEdit();
                    }}
                />
            </div>
        );
    }

    return (
        <div
            className="relative border-r border-slate-100 px-3 flex items-center truncate cursor-default"
            style={{ width: column.width, minWidth: column.minWidth }}
            onDoubleClick={() => column.editable && startEdit(row.id, key, String(value ?? ""))}
            title={String(value ?? "")}
        >
            <span className="truncate">{String(value ?? "")}</span>
        </div>
    );
});

export default Cell;
