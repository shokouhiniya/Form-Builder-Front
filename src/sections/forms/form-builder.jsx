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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">{isEdit ? 'ویرایش فرم' : 'فرم جدید'}</Typography>
        <Button variant="contained" onClick={handleSave} disabled={saving}>
          {saving ? <CircularProgress size={20} /> : 'ذخیره'}
        </Button>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField fullWidth label="عنوان فرم" value={title} onChange={(e) => setTitle(e.target.value)} />
          <TextField fullWidth label="توضیحات خوش‌آمدگویی" multiline rows={3} value={welcomeDesc} onChange={(e) => setWelcomeDesc(e.target.value)} />
          <TextField fullWidth label="پیام تشکر نهایی" multiline rows={2} value={thankYouMsg} onChange={(e) => setThankYouMsg(e.target.value)} />
        </CardContent>
      </Card>

      <Divider sx={{ mb: 3 }} />

      <Typography variant="h6" sx={{ mb: 2 }}>سوالات</Typography>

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
        startIcon={<Iconify icon="mingcute:add-line" />}
        onClick={(e) => setMenuAnchor(e.currentTarget)}
        sx={{ mt: 1 }}
      >
        افزودن سوال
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
