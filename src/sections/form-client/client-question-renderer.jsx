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
    <Box sx={{ mb: 3 }}>
      {question.image_url && (
        <CardMedia
          component="img"
          image={question.image_url}
          alt="تصویر سوال"
          sx={{ borderRadius: 2, mb: 2, maxHeight: 300, objectFit: 'contain' }}
        />
      )}

      {question.type !== 'static_text' && (
        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
          {index + 1}. {question.text}
        </Typography>
      )}

      {question.type === 'short_answer' && (
        <TextField
          fullWidth
          placeholder="پاسخ کوتاه..."
          value={answer?.value || ''}
          onChange={(e) => onAnswerChange({ question_id: question.id, value: e.target.value })}
        />
      )}

      {question.type === 'long_answer' && (
        <TextField
          fullWidth
          multiline
          rows={4}
          placeholder="پاسخ بلند..."
          value={answer?.value || ''}
          onChange={(e) => onAnswerChange({ question_id: question.id, value: e.target.value })}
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
          {(question.options || []).map((opt) => (
            <FormControlLabel
              key={opt.id}
              value={opt.id}
              control={<Radio />}
              label={opt.text}
              sx={{ mb: 0.5 }}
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
