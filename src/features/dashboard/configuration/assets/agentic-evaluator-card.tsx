/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
 
import { Box, Typography } from '@mui/material';
import { AppCard } from '@/components/ui/card/app-card';
import { AppButton } from '@/components/ui/button/app-button';
import { Icon } from '@iconify/react';
import { AiIcon, TitleBox, Footer } from './shared-styled-components';
 
interface AgenticEvaluatorCardProps {
    analyzer: {
        id: string;
        title: string;
        description: string;
        icon: string;
        section: string;
    };
    isConfigured: boolean;
    canConfigure: boolean;
    isEnabled: boolean;
    hasResults: boolean;
    onConfigure: () => void;
    onUnconfigure: () => void;
}
 
export function AgenticEvaluatorCard({
    analyzer,
    isConfigured,
    canConfigure,
    isEnabled,
    hasResults,
    onConfigure,
    onUnconfigure,
}: AgenticEvaluatorCardProps) {
    return (
        <AppCard
            sx={{
                position: 'relative',
                cursor: 'pointer',
                '&:hover': {
                    boxShadow: '0 3px 12px rgba(0,0,0,0.2)',
                },
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    mb: '16px',
                }}
            >
                <Box sx={{ display: 'flex', gap: '12px' }}>
                    <AiIcon>
                        <Icon icon={analyzer.icon} width="24" height="24" />
                    </AiIcon>
                    <TitleBox>
                        <Typography component="h3" textTransform="capitalize">
                            {analyzer.title}
                        </Typography>
                        <Typography component="span">
                            {analyzer.description}
                        </Typography>
                    </TitleBox>
                </Box>
                {hasResults && (
                    <Icon
                        icon="duo-icons:check-circle"
                        width="24"
                        height="24"
                        color="#22C55E"
                    />
                )}
            </Box>

            {canConfigure ? (
                <Footer sx={{ gap: '10px', justifyContent: 'flex-end' }}>
                    <AppButton
                        title="Configure"
                        icon="hugeicons:setting-07"
                        onClick={onConfigure}
                        customStyles={{
                            background: 'transparent',
                            color: '#7A3FF2',
                            padding: '8px 18px',
                            border: '1px solid #7A3FF2',
                            '&:hover': {
                                color: '#7A3FF2',
                                border: '1px solid #7A3FF2',
                            },
                        }}
                    />
                    {isConfigured && (
                        <AppButton
                            title="Remove"
                            icon="mdi:delete-outline"
                            onClick={onUnconfigure}
                            customStyles={{
                                background: 'transparent',
                                color: '#ef4444',
                                padding: '8px 18px',
                                border: '1px solid #ef4444',
                                '&:hover': {
                                    color: '#ef4444',
                                    border: '1px solid #ef4444',
                                },
                            }}
                        />
                    )}
                </Footer>
            ) : (
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                    Upload a file to enable configuration
                </Typography>
            )}
        </AppCard>
    );
}