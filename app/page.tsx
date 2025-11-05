'use client';
import React, { useState } from 'react';
import DataTable from '../src/components/DataTable';
import ManageColumnsModal from '../src/components/ManageColumnsModal';
import ImportExport from '../src/components/ImportExport';
import { Button, Box } from '@mui/material';


export default function Page() {
const [open, setOpen] = useState(false);
return (
<main>
<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
<h1>Dynamic Data Table Manager</h1>
<Box sx={{ display: 'flex', gap: 1 }}>
<ImportExport />
<Button variant="outlined" onClick={() => setOpen(true)}>Manage Columns</Button>
</Box>
</Box>


<DataTable />
<ManageColumnsModal open={open} onClose={() => setOpen(false)} />
</main>
);
}