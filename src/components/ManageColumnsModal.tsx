import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { toggleColumnVisibility, addColumn, setColumns } from '../store/tableSlice';
import { ColumnDef } from '../types';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, FormControlLabel, Checkbox, Box } from '@mui/material';


export default function ManageColumnsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
const columns = useSelector((s: RootState) => s.table.columns);
const dispatch = useDispatch();
const [newKey, setNewKey] = useState('');
const [newLabel, setNewLabel] = useState('');


const handleAdd = () => {
if (!newKey || !newLabel) return;
dispatch(addColumn({ key: newKey, label: newLabel, visible: true }));
setNewKey('');
setNewLabel('');
};


return (
<Dialog open={open} onClose={onClose} fullWidth>
<DialogTitle>Manage Columns</DialogTitle>
<DialogContent>
<Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
{columns.map(c => (
<FormControlLabel
key={c.key}
control={<Checkbox checked={c.visible} onChange={() => dispatch(toggleColumnVisibility(c.key))} />}
label={c.label + ` (${c.key})`}
/>
))}


<Box sx={{ mt: 2 }}>
<TextField label="Field key" value={newKey} onChange={e => setNewKey(e.target.value)} fullWidth />
<TextField label="Label" value={newLabel} onChange={e => setNewLabel(e.target.value)} fullWidth sx={{ mt: 1 }} />
<Button variant="contained" onClick={handleAdd} sx={{ mt: 1 }}>Add Field</Button>
</Box>
</Box>
</DialogContent>
<DialogActions>
<Button onClick={onClose}>Close</Button>
</DialogActions>
</Dialog>
);
}