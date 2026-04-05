'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';

export function isPrizeQuestion(question, isLast) {
  return (
    isLast &&
    question.type === 'multiple_choice' &&
    question.text.includes('جایزه')
  );
}

export function PrizeOptions({ options = [], selectedId, onSelect }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 2 }}>
      {options.map((opt) => {
        const isSelected = selectedId === opt.id;
        return (
          <Button
            key={opt.id}
            variant={isSelected ? 'contained' : 'outlined'}
            onClick={() => onSelect(opt.id)}
            sx={{
              py: 2,
              fontSize: '1.1rem',
              fontWeight: 'bold',
              borderRadius: 2,
              borderColor: isSelected ? 'transparent' : '#d4af37',
              color: isSelected ? '#fff' : '#b8860b',
              background: isSelected
                ? 'linear-gradient(135deg, #d4af37 0%, #f0c040 100%)'
                : alpha('#d4af37', 0.05),
              '&:hover': {
                background: isSelected
                  ? 'linear-gradient(135deg, #c9a030 0%, #e0b030 100%)'
                  : alpha('#d4af37', 0.12),
                borderColor: '#d4af37',
              },
            }}
          >
            🎁 {opt.text}
          </Button>
        );
      })}
    </Box>
  );
}
