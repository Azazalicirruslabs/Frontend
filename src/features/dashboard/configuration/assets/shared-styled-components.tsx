import { Box } from '@mui/material';
import styled from '@emotion/styled';

/**
 * Shared styled components for configuration cards
 * Used by both ML Model and Agentic AI configurations
 */

export const AiIcon = styled(Box)({
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#ff66c6',
    color: 'white',
});

export const TitleBox = styled(Box)({
    flex: 1,
    '& h3': {
        fontSize: '16px',
        fontWeight: 600,
        color: '#1e293b',
        marginBottom: '4px',
    },
    '& span': {
        fontSize: '13px',
        color: '#64748b',
        lineHeight: '1.4',
    },
});

export const Footer = styled(Box)({
    display: 'flex',
    marginTop: '16px',
    paddingTop: '16px',
    borderTop: '1px solid #f1f5f9',
});
