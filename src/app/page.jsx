'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { Iconify } from 'src/components/iconify';
import { getForms } from 'src/api/forms';

// ----------------------------------------------------------------------

const QUESTION_TYPE_ICONS = {
  short_answer: { icon: 'solar:text-field-bold', label: 'متن کوتاه', color: '#B4E4FF' },
  long_answer: { icon: 'solar:document-text-bold', label: 'متن بلند', color: '#C9F4AA' },
  multiple_choice: { icon: 'solar:checklist-bold', label: 'چندگزینه‌ای', color: '#FFD6A5' },
  image: { icon: 'solar:gallery-bold', label: 'تصویر', color: '#FFCACC' },
  static_text: { icon: 'solar:text-bold', label: 'متن ثابت', color: '#E5D4FF' },
};

const CARD_COLORS = ['#FFF4E6', '#E8F5E9', '#E3F2FD', '#FCE4EC', '#F3E5F5'];

export default function Page() {
  const router = useRouter();
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadForms = async () => {
      try {
        const data = await getForms();
        setForms(data);
      } catch (err) {
        toast.error('خطا در بارگذاری کوییزها');
      } finally {
        setLoading(false);
      }
    };
    loadForms();
  }, []);

  const handleFormClick = (formId) => {
    router.push(`/form/${formId}`);
  };

  const handleLoginClick = () => {
    router.push(paths.auth.jwt.signIn);
  };

  const getQuestionTypeStats = (questions) => {
    const stats = {};
    questions?.forEach((q) => {
      stats[q.type] = (stats[q.type] || 0) + 1;
    });
    return stats;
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

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#FFF9F0', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 4,
            bgcolor: 'white',
            border: '2px solid #FFE5E5',
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Button
              variant="contained"
              size="large"
              startIcon={<Iconify icon="solar:login-3-bold" />}
              onClick={handleLoginClick}
              sx={{
                bgcolor: '#A8D8EA',
                color: '#2C3E50',
                fontWeight: 600,
                px: 3,
                borderRadius: 3,
                '&:hover': {
                  bgcolor: '#8BC6DB',
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.3s',
                boxShadow: '0 4px 12px rgba(168, 216, 234, 0.4)',
              }}
            >
              ورود ادمین
            </Button>

            <Stack direction="row" alignItems="center" spacing={2}>
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="h3" sx={{ fontWeight: 800, color: '#2C3E50', mb: 0.5 }}>
                  کوییزهای من 🎯
                </Typography>
                <Typography variant="body1" sx={{ color: '#7F8C8D', fontWeight: 500 }}>
                  {forms.length} کوییز آماده شده
                </Typography>
              </Box>
              <Box
                component="img"
                src="/logo.png"
                alt="Logo"
                sx={{
                  width: 64,
                  height: 64,
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))',
                }}
              />
            </Stack>
          </Stack>
        </Paper>

        {/* Forms Grid */}
        {forms.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              p: 8,
              textAlign: 'center',
              borderRadius: 4,
              bgcolor: 'white',
              border: '2px dashed #FFE5E5',
            }}
          >
            <Typography variant="h2" sx={{ mb: 2, fontSize: 64 }}>
              📝
            </Typography>
            <Typography variant="h5" sx={{ color: '#7F8C8D', fontWeight: 600 }}>
              هنوز کوییزی نساختی!
            </Typography>
            <Typography variant="body1" sx={{ color: '#95A5A6', mt: 1 }}>
              وقتی کوییز بسازی، اینجا نمایش داده میشه
            </Typography>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {forms.map((form, idx) => {
              const questionStats = getQuestionTypeStats(form.questions);
              const totalQuestions = form.questions?.length || 0;
              const cardColor = CARD_COLORS[idx % CARD_COLORS.length];

              return (
                <Grid item xs={12} sm={6} md={4} key={form.id}>
                  <Card
                    sx={{
                      height: '100%',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                      borderRadius: 4,
                      border: '2px solid',
                      borderColor: cardColor,
                      bgcolor: 'white',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-8px) scale(1.02)',
                        boxShadow: `0 12px 24px ${cardColor}80`,
                      },
                    }}
                    onClick={() => handleFormClick(form.id)}
                  >
                    {/* Colored Header */}
                    <Box
                      sx={{
                        height: 8,
                        bgcolor: cardColor,
                      }}
                    />

                    <CardContent sx={{ p: 3 }}>
                      {/* Emoji Icon */}
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 3,
                          bgcolor: cardColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 2,
                          fontSize: 28,
                        }}
                      >
                        {['📚', '✏️', '🎨', '🌟', '🎯'][idx % 5]}
                      </Box>

                      {/* Title */}
                      <Typography
                        variant="h5"
                        sx={{
                          mb: 1.5,
                          fontWeight: 700,
                          color: '#2C3E50',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          minHeight: 64,
                        }}
                      >
                        {form.title}
                      </Typography>

                      {/* Description */}
                      {form.welcome_description && (
                        <Typography
                          variant="body2"
                          sx={{
                            mb: 2,
                            color: '#7F8C8D',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            minHeight: 40,
                          }}
                        >
                          {form.welcome_description}
                        </Typography>
                      )}

                      {/* Stats Badge */}
                      <Box
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 1,
                          px: 2,
                          py: 1,
                          borderRadius: 2,
                          bgcolor: cardColor,
                          mb: 2,
                        }}
                      >
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#2C3E50' }}>
                          {totalQuestions}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#2C3E50', fontWeight: 600 }}>
                          سوال
                        </Typography>
                      </Box>

                      {/* Question Types */}
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        {Object.entries(questionStats).map(([type, count]) => {
                          const typeInfo = QUESTION_TYPE_ICONS[type];
                          if (!typeInfo) return null;
                          return (
                            <Chip
                              key={type}
                              size="small"
                              icon={<Iconify icon={typeInfo.icon} width={14} />}
                              label={`${count} ${typeInfo.label}`}
                              sx={{
                                bgcolor: typeInfo.color,
                                color: '#2C3E50',
                                fontWeight: 600,
                                fontSize: '0.75rem',
                                '& .MuiChip-icon': {
                                  color: '#2C3E50',
                                },
                              }}
                            />
                          );
                        })}
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Container>
    </Box>
  );
}
