import { useCallback, useState } from "react";
import { parseDraftValue, validateCell } from "../datas/helpers";

export default function useEditing() {
    const [editing, setEditing] = useState(null);

    const startEdit = useCallback((rowId, key, initialValue) => {
        setEditing({ rowId, key, value: initialValue });
    }, []);

    const setEditingValue = useCallback((val) => {
        setEditing((e) => e ? { ...e, value: val } : e);
    }, []);

    const commitEdit = useCallback((rowsRef, setRows) => {
        if (!editing) return false;
        const { rowId, key, value } = editing;
        if (!validateCell(key, value)) return false;
        setRows((prev) => {
            const copy = [...prev];
            const idx = copy.findIndex(r => r.id === rowId);
            if (idx !== -1) {
                copy[idx] = { ...copy[idx], [key]: parseDraftValue(value, copy[idx][key]) };
            }
            return copy;
        });
        setEditing(null);
        return true;
    }, [editing]);

    const cancelEdit = useCallback(() => setEditing(null), []);

    return { editing, startEdit, setEditingValue, commitEdit, cancelEdit };
}
