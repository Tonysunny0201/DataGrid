import { useState, useCallback, useMemo } from "react";

export default function useVirtual({ rowCount, rowHeight, overscan = 6, viewportRef }) {
    const [scrollTop, setScrollTop] = useState(0);

    const onScroll = useCallback(() => {
        const el = viewportRef.current;
        if (!el) return;
        setScrollTop(el.scrollTop);
    }, [viewportRef]);

    const viewportHeight = viewportRef.current?.clientHeight || 0;
    const totalHeight = rowCount * rowHeight;

    const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
    const visibleCount = Math.ceil(viewportHeight / rowHeight) + overscan * 2;
    const endIndex = Math.min(Math.max(0, rowCount - 1), startIndex + visibleCount);
    const offsetTop = startIndex * rowHeight;

    return useMemo(() => ({ startIndex, endIndex, offsetTop, totalHeight, onScroll }), [startIndex, endIndex, offsetTop, totalHeight, onScroll]);
}
