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
import IconButton from '@mui/material/IconButton';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import CircularProgress from '@mui/material/CircularProgress';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Tooltip from '@mui/material/Tooltip';

import { Iconify } from 'src/components/iconify';
import { DashboardContent } from 'src/layouts/dashboard';
import { paths } from 'src/routes/paths';
import { getForms, deleteForm } from 'src/api/forms';
import { fDateTime } from 'src/utils/format-time';

export function FormsListView() {
  const router = useRouter();
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);

  const loadForms = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getForms();
      setForms(data);
    } catch (err) {
      toast.error('خطا در دریافت فرم‌ها');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadForms();
  }, [loadForms]);

  const handleDelete = async () => {
    try {
      await deleteForm(deleteId);
      toast.success('فرم حذف شد');
      setDeleteId(null);
      loadForms();
    } catch (err) {
      toast.error('خطا در حذف فرم');
    }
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
              مدیریت فرم‌ها
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {forms.length} فرم ثبت شده
            </Typography>
          </Box>
          <Button
            variant="contained"
            size="large"
            startIcon={<Iconify icon="mingcute:add-line" />}
            onClick={() => router.push(paths.dashboard.forms.new)}
            sx={{
              px: 3,
              fontWeight: 600,
            }}
          >
            فرم جدید
          </Button>
        </Stack>
      </Paper>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : forms.length === 0 ? (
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
            هنوز فرمی ساخته نشده
          </Typography>
          <Typography variant="body2" color="text.disabled">
            برای شروع، یک فرم جدید بسازید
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
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell
                    align="right"
                    sx={{
                      bgcolor: 'grey.50',
                      fontWeight: 700,
                      fontSize: '0.875rem',
                    }}
                  >
                    عنوان فرم
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      bgcolor: 'grey.50',
                      fontWeight: 700,
                      fontSize: '0.875rem',
                    }}
                  >
                    تعداد سوالات
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      bgcolor: 'grey.50',
                      fontWeight: 700,
                      fontSize: '0.875rem',
                    }}
                  >
                    تاریخ ساخت
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      bgcolor: 'grey.50',
                      fontWeight: 700,
                      fontSize: '0.875rem',
                    }}
                  >
                    عملیات
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {forms.map((form) => (
                  <TableRow
                    key={form.id}
                    hover
                    sx={{
                      '&:hover': {
                        bgcolor: 'action.hover',
                      },
                    }}
                  >
                    <TableCell
                      align="right"
                      sx={{
                        cursor: 'pointer',
                        fontWeight: 600,
                      }}
                      onClick={() => router.push(paths.dashboard.forms.edit(form.id))}
                    >
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Iconify icon="solar:document-text-bold" width={20} />
                        <Typography variant="body2" fontWeight={600}>
                          {form.title}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell align="right">
                      <Chip
                        label={`${form.questions?.length || 0} سوال`}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          bgcolor: 'primary.lighter',
                          color: 'primary.main',
                        }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" color="text.secondary">
                        {fDateTime(form.created_at)}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={0.5}>
                        <Tooltip title="ویرایش فرم" placement="top">
                          <IconButton
                            size="small"
                            onClick={() => router.push(paths.dashboard.forms.edit(form.id))}
                            sx={{
                              color: 'primary.main',
                              '&:hover': {
                                bgcolor: 'primary.lighter',
                              },
                            }}
                          >
                            <Iconify icon="solar:pen-bold" width={20} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="مشاهده پاسخ‌ها" placement="top">
                          <IconButton
                            size="small"
                            onClick={() => router.push(paths.dashboard.forms.responses(form.id))}
                            sx={{
                              color: 'success.main',
                              '&:hover': {
                                bgcolor: 'success.lighter',
                              },
                            }}
                          >
                            <Iconify icon="solar:clipboard-list-bold" width={20} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="حذف فرم" placement="top">
                          <IconButton
                            size="small"
                            onClick={() => setDeleteId(form.id)}
                            sx={{
                              color: 'error.main',
                              '&:hover': {
                                bgcolor: 'error.lighter',
                              },
                            }}
                          >
                            <Iconify icon="solar:trash-bin-trash-bold" width={20} />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}

      {/* Delete Dialog */}
      <Dialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 700 }}>حذف فرم</DialogTitle>
        <DialogContent>
          <Typography>آیا از حذف این فرم مطمئن هستید؟</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            این عملیات قابل بازگشت نیست.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={() => setDeleteId(null)} variant="outlined">
            انصراف
          </Button>
          <Button color="error" variant="contained" onClick={handleDelete}>
            حذف
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardContent>
  );
}
