'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';

import { Iconify } from 'src/components/iconify';
import { DashboardContent } from 'src/layouts/dashboard';
import { paths } from 'src/routes/paths';
import { getForm, getResponses } from 'src/api/forms';

export function ResponsesView({ formId }) {
  const router = useRouter();
  const [form, setForm] = useState(null);
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [formData, responsesData] = await Promise.all([
        getForm(formId),
        getResponses(formId),
      ]);
      setForm(formData);
      setResponses(responsesData);
    } catch (err) {
      toast.error('خطا در دریافت اطلاعات');
    } finally {
      setLoading(false);
    }
  }, [formId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <DashboardContent maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
          <CircularProgress />
        </Box>
      </DashboardContent>
    );
  }

  const questions = (form?.questions || []).sort((a, b) => a.order - b.order);

  const getAnswerText = (response, questionId) => {
    const answer = response.answers?.find((a) => a.questionId === questionId || a.question?.id === questionId);
    if (!answer) return '-';
    if (answer.selected_option) return answer.selected_option.text;
    return answer.value || '-';
  };

  return (
    <DashboardContent maxWidth="lg">
      {/* Header */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
              پاسخ‌های فرم
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {form?.title} • {responses.length} پاسخ
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<Iconify icon="solar:arrow-right-bold" />}
            onClick={() => router.push(paths.dashboard.forms.root)}
            sx={{ fontWeight: 600 }}
          >
            بازگشت
          </Button>
        </Stack>
      </Paper>

      {responses.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            p: 8,
            textAlign: 'center',
            borderRadius: 2,
            border: '2px dashed',
            borderColor: 'divider',
          }}
        >
          <Iconify
            icon="solar:inbox-line-bold"
            width={80}
            sx={{ color: 'text.disabled', mb: 2 }}
          />
          <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
            هنوز پاسخی ثبت نشده
          </Typography>
          <Typography variant="body2" color="text.disabled">
            پاسخ‌های ثبت شده در اینجا نمایش داده می‌شوند
          </Typography>
        </Paper>
      ) : (
        <Card
          elevation={0}
          sx={{
            borderRadius: 2,
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <TableContainer sx={{ overflow: 'auto' }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{
                      minWidth: 150,
                      bgcolor: 'grey.50',
                      fontWeight: 700,
                      fontSize: '0.875rem',
                    }}
                  >
                    نام شرکت‌کننده
                  </TableCell>
                  {questions.map((q) => (
                    <TableCell
                      key={q.id}
                      sx={{
                        minWidth: 200,
                        bgcolor: 'grey.50',
                        fontWeight: 700,
                        fontSize: '0.875rem',
                      }}
                    >
                      {q.text}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {responses.map((resp) => (
                  <TableRow
                    key={resp.id}
                    hover
                    sx={{
                      '&:hover': {
                        bgcolor: 'action.hover',
                      },
                    }}
                  >
                    <TableCell sx={{ fontWeight: 600 }}>
                      {resp.participant_name}
                    </TableCell>
                    {questions.map((q) => (
                      <TableCell key={q.id}>
                        <Typography variant="body2" color="text.secondary">
                          {getAnswerText(resp, q.id)}
                        </Typography>
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}
    </DashboardContent>
  );
}
