import { Box, styled } from '@mui/material';

export const AiIconForm = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'active',
})<{ active: boolean }>(({ active }) => ({
  background: active ? '#ccfbf1' : '#f1f5f9',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: active ? '#0d9488' : '#64748b',
  width: '40px',
  height: '40px',
  margin: '0 auto 8px',
}));
export const SelectCard = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'active',
})<{ active: boolean }>(({ active }) => ({
  border: '1px solid',
  borderColor: active ? '#0d9488' : '#e2e8f0',
  borderRadius: '12px',
  padding: '16px',
  cursor: 'pointer',
  textAlign: 'center',
  background: active ? '#ecfdf5' : '#fff',
  transition: 'all 0.2s ease',
  position: 'relative',
  '&:hover': {
    borderColor: '#0d9488',
  },
}));
