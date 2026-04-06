'use client';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import { alpha } from '@mui/material/styles';

import { Iconify } from 'src/components/iconify';

const QUESTION_TYPES = [
  { value: 'short_answer', label: 'متن کوتاه', icon: 'solar:text-field-bold', color: '#637381' },
  { value: 'long_answer', label: 'متن بلند', icon: 'solar:document-text-bold', color: '#637381' },
  { value: 'multiple_choice', label: 'چندگزینه‌ای', icon: 'solar:checklist-bold', color: '#637381' },
  { value: 'image', label: 'تصویر', icon: 'solar:gallery-bold', color: '#637381' },
  { value: 'static_text', label: 'متن ثابت', icon: 'solar:text-bold', color: '#637381' },
];

export function QuestionTypeSelector({ anchorEl, open, onClose, onSelect }) {
  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      fullScreen={false}
      sx={{
        '& .MuiDialog-paper': {
          m: 2,
          maxHeight: 'calc(100% - 32px)',
        }
      }}
    >
      <DialogTitle sx={{ textAlign: 'center', direction: 'rtl', pb: 2, pt: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          انتخاب نوع سوال
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ pt: 2, pb: 3, px: { xs: 2, sm: 3 } }}>
        <Grid container spacing={{ xs: 1.5, sm: 2 }}>
          {QUESTION_TYPES.map((type) => (
            <Grid item xs={6} key={type.value}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: 'none',
                  height: '100%',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 2,
                    borderColor: 'primary.main',
                    bgcolor: 'primary.lighter',
                  },
                }}
                onClick={() => {
                  onSelect(type.value);
                  onClose();
                }}
              >
                <CardContent
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: { xs: 1, sm: 1.5 },
                    py: { xs: 2, sm: 3 },
                    px: { xs: 1, sm: 2 },
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 48, sm: 56 },
                      height: { xs: 48, sm: 56 },
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'grey.200',
                      color: 'text.primary',
                    }}
                  >
                    <Iconify icon={type.icon} width={{ xs: 24, sm: 28 }} />
                  </Box>
                  <Typography 
                    variant="subtitle2" 
                    textAlign="center" 
                    sx={{ 
                      fontWeight: 600,
                      fontSize: { xs: '0.813rem', sm: '0.875rem' },
                    }}
                  >
                    {type.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </DialogContent>
    </Dialog>
  );
}

export { QUESTION_TYPES };
