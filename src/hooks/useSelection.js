import { useCallback, useRef, useState } from "react";

export default function useSelection(rowIds = []) {
    const [selected, setSelected] = useState(new Set());
    const anchorRef = useRef(null);

    const isSelected = useCallback((id) => selected.has(id), [selected]);

    const toggle = useCallback((id, multi = false) => {
        setSelected((prev) => {
            const next = new Set(prev);
            if (multi) {
                if (next.has(id)) next.delete(id);
                else next.add(id);
            } else {
                next.clear();
                next.add(id);
            }
            anchorRef.current = id;
            return next;
        });
    }, []);

    const rangeSelect = useCallback((id) => {
        if (anchorRef.current == null) {
            toggle(id, true);
            return;
        }
        const start = rowIds.indexOf(anchorRef.current);
        const end = rowIds.indexOf(id);
        if (start === -1 || end === -1) {
            toggle(id, true);
            return;
        }
        const [lo, hi] = start < end ? [start, end] : [end, start];
        setSelected((prev) => {
            const next = new Set(prev);
            for (let i = lo; i <= hi; i++) next.add(rowIds[i]);
            return next;
        });
    }, [rowIds, toggle]);

    const selectAll = useCallback(() => {
        setSelected(new Set(rowIds));
    }, [rowIds]);

    const clear = useCallback(() => setSelected(new Set()), []);

    const selectedCount = selected.size;

    return { selected, isSelected, toggle, rangeSelect, selectAll, clear, selectedCount };
}
