'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';

import { Iconify } from 'src/components/iconify';
import { DashboardContent } from 'src/layouts/dashboard';
import { paths } from 'src/routes/paths';
import { getForm, createForm, updateForm, addQuestion, deleteQuestion, updateQuestion, reorderQuestions } from 'src/api/forms';

import { QuestionCard } from './question-card';
import { QuestionTypeSelector } from './question-type-selector';

export function FormBuilderView({ formId }) {
  const router = useRouter();
  const isEdit = !!formId;

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState('');
  const [welcomeDesc, setWelcomeDesc] = useState('');
  const [thankYouMsg, setThankYouMsg] = useState('');
  const [questions, setQuestions] = useState([]);

  const [menuAnchor, setMenuAnchor] = useState(null);

  const loadForm = useCallback(async () => {
    if (!formId) return;
    try {
      setLoading(true);
      const data = await getForm(formId);
      setTitle(data.title || '');
      setWelcomeDesc(data.welcome_description || '');
      setThankYouMsg(data.thank_you_message || '');
      setQuestions(
        (data.questions || [])
          .sort((a, b) => a.order - b.order)
          .map((q) => ({ ...q, _saved: true }))
      );
    } catch (err) {
      toast.error('خطا در بارگذاری فرم');
    } finally {
      setLoading(false);
    }
  }, [formId]);

  useEffect(() => {
    loadForm();
  }, [loadForm]);

  const handleAddQuestion = (type) => {
    const newQ = {
      type,
      text: '',
      image_url: '',
      options: type === 'multiple_choice' ? [{ text: '' }, { text: '' }] : [],
      _saved: false,
      _tempId: Date.now(),
    };
    setQuestions((prev) => [...prev, newQ]);
  };

  const handleQuestionChange = (index, updated) => {
    setQuestions((prev) => prev.map((q, i) => (i === index ? updated : q)));
  };

  const handleRemoveQuestion = (index) => {
    const q = questions[index];
    setQuestions((prev) => prev.filter((_, i) => i !== index));
    if (q._saved && q.id) {
      deleteQuestion(q.id).catch(() => toast.error('خطا در حذف سوال'));
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      toast.error('عنوان فرم الزامی است');
      return;
    }
    try {
      setSaving(true);
      let savedFormId = formId;

      if (isEdit) {
        await updateForm(formId, {
          title,
          welcome_description: welcomeDesc,
          thank_you_message: thankYouMsg,
        });
      } else {
        const created = await createForm({
          title,
          welcome_description: welcomeDesc,
          thank_you_message: thankYouMsg,
        });
        savedFormId = created.id;
      }

      // Save questions
      for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        const qData = {
          type: q.type,
          text: q.text,
          image_url: q.image_url || null,
          options: q.type === 'multiple_choice' ? q.options : undefined,
        };

        if (q._saved && q.id) {
          await updateQuestion(q.id, qData);
        } else if (!q._saved) {
          await addQuestion(savedFormId, qData);
        }
      }

      // Reorder if editing
      if (isEdit && questions.filter((q) => q.id).length > 0) {
        const ids = questions.filter((q) => q.id).map((q) => q.id);
        if (ids.length > 0) {
          await reorderQuestions(savedFormId, ids);
        }
      }

      toast.success(isEdit ? 'فرم ذخیره شد' : 'فرم ساخته شد');
      router.push(paths.dashboard.forms.root);
    } catch (err) {
      toast.error('خطا در ذخیره فرم');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <DashboardContent maxWidth="md">
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
          <CircularProgress />
        </Box>
      </DashboardContent>
    );
  }

  return (
    <DashboardContent maxWidth="md">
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
          <Stack direction="row" alignItems="center" spacing={2}>
            <IconButton
              onClick={() => router.push(paths.dashboard.forms.root)}
              sx={{
                bgcolor: 'action.hover',
                '&:hover': {
                  bgcolor: 'action.selected',
                }
              }}
            >
              <Iconify icon="solar:arrow-right-bold" />
            </IconButton>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {isEdit ? 'ویرایش فرم' : 'ساخت فرم جدید'}
            </Typography>
          </Stack>
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={saving}
            startIcon={saving ? <CircularProgress size={20} /> : <Iconify icon="solar:check-circle-bold" />}
            sx={{ px: 3, fontWeight: 600 }}
          >
            {saving ? 'در حال ذخیره...' : 'ذخیره فرم'}
          </Button>
        </Stack>
      </Paper>

      <Card sx={{ mb: 3, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            اطلاعات اصلی فرم
          </Typography>
          <TextField
            fullWidth
            label="عنوان فرم"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="مثال: کوییز ریاضی پایه هفتم"
            InputLabelProps={{ sx: { right: 28, left: 'auto', transformOrigin: 'right' } }}
          />
          <TextField
            fullWidth
            label="توضیحات خوش‌آمدگویی"
            multiline
            rows={3}
            value={welcomeDesc}
            onChange={(e) => setWelcomeDesc(e.target.value)}
            placeholder="پیامی که در ابتدای فرم نمایش داده می‌شود"
            InputLabelProps={{ sx: { right: 28, left: 'auto', transformOrigin: 'right' } }}
          />
          <TextField
            fullWidth
            label="پیام تشکر نهایی"
            multiline
            rows={2}
            value={thankYouMsg}
            onChange={(e) => setThankYouMsg(e.target.value)}
            placeholder="پیامی که بعد از ثبت فرم نمایش داده می‌شود"
            InputLabelProps={{ sx: { right: 28, left: 'auto', transformOrigin: 'right' } }}
          />
        </CardContent>
      </Card>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          سوالات ({questions.length})
        </Typography>
      </Box>

      {questions.map((q, index) => (
        <QuestionCard
          key={q.id || q._tempId}
          question={q}
          index={index}
          onChange={(updated) => handleQuestionChange(index, updated)}
          onRemove={() => handleRemoveQuestion(index)}
        />
      ))}

      <Button
        variant="outlined"
        size="large"
        startIcon={<Iconify icon="mingcute:add-line" />}
        onClick={(e) => setMenuAnchor(e.currentTarget)}
        sx={{
          mt: 2,
          py: 1.5,
          fontWeight: 600,
          borderStyle: 'dashed',
          borderWidth: 2,
        }}
        fullWidth
      >
        افزودن سوال جدید
      </Button>

      <QuestionTypeSelector
        anchorEl={menuAnchor}
        open={!!menuAnchor}
        onClose={() => setMenuAnchor(null)}
        onSelect={handleAddQuestion}
      />
    </DashboardContent>
  );
}
