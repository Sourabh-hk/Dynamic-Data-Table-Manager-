// src/components/DataTable.tsx
import React, { useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { deleteRow } from '../store/tableSlice';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TableSortLabel,
  TablePagination,
  IconButton,
  TextField,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

function compare(a: any, b: any, key: string) {
  const va = a[key] ?? '';
  const vb = b[key] ?? '';
  if (typeof va === 'number' && typeof vb === 'number') return va - vb;
  return String(va).localeCompare(String(vb));
}

export default function DataTable() {
  const dispatch = useDispatch<AppDispatch>();
  const rows = useSelector((s: RootState) => s.table.rows);
  const columns = useSelector((s: RootState) => s.table.columns.filter(c => c.visible));

  // local UI state
  const [orderBy, setOrderBy] = useState<string | null>(null);
  const [orderDir, setOrderDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState<number>(0);
  const [search, setSearch] = useState<string>('');

  const rowsPerPage = 10;

  // filtered + sorted rows (memoized)
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let result = rows.filter(r => {
      if (!q) return true;
      return Object.values(r).some(v => String(v).toLowerCase().includes(q));
    });

    if (orderBy) {
      result = result.slice().sort((a, b) => compare(a, b, orderBy) * (orderDir === 'asc' ? 1 : -1));
    }

    return result;
  }, [rows, search, orderBy, orderDir]);

  const handleSort = (key: string) => {
    if (orderBy === key) setOrderDir(prev => (prev === 'asc' ? 'desc' : 'asc'));
    else {
      setOrderBy(key);
      setOrderDir('asc');
    }
  };

  const handleDelete = (id: string) => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm('Delete row?')) dispatch(deleteRow(id));
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <TextField
          placeholder="Global search"
          value={search}
          onChange={e => {
            setSearch(e.target.value);
            setPage(0); // reset to first page on search
          }}
          fullWidth
        />
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map(col => (
                <TableCell key={col.key}>
                  <TableSortLabel
                    active={orderBy === col.key}
                    direction={orderBy === col.key ? orderDir : 'asc'}
                    onClick={() => handleSort(col.key)}
                  >
                    {col.label}
                  </TableSortLabel>
                </TableCell>
              ))}
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filtered.slice(page * rowsPerPage, (page + 1) * rowsPerPage).map(r => (
              <TableRow key={r.id}>
                {columns.map(c => (
                  <TableCell key={c.key}>{r[c.key]}</TableCell>
                ))}
                <TableCell>
                  <IconButton onClick={() => handleDelete(r.id)} aria-label="delete">
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length + 1} align="center">
                  No rows found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={(_, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[rowsPerPage]}
      />
    </Box>
  );
}
