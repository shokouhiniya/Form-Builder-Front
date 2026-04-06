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
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Collapse from '@mui/material/Collapse';

import { Iconify } from 'src/components/iconify';
import { getForm, submitResponse } from 'src/api/forms';
import { ClientQuestionRenderer } from './client-question-renderer';

export function FormClientView({ formId }) {
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [participantName, setParticipantName] = useState('');
  const [answers, setAnswers] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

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

  const handleNextQuestion = () => {
    const questions = (form.questions || []).sort((a, b) => a.order - b.order);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleSubmit = async () => {
    if (!participantName.trim()) {
      toast.error('لطفاً نام خود را وارد کنید');
      return;
    }
    
    const questions = (form.questions || []).sort((a, b) => a.order - b.order);
    const answerableQuestions = questions.filter(q => !['image', 'static_text'].includes(q.type));
    
    if (answerableQuestions.length > 0 && Object.keys(answers).length === 0) {
      toast.error('لطفاً حداقل یک سوال را پاسخ دهید');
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
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: '#FFF9F0',
        }}
      >
        <CircularProgress size={60} sx={{ color: '#FF9A8B' }} />
      </Box>
    );
  }

  if (!form) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: '#FFF9F0',
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 6,
            textAlign: 'center',
            maxWidth: 400,
            borderRadius: 4,
            bgcolor: 'white',
            border: '2px solid #FFE5E5',
          }}
        >
          <Typography variant="h2" sx={{ mb: 2, fontSize: 64 }}>
            😕
          </Typography>
          <Typography variant="h5" sx={{ color: '#2C3E50', fontWeight: 700 }}>
            فرم پیدا نشد
          </Typography>
        </Paper>
      </Box>
    );
  }

  if (submitted) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: '#FFF9F0',
          py: 4,
        }}
      >
        <Container maxWidth="sm">
          <Paper
            elevation={0}
            sx={{
              textAlign: 'center',
              p: 6,
              borderRadius: 4,
              bgcolor: 'white',
              border: '3px solid #C9F4AA',
            }}
          >
            <Typography variant="h1" sx={{ mb: 3, fontSize: 80 }}>
              🎉
            </Typography>
            <Typography variant="h4" sx={{ mb: 2, fontWeight: 800, color: '#2C3E50' }}>
              {form.thank_you_message || 'عالی بود! ممنون از شرکت تو'}
            </Typography>
            <Typography variant="body1" sx={{ color: '#7F8C8D', fontSize: '1.1rem', mb: 4 }}>
              پاسخ‌هات با موفقیت ثبت شد ✅
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => window.location.href = '/'}
              startIcon={<Iconify icon="solar:home-bold" />}
              sx={{
                py: 1.5,
                px: 4,
                fontSize: '1.1rem',
                fontWeight: 700,
                borderRadius: 3,
                bgcolor: '#A8D8EA',
                color: '#2C3E50',
                boxShadow: '0 4px 12px rgba(168, 216, 234, 0.4)',
                '&:hover': {
                  bgcolor: '#8BC6DB',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 16px rgba(168, 216, 234, 0.6)',
                },
                transition: 'all 0.3s',
              }}
            >
              بازگشت به صفحه اول
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  const questions = (form.questions || []).sort((a, b) => a.order - b.order);
  const progress = questions.length > 0 ? (((currentQuestionIndex + 1) / questions.length) * 100) : 0;
  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  
  // Questions that don't require an answer
  const nonAnswerableTypes = ['image', 'static_text'];
  const currentQuestionRequiresAnswer = currentQuestion && !nonAnswerableTypes.includes(currentQuestion.type);
  const hasAnsweredCurrent = currentQuestion && answers[currentQuestion.id];
  const canProceed = !currentQuestionRequiresAnswer || hasAnsweredCurrent;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#FFF9F0', py: 4 }}>
      <Container maxWidth="md">
        {/* Header Card */}
        <Paper
          elevation={0}
          sx={{
            mb: 3,
            borderRadius: 4,
            overflow: 'hidden',
            bgcolor: 'white',
            border: '2px solid #B4E4FF',
          }}
        >
          <Box
            sx={{
              bgcolor: '#B4E4FF',
              p: 4,
              textAlign: 'center',
            }}
          >
            <Box
              component="img"
              src="/logo.png"
              alt="Logo"
              sx={{
                width: 80,
                height: 80,
                objectFit: 'contain',
                mx: 'auto',
                mb: 2,
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))',
              }}
            />
            <Typography variant="h3" sx={{ mb: 1, fontWeight: 800, color: '#2C3E50' }}>
              {form.title}
            </Typography>
            {form.welcome_description && (
              <Typography variant="h6" sx={{ color: '#34495E', fontWeight: 500 }}>
                {form.welcome_description}
              </Typography>
            )}
          </Box>

          {/* Progress */}
          <Box sx={{ p: 3, bgcolor: 'white' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="body1" sx={{ fontWeight: 600, color: '#2C3E50' }}>
                  پیشرفت تو
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#FF9A8B' }}>
                  {Math.round(progress)}%
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: '#7F8C8D' }}>
                {currentQuestionIndex + 1} از {questions.length} سوال
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 12,
                borderRadius: 6,
                bgcolor: '#FFE5E5',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 6,
                  bgcolor: '#FF9A8B',
                },
              }}
            />
          </Box>

          <CardContent sx={{ p: 3, bgcolor: 'white' }}>
            <TextField
              fullWidth
              label="اسم تو چیه؟ 😊"
              value={participantName}
              onChange={(e) => setParticipantName(e.target.value)}
              required
              InputLabelProps={{ sx: { right: 28, left: 'auto', transformOrigin: 'right' } }}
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
          </CardContent>
        </Paper>

        {/* Previous Answered Questions (Collapsed) */}
        {questions.slice(0, currentQuestionIndex).map((q, index) => (
          <Paper
            key={q.id}
            elevation={0}
            sx={{
              mb: 2,
              borderRadius: 3,
              overflow: 'hidden',
              bgcolor: 'white',
              border: '2px solid #E8F5E9',
              opacity: 0.7,
            }}
          >
            <Box
              sx={{
                bgcolor: '#E8F5E9',
                px: 3,
                py: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1.5,
                    bgcolor: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    color: '#2C3E50',
                  }}
                >
                  {index + 1}
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 600, color: '#2C3E50' }}>
                  {q.text}
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: '#4CAF50', fontWeight: 600 }}>
                ✓ پاسخ داده شد
              </Typography>
            </Box>
          </Paper>
        ))}

        {/* Current Question */}
        {currentQuestion && (
          <Paper
            elevation={0}
            sx={{
              mb: 3,
              borderRadius: 4,
              overflow: 'hidden',
              bgcolor: 'white',
              border: '3px solid',
              borderColor: ['#B4E4FF', '#C9F4AA', '#FFD6A5', '#FFCACC', '#E5D4FF'][currentQuestionIndex % 5],
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            }}
          >
            <Box
              sx={{
                bgcolor: ['#B4E4FF', '#C9F4AA', '#FFD6A5', '#FFCACC', '#E5D4FF'][currentQuestionIndex % 5],
                px: 3,
                py: 2.5,
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    bgcolor: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '1.3rem',
                    color: '#2C3E50',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  }}
                >
                  {currentQuestionIndex + 1}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#2C3E50' }}>
                  سوال {currentQuestionIndex + 1} از {questions.length}
                </Typography>
              </Stack>
            </Box>
            <CardContent sx={{ p: 4 }}>
              <ClientQuestionRenderer
                question={currentQuestion}
                index={currentQuestionIndex}
                totalQuestions={questions.length}
                answer={answers[currentQuestion.id]}
                onAnswerChange={handleAnswerChange}
              />
              
              {/* Next/Submit Button */}
              <Box sx={{ mt: 4 }}>
                {isLastQuestion ? (
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    onClick={handleSubmit}
                    disabled={submitting || !participantName.trim()}
                    sx={{
                      py: 2,
                      fontSize: '1.2rem',
                      fontWeight: 800,
                      borderRadius: 3,
                      bgcolor: '#A8D8EA',
                      color: '#2C3E50',
                      boxShadow: '0 4px 12px rgba(168, 216, 234, 0.4)',
                      '&:hover': {
                        bgcolor: '#8BC6DB',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 6px 16px rgba(168, 216, 234, 0.6)',
                      },
                      '&:disabled': {
                        bgcolor: '#E0E0E0',
                        color: '#9E9E9E',
                      },
                      transition: 'all 0.3s',
                    }}
                  >
                    {submitting ? <CircularProgress size={28} sx={{ color: '#2C3E50' }} /> : '✅ ثبت پاسخ‌ها'}
                  </Button>
                ) : (
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    onClick={handleNextQuestion}
                    disabled={!canProceed}
                    endIcon={<Iconify icon="solar:arrow-left-bold" />}
                    sx={{
                      py: 2,
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      borderRadius: 3,
                      bgcolor: canProceed ? '#A8D8EA' : '#E0E0E0',
                      color: '#2C3E50',
                      boxShadow: canProceed ? '0 4px 12px rgba(168, 216, 234, 0.4)' : 'none',
                      '&:hover': {
                        bgcolor: canProceed ? '#8BC6DB' : '#E0E0E0',
                        transform: canProceed ? 'translateY(-2px)' : 'none',
                        boxShadow: canProceed ? '0 6px 16px rgba(168, 216, 234, 0.6)' : 'none',
                      },
                      transition: 'all 0.3s',
                    }}
                  >
                    سوال بعدی
                  </Button>
                )}
              </Box>
            </CardContent>
          </Paper>
        )}
      </Container>
    </Box>
  );
}
