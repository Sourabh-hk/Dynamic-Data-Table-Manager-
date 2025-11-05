import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { parseCSV, toCSV } from '../utils/csv';
import { setRows } from '../store/tableSlice';
import { RootState } from '../store';
import { Button } from '@mui/material';
import { saveAs } from 'file-saver';


export default function ImportExport() {
const inputRef = useRef<HTMLInputElement | null>(null);
const dispatch = useDispatch();
const rows = useSelector((s: RootState) => s.table.rows);
const cols = useSelector((s: RootState) => s.table.columns.filter(c => c.visible).map(c => c.key));


const handleFile = async (file: File) => {
try {
const { data, errors } = await parseCSV(file);
if (errors.length) {
console.warn('CSV parse errors', errors);
}
// append imported rows
dispatch(setRows([...data, ...rows]));
} catch (err) {
console.error(err);
}
};


return (
<div style={{ display: 'flex', gap: 8 }}>
<input
ref={inputRef}
type="file"
accept=".csv"
style={{ display: 'none' }}
onChange={e => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
/>
<Button variant="outlined" onClick={() => inputRef.current?.click()}>Import CSV</Button>
<Button variant="outlined" onClick={() => {
const csv = toCSV(rows, cols);
const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
saveAs(blob, 'export.csv');
}}>Export CSV</Button>
</div>
);
}