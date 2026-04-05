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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">فرم‌ها</Typography>
        <Button
          variant="contained"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={() => router.push(paths.dashboard.forms.new)}
        >
          فرم جدید
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
          <CircularProgress />
        </Box>
      ) : forms.length === 0 ? (
        <Card sx={{ p: 5, textAlign: 'center' }}>
          <Typography color="text.secondary">هنوز فرمی ساخته نشده</Typography>
        </Card>
      ) : (
        <Card>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>عنوان</TableCell>
                  <TableCell>تاریخ ساخت</TableCell>
                  <TableCell align="left">عملیات</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {forms.map((form) => (
                  <TableRow key={form.id} hover>
                    <TableCell
                      sx={{ cursor: 'pointer' }}
                      onClick={() => router.push(paths.dashboard.forms.edit(form.id))}
                    >
                      {form.title}
                    </TableCell>
                    <TableCell>{fDateTime(form.created_at)}</TableCell>
                    <TableCell align="left">
                      <IconButton
                        onClick={() => router.push(paths.dashboard.forms.edit(form.id))}
                        title="ویرایش"
                      >
                        <Iconify icon="solar:pen-bold" />
                      </IconButton>
                      <IconButton
                        onClick={() => router.push(paths.dashboard.forms.responses(form.id))}
                        title="پاسخ‌ها"
                      >
                        <Iconify icon="solar:list-bold" />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => setDeleteId(form.id)}
                        title="حذف"
                      >
                        <Iconify icon="solar:trash-bin-trash-bold" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}

      <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
        <DialogTitle>حذف فرم</DialogTitle>
        <DialogContent>آیا از حذف این فرم مطمئن هستید؟</DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>انصراف</Button>
          <Button color="error" variant="contained" onClick={handleDelete}>
            حذف
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardContent>
  );
}
