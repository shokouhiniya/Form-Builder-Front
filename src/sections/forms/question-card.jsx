'use client';

import { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';

import { Iconify } from 'src/components/iconify';
import { OptionEditor } from './option-editor';
import { QUESTION_TYPES } from './question-type-selector';

export function QuestionCard({ question, index, onChange, onRemove }) {
  const [imagePreview, setImagePreview] = useState(question.image_url || '');
  const typeLabel = QUESTION_TYPES.find((t) => t.value === question.type)?.label || question.type;

  const handleFieldChange = (field, value) => {
    onChange({ ...question, [field]: value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        setImagePreview(base64);
        handleFieldChange('image_url', base64);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card 
      sx={{ 
        mb: 2.5, 
        direction: 'rtl',
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 'none',
        '&:hover': {
          boxShadow: 1,
        }
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                bgcolor: 'primary.lighter',
                color: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.875rem',
              }}
            >
              {index + 1}
            </Box>
            <Chip 
              label={typeLabel} 
              size="small" 
              sx={{ 
                fontWeight: 600,
                bgcolor: 'grey.100',
                color: 'text.primary',
              }} 
            />
          </Box>
          <IconButton 
            onClick={onRemove} 
            size="small"
            sx={{
              color: 'error.main',
              '&:hover': {
                bgcolor: 'error.lighter',
              }
            }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" />
          </IconButton>
        </Box>

        <TextField
          fullWidth
          label="متن سوال"
          value={question.text || ''}
          onChange={(e) => handleFieldChange('text', e.target.value)}
          sx={{ mb: 2.5 }}
          placeholder="سوال خود را وارد کنید"
        />

        {(question.type === 'image' || question.type === 'short_answer' || question.type === 'long_answer' || question.type === 'multiple_choice') && (
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 1.5 }}>
              <Button
                variant="outlined"
                component="label"
                startIcon={<Iconify icon="solar:upload-bold" />}
                size="small"
                sx={{ fontWeight: 600 }}
              >
                آپلود تصویر
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </Button>
              {imagePreview && (
                <IconButton
                  size="small"
                  onClick={() => {
                    setImagePreview('');
                    handleFieldChange('image_url', '');
                  }}
                  sx={{
                    color: 'error.main',
                    '&:hover': {
                      bgcolor: 'error.lighter',
                    }
                  }}
                >
                  <Iconify icon="solar:trash-bin-trash-bold" />
                </IconButton>
              )}
            </Box>
            {imagePreview && (
              <Box
                component="img"
                src={imagePreview}
                alt="Preview"
                sx={{
                  maxWidth: '100%',
                  maxHeight: 200,
                  borderRadius: 1.5,
                  border: '1px solid',
                  borderColor: 'divider',
                  objectFit: 'contain',
                }}
              />
            )}
          </Box>
        )}

        {question.type === 'multiple_choice' && (
          <OptionEditor
            options={question.options || [{ text: '', is_correct: false }, { text: '', is_correct: false }]}
            onChange={(opts) => handleFieldChange('options', opts)}
          />
        )}
      </CardContent>
    </Card>
  );
}
