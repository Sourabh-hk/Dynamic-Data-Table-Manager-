import React from 'react';
import { IconButton } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';


export default function ThemeToggle({ onClick }: { onClick: () => void }) {
return (
<IconButton onClick={onClick}><Brightness4Icon /></IconButton>
);
}