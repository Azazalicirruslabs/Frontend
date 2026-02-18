/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Typography } from '@mui/material';
import { AppButton } from '@/components/ui/button/app-button';
import { AppCard } from '@/components/ui/card/app-card';
import { Icon } from '@iconify/react';
import { useRouter } from 'next/navigation';

interface NotEvaluatedProps {
    section: string;
    discoverId: string;
}

export const NotEvaluated = ({ section, discoverId }: NotEvaluatedProps) => {
    const router = useRouter();

    return (
        <AppCard sx={{ textAlign: 'center', py: 6 }}>
            <Icon icon="mdi:information-outline" style={{ fontSize: 48, color: '#94a3b8' }} />
            <Typography variant="h6" color="text.secondary" mt={2}>
                {section} Not Evaluated
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>
                This section has not been evaluated yet. Go to the configuration page to run it.
            </Typography>
            <AppButton
                title={`Run ${section} Evaluation`}
                onClick={() => router.push(`/dashboard/assess/configuration/${discoverId}?reeval=true`)}
                customStyles={{ color: '#fff' }}
            />
        </AppCard>
    );
};
