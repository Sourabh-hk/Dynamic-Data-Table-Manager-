// src/store/tableSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Row, ColumnDef } from '../types'; // adjust path if your types are elsewhere

const defaultColumns: ColumnDef[] = [
  { key: 'name', label: 'Name', visible: true },
  { key: 'email', label: 'Email', visible: true },
  { key: 'age', label: 'Age', visible: true },
  { key: 'role', label: 'Role', visible: true },
];

const initialRows: Row[] = [
  { id: '1', name: 'Alice', email: 'alice@example.com', age: 28, role: 'Engineer' },
  { id: '2', name: 'Bob', email: 'bob@example.com', age: 34, role: 'Designer' },
  { id: '3', name: 'Carol', email: 'carol@example.com', age: 40, role: 'Manager' },
];

type TableState = {
  rows: Row[];
  columns: ColumnDef[];
};

const initialState: TableState = {
  rows: initialRows,
  columns: defaultColumns,
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setRows(state, action: PayloadAction<Row[]>) {
      state.rows = action.payload;
    },
    addRow(state, action: PayloadAction<Row>) {
      state.rows.unshift(action.payload);
    },
    updateRow(state, action: PayloadAction<Row>) {
      const idx = state.rows.findIndex(r => r.id === action.payload.id);
      if (idx >= 0) state.rows[idx] = action.payload;
    },
    deleteRow(state, action: PayloadAction<string>) {
      state.rows = state.rows.filter(r => r.id !== action.payload);
    },
    setColumns(state, action: PayloadAction<ColumnDef[]>) {
      state.columns = action.payload;
    },
    toggleColumnVisibility(state, action: PayloadAction<string>) {
      const c = state.columns.find(col => col.key === action.payload);
      if (c) c.visible = !c.visible;
    },
    addColumn(state, action: PayloadAction<ColumnDef>) {
      state.columns.push(action.payload);
    },
  },
});

export const {
  setRows,
  addRow,
  updateRow,
  deleteRow,
  setColumns,
  toggleColumnVisibility,
  addColumn,
} = tableSlice.actions;

export default tableSlice.reducer;
