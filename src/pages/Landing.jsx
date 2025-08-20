import React, { useState } from "react";
import makeData from "../datas/mockData";
import DataGrid from "../components/DataGrid";

export default function Landing() {
    const [rows] = useState(() => makeData(20000));
    return (
        <div className="p-6 bg-slate-100 min-h-screen">
            <h1 className="text-2xl font-bold mb-2">Data Grid</h1>
            <p className="text-slate-600 mb-4">Create a high-performance data grid component that can handle large datasets
                efficiently using virtual scrolling and advanced React patterns.</p>
            <DataGrid rows={rows} />
        </div>
    );
}
