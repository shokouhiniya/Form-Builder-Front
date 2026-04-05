'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';

import { getForm, submitResponse } from 'src/api/forms';
import { ClientQuestionRenderer } from './client-question-renderer';

export function FormClientView({ formId }) {
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [participantName, setParticipantName] = useState('');
  const [answers, setAnswers] = useState({});

  const loadForm = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getForm(formId);
      setForm(data);
    } catch (err) {
      toast.error('فرم پیدا نشد');
    } finally {
      setLoading(false);
    }
  }, [formId]);

  useEffect(() => {
    loadForm();
  }, [loadForm]);

  const handleAnswerChange = (answerData) => {
    setAnswers((prev) => ({
      ...prev,
      [answerData.question_id]: answerData,
    }));
  };

  const handleSubmit = async () => {
    if (!participantName.trim()) {
      toast.error('لطفاً نام خود را وارد کنید');
      return;
    }
    try {
      setSubmitting(true);
      await submitResponse(formId, {
        participant_name: participantName,
        answers: Object.values(answers),
      });
      setSubmitted(true);
    } catch (err) {
      toast.error('خطا در ثبت پاسخ');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="sm" sx={{ py: 5, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!form) {
    return (
      <Container maxWidth="sm" sx={{ py: 5, textAlign: 'center' }}>
        <Typography variant="h5">فرم پیدا نشد</Typography>
      </Container>
    );
  }

  if (submitted) {
    return (
      <Container maxWidth="sm" sx={{ py: 5 }}>
        <Card sx={{ textAlign: 'center', p: 5 }}>
          <Typography variant="h4" sx={{ mb: 2 }}>
            ✅
          </Typography>
          <Typography variant="h5" sx={{ mb: 2 }}>
            {form.thank_you_message || 'ممنون از شرکت شما!'}
          </Typography>
        </Card>
      </Container>
    );
  }

  const questions = (form.questions || []).sort((a, b) => a.order - b.order);

  return (
    <Container maxWidth="sm" sx={{ py: 4, direction: 'rtl' }}>
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ textAlign: 'center' }}>
          <Typography variant="h4" sx={{ mb: 1 }}>
            {form.title}
          </Typography>
          {form.welcome_description && (
            <Typography color="text.secondary">{form.welcome_description}</Typography>
          )}
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            label="نام شما"
            value={participantName}
            onChange={(e) => setParticipantName(e.target.value)}
            sx={{ mb: 3 }}
          />

          <Divider sx={{ mb: 3 }} />

          {questions.map((q, index) => (
            <ClientQuestionRenderer
              key={q.id}
              question={q}
              index={index}
              totalQuestions={questions.length}
              answer={answers[q.id]}
              onAnswerChange={handleAnswerChange}
            />
          ))}

          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSubmit}
            disabled={submitting}
            sx={{ mt: 2, py: 1.5, fontSize: '1.1rem' }}
          >
            {submitting ? <CircularProgress size={24} /> : 'ثبت پاسخ'}
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
}
