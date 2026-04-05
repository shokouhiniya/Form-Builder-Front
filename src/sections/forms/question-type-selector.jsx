'use client';

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

import { Iconify } from 'src/components/iconify';

const QUESTION_TYPES = [
  { value: 'short_answer', label: 'متن کوتاه', icon: 'solar:text-field-bold' },
  { value: 'long_answer', label: 'متن بلند', icon: 'solar:document-text-bold' },
  { value: 'multiple_choice', label: 'چندگزینه‌ای', icon: 'solar:checklist-bold' },
  { value: 'image', label: 'تصویر', icon: 'solar:gallery-bold' },
  { value: 'static_text', label: 'متن ثابت', icon: 'solar:text-bold' },
];

export function QuestionTypeSelector({ anchorEl, open, onClose, onSelect }) {
  return (
    <Menu anchorEl={anchorEl} open={open} onClose={onClose}>
      {QUESTION_TYPES.map((type) => (
        <MenuItem
          key={type.value}
          onClick={() => {
            onSelect(type.value);
            onClose();
          }}
        >
          <ListItemIcon>
            <Iconify icon={type.icon} />
          </ListItemIcon>
          <ListItemText>{type.label}</ListItemText>
        </MenuItem>
      ))}
    </Menu>
  );
}

export { QUESTION_TYPES };
