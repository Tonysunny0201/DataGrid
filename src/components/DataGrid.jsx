import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GridProvider } from "../context/GridContext";
import { defaultColumns } from "../datas/helpers";
import useVirtual from "../hooks/useVirtual";
import useSelection from "../hooks/useSelection";
import useEditing from "../hooks/useEditing";
import Row from "./Row";
import Header from "./Header";


export default function DataGrid({ rows: sourceRows, columns: initialColumns = defaultColumns, rowHeight = 42 }) {
  const [rows, setRows] = useState(() => [...sourceRows]);

  const columns = useMemo(() => initialColumns, [initialColumns]);

  const viewportRef = useRef(null);
  const { startIndex, endIndex, offsetTop, totalHeight, onScroll } = useVirtual({
    rowCount: rows.length,
    rowHeight,
    overscan: 6,
    viewportRef
  });

  const [query, setQuery] = useState("");
  const debouncedRef = useRef("");
  const [, tick] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      debouncedRef.current = query;
      tick(n => n + 1);
    }, 220);
    return () => clearTimeout(t);
  }, [query]);

  const processedRows = useMemo(() => {
    const q = (debouncedRef.current || "").trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(q)));
  }, [rows, tick]);

  const rowIds = useMemo(() => processedRows.map(r => r.id), [processedRows]);
  const { selected, isSelected, toggle, rangeSelect, selectAll, clear, selectedCount } = useSelection(rowIds);

  const { editing, startEdit, setEditingValue: setDraft, commitEdit, cancelEdit } = useEditing();

  const focusRef = useRef({ row: 0, col: 0 });
  const gridRef = useRef(null);
  const colKeys = useMemo(() => columns.map(c => c.key), [columns]);

  const ensureVisible = useCallback((rowIdx) => {
    const el = viewportRef.current;
    if (!el) return;
    const top = rowIdx * rowHeight;
    const bottom = top + rowHeight;
    if (top < el.scrollTop) el.scrollTop = top;
    else if (bottom > el.scrollTop + el.clientHeight) el.scrollTop = bottom - el.clientHeight;
  }, [rowHeight]);

  const onKeyDown = useCallback((e) => {
    const { row, col } = focusRef.current;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.min(processedRows.length - 1, row + 1);
      focusRef.current = { row: next, col };
      ensureVisible(next);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.max(0, row - 1);
      focusRef.current = { row: next, col };
      ensureVisible(next);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focusRef.current = { row, col: Math.min(colKeys.length - 1, col + 1) };
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusRef.current = { row, col: Math.max(0, col - 1) };
    } else if (e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      const id = processedRows[row]?.id;
      if (id != null) toggle(id, e.ctrlKey || e.metaKey);
    } else if (e.key === "a" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      selectAll();
    } else if (e.key === "Enter") {
      const r = processedRows[row];
      const colKey = colKeys[col];
      const colDef = columns.find(c => c.key === colKey);
      if (r && colDef?.editable) {
        startEdit(r.id, colKey, String(r[colKey] ?? ""));
      }
    } else if (e.key === "Escape") {
      cancelEdit();
    }
  }, [processedRows, columns, colKeys, ensureVisible, selectAll, cancelEdit, toggle, startEdit]);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    el.addEventListener("keydown", onKeyDown);
    return () => el.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  const commitEditToRows = useCallback(() => {
    const success = commitEdit(rows, setRows);
    return success;
  }, [commitEdit, rows]);

  const visible = processedRows.slice(startIndex, endIndex + 1);

  return (
    <GridProvider value={{ columns, rowHeight }}>
      <div className="w-full h-[75vh] border border-slate-200 rounded-2xl overflow-hidden shadow-sm bg-white" ref={gridRef} tabIndex={0}>
        <div className="flex items-center gap-3 p-3 border-b border-slate-200 bg-slate-50">
          <div className="text-sm text-slate-700">Rows: <b>{processedRows.length.toLocaleString()}</b></div>
          <div className="text-sm text-slate-700">Selected: <b>{selectedCount}</b></div>
          <div className="grow" />
          <input
            className="w-80 rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
            placeholder="Search all columns… (debounced)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            className="px-3 py-2 text-sm rounded-md bg-slate-900 text-white hover:bg-slate-700"
            onClick={() => { clear(); setQuery(""); }}
          >
            Clear
          </button>
        </div>

        <Header
          columns={columns}
          rowIds={rowIds}
          selectedCount={selectedCount}
          selectAll={selectAll}
          clear={clear}
        />

        <div ref={viewportRef} onScroll={onScroll} className="relative h-[calc(75vh-110px)] overflow-auto">
          <div style={{ height: totalHeight }}>
            <div style={{ transform: `translateY(${offsetTop}px)` }}>
              {visible.map((row, i) => (
                <Row
                  key={row.id}
                  row={row}
                  rowIndex={startIndex + i}
                  isSelected={isSelected(row.id)}
                  onClick={(e) => {
                    if (e.shiftKey) rangeSelect(row.id);
                    else toggle(row.id, e.ctrlKey || e.metaKey);
                    focusRef.current = { row: startIndex + i, col: 0 };
                  }}
                  editing={editing}
                  startEdit={startEdit}
                  setDraft={setDraft}
                  commitEdit={() => commitEditToRows()}
                  cancelEdit={cancelEdit}
                  columns={columns}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </GridProvider>
  );
}
