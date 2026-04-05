'use client';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';

import { Iconify } from 'src/components/iconify';
import { OptionEditor } from './option-editor';
import { QUESTION_TYPES } from './question-type-selector';

export function QuestionCard({ question, index, onChange, onRemove }) {
  const typeLabel = QUESTION_TYPES.find((t) => t.value === question.type)?.label || question.type;

  const handleFieldChange = (field, value) => {
    onChange({ ...question, [field]: value });
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="subtitle2">سوال {index + 1}</Typography>
            <Chip label={typeLabel} size="small" variant="outlined" />
          </Box>
          <IconButton color="error" onClick={onRemove} size="small">
            <Iconify icon="solar:trash-bin-trash-bold" />
          </IconButton>
        </Box>

        <TextField
          fullWidth
          label="متن سوال"
          value={question.text || ''}
          onChange={(e) => handleFieldChange('text', e.target.value)}
          sx={{ mb: 2 }}
        />

        {(question.type === 'image' || question.type === 'short_answer' || question.type === 'long_answer' || question.type === 'multiple_choice') && (
          <TextField
            fullWidth
            label="لینک تصویر (اختیاری)"
            value={question.image_url || ''}
            onChange={(e) => handleFieldChange('image_url', e.target.value)}
            sx={{ mb: 2 }}
            size="small"
          />
        )}

        {question.type === 'multiple_choice' && (
          <OptionEditor
            options={question.options || [{ text: '' }, { text: '' }]}
            onChange={(opts) => handleFieldChange('options', opts)}
          />
        )}
      </CardContent>
    </Card>
  );
}
