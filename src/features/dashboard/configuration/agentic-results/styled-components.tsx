import { Box } from '@mui/material';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';

// Smooth fade-in animation
const fadeIn = keyframes`
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`;

export const AiIcon = styled(Box)({
    background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
    borderRadius: '.75rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#7A3FF2',
    width: '3rem',
    height: '3rem',
    boxShadow: '0 2px 8px rgba(122, 63, 242, 0.1)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
        transform: 'scale(1.05)',
        boxShadow: '0 4px 12px rgba(122, 63, 242, 0.2)',
    },
});

export const MetricsGrid = styled(Box)({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 20,
    '@media (max-width: 768px)': {
        gridTemplateColumns: '1fr',
        gap: 16,
    },
});

export const MetricCard = styled(Box)({
    background: '#ffffff',
    borderRadius: 12,
    padding: '16px 18px',
    minWidth: '160px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    transition: 'all 0.2s ease',
    animation: `${fadeIn} 0.5s ease-out`,
    '&:hover': {
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    },
});

export const ExpandedTextBox = styled(Box)({
    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
    border: '1px solid #e2e8f0',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    maxHeight: 300,
    overflow: 'auto',
    fontSize: 13,
    fontFamily: 'monospace',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    lineHeight: 1.6,
    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)',
    transition: 'all 0.2s ease',
    '&::-webkit-scrollbar': {
        width: '8px',
    },
    '&::-webkit-scrollbar-track': {
        background: '#f1f5f9',
        borderRadius: '4px',
    },
    '&::-webkit-scrollbar-thumb': {
        background: '#cbd5e1',
        borderRadius: '4px',
        '&:hover': {
            background: '#94a3b8',
        },
    },
});

export const TrustBadge = styled(Box)<{ color: string }>(({ color }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    border: `2px solid ${color}`,
    borderRadius: 16,
    padding: '12px 20px',
    color: color,
    minWidth: 80,
    background: `linear-gradient(135deg, ${color}08 0%, ${color}15 100%)`,
    boxShadow: `0 4px 12px ${color}30, 0 0 0 1px ${color}10`,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        width: '200%',
        height: '200%',
        background: `radial-gradient(circle, ${color}20 0%, transparent 70%)`,
        opacity: 0,
        transition: 'opacity 0.3s ease',
    },
    '&:hover': {
        transform: 'scale(1.05)',
        boxShadow: `0 8px 20px ${color}40, 0 0 0 2px ${color}20`,
        '&::before': {
            opacity: 1,
        },
    },
}));

// New premium card component for general use
export const PremiumCard = styled(Box)({
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
    borderRadius: 16,
    padding: 24,
    border: '1px solid rgba(122, 63, 242, 0.1)',
    boxShadow: '0 8px 16px -4px rgba(0, 0, 0, 0.08), 0 4px 8px -2px rgba(0, 0, 0, 0.04)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
        boxShadow: '0 12px 24px -4px rgba(122, 63, 242, 0.12), 0 8px 16px -4px rgba(0, 0, 0, 0.08)',
        borderColor: 'rgba(122, 63, 242, 0.2)',
    },
});

