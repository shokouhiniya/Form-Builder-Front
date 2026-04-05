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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">پاسخ‌های: {form?.title}</Typography>
        <Button
          variant="outlined"
          startIcon={<Iconify icon="solar:arrow-right-bold" />}
          onClick={() => router.push(paths.dashboard.forms.root)}
        >
          بازگشت
        </Button>
      </Box>

      {responses.length === 0 ? (
        <Card sx={{ p: 5, textAlign: 'center' }}>
          <Typography color="text.secondary">هنوز پاسخی ثبت نشده</Typography>
        </Card>
      ) : (
        <Card>
          <TableContainer sx={{ overflow: 'auto' }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ minWidth: 120 }}>نام شرکت‌کننده</TableCell>
                  {questions.map((q) => (
                    <TableCell key={q.id} sx={{ minWidth: 150 }}>
                      {q.text}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {responses.map((resp) => (
                  <TableRow key={resp.id}>
                    <TableCell>{resp.participant_name}</TableCell>
                    {questions.map((q) => (
                      <TableCell key={q.id}>{getAnswerText(resp, q.id)}</TableCell>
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
