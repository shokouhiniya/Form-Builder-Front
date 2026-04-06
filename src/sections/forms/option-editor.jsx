'use client';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Radio from '@mui/material/Radio';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

export function OptionEditor({ options = [], onChange }) {
  const handleOptionChange = (index, field, value) => {
    const updated = [...options];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const handleSetCorrect = (index) => {
    const updated = options.map((opt, i) => ({
      ...opt,
      is_correct: i === index,
    }));
    onChange(updated);
  };

  const handleAdd = () => {
    onChange([...options, { text: '', is_correct: false }]);
  };

  const handleRemove = (index) => {
    if (options.length <= 2) return;
    const updated = options.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
        گزینه‌ها (گزینه صحیح را انتخاب کنید)
      </Typography>
      {options.map((opt, index) => (
        <Box 
          key={index} 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1.5, 
            mb: 1.5,
            p: 1.5,
            borderRadius: 1.5,
            border: '1px solid',
            borderColor: opt.is_correct ? 'success.main' : 'divider',
            bgcolor: opt.is_correct ? 'success.lighter' : 'transparent',
            transition: 'all 0.2s',
          }}
        >
          <Radio
            checked={opt.is_correct || false}
            onChange={() => handleSetCorrect(index)}
            size="small"
            sx={{
              color: 'text.secondary',
              '&.Mui-checked': {
                color: 'success.main',
              }
            }}
          />
          <TextField
            size="small"
            fullWidth
            placeholder={`گزینه ${index + 1}`}
            value={opt.text || ''}
            onChange={(e) => handleOptionChange(index, 'text', e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: 'background.paper',
              }
            }}
          />
          <IconButton
            size="small"
            onClick={() => handleRemove(index)}
            disabled={options.length <= 2}
            sx={{
              color: 'error.main',
              '&:hover': {
                bgcolor: 'error.lighter',
              },
              '&.Mui-disabled': {
                color: 'action.disabled',
              }
            }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" width={18} />
          </IconButton>
        </Box>
      ))}
      <Button 
        size="small" 
        startIcon={<Iconify icon="mingcute:add-line" />} 
        onClick={handleAdd}
        sx={{ 
          mt: 1,
          fontWeight: 600,
        }}
      >
        افزودن گزینه
      </Button>
    </Box>
  );
}
