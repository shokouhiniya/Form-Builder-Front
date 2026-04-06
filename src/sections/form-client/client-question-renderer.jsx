'use client';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import CardMedia from '@mui/material/CardMedia';

import { isPrizeQuestion, PrizeOptions } from './prize-options';

export function ClientQuestionRenderer({ question, index, totalQuestions, answer, onAnswerChange }) {
  const isLast = index === totalQuestions - 1;
  const prize = isPrizeQuestion(question, isLast);

  return (
    <Box>
      {question.image_url && (
        <CardMedia
          component="img"
          image={question.image_url}
          alt="تصویر سوال"
          sx={{ borderRadius: 1, mb: 2, maxHeight: 300, objectFit: 'contain' }}
        />
      )}

      {question.type !== 'static_text' && (
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: '#2C3E50' }}>
          {question.text}
        </Typography>
      )}

      {question.type === 'short_answer' && (
        <TextField
          fullWidth
          placeholder="پاسخت رو اینجا بنویس..."
          value={answer?.value || ''}
          onChange={(e) => onAnswerChange({ question_id: question.id, value: e.target.value })}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 3,
              bgcolor: '#FFF9F0',
              '& fieldset': {
                borderColor: '#FFE5E5',
                borderWidth: 2,
              },
              '&:hover fieldset': {
                borderColor: '#FFD6A5',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#FF9A8B',
              },
            },
          }}
        />
      )}

      {question.type === 'long_answer' && (
        <TextField
          fullWidth
          multiline
          rows={4}
          placeholder="پاسخ کاملت رو اینجا بنویس..."
          value={answer?.value || ''}
          onChange={(e) => onAnswerChange({ question_id: question.id, value: e.target.value })}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 3,
              bgcolor: '#FFF9F0',
              '& fieldset': {
                borderColor: '#FFE5E5',
                borderWidth: 2,
              },
              '&:hover fieldset': {
                borderColor: '#FFD6A5',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#FF9A8B',
              },
            },
          }}
        />
      )}

      {question.type === 'multiple_choice' && !prize && (
        <RadioGroup
          value={answer?.selected_option_id || ''}
          onChange={(e) =>
            onAnswerChange({
              question_id: question.id,
              selected_option_id: Number(e.target.value),
            })
          }
        >
          {(question.options || []).map((opt, idx) => (
            <FormControlLabel
              key={opt.id}
              value={opt.id}
              control={<Radio />}
              label={opt.text}
              sx={{
                mb: 1.5,
                p: 2,
                borderRadius: 3,
                border: '2px solid',
                borderColor: answer?.selected_option_id === opt.id ? '#FF9A8B' : '#FFE5E5',
                bgcolor: answer?.selected_option_id === opt.id ? '#FFF4E6' : 'white',
                transition: 'all 0.3s',
                '&:hover': {
                  borderColor: '#FFD6A5',
                  bgcolor: '#FFF9F0',
                  transform: 'translateX(-4px)',
                },
                '& .MuiFormControlLabel-label': {
                  fontWeight: answer?.selected_option_id === opt.id ? 600 : 400,
                  color: '#2C3E50',
                },
              }}
            />
          ))}
        </RadioGroup>
      )}

      {question.type === 'multiple_choice' && prize && (
        <PrizeOptions
          options={question.options || []}
          selectedId={answer?.selected_option_id}
          onSelect={(optId) =>
            onAnswerChange({
              question_id: question.id,
              selected_option_id: optId,
            })
          }
        />
      )}

      {question.type === 'image' && !question.image_url && (
        <Typography color="text.secondary">تصویری تنظیم نشده</Typography>
      )}

      {question.type === 'static_text' && (
        <Typography variant="body1" sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
          {question.text}
        </Typography>
      )}
    </Box>
  );
}
