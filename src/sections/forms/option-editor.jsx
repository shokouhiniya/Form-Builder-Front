'use client';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';

import { Iconify } from 'src/components/iconify';

export function OptionEditor({ options = [], onChange }) {
  const handleOptionChange = (index, value) => {
    const updated = [...options];
    updated[index] = { ...updated[index], text: value };
    onChange(updated);
  };

  const handleAdd = () => {
    onChange([...options, { text: '' }]);
  };

  const handleRemove = (index) => {
    if (options.length <= 2) return;
    const updated = options.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <Box sx={{ mt: 1 }}>
      {options.map((opt, index) => (
        <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <TextField
            size="small"
            fullWidth
            placeholder={`گزینه ${index + 1}`}
            value={opt.text || ''}
            onChange={(e) => handleOptionChange(index, e.target.value)}
          />
          <IconButton
            size="small"
            color="error"
            onClick={() => handleRemove(index)}
            disabled={options.length <= 2}
          >
            <Iconify icon="solar:trash-bin-trash-bold" width={18} />
          </IconButton>
        </Box>
      ))}
      <Button size="small" startIcon={<Iconify icon="mingcute:add-line" />} onClick={handleAdd}>
        افزودن گزینه
      </Button>
    </Box>
  );
}
