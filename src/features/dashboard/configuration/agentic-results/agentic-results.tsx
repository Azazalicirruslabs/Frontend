/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useCallback, useEffect, useState } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import { AppButton } from '@/components/ui/button/app-button';
import { AppCard } from '@/components/ui/card/app-card';
import { TabItem } from '@/components/ui/tabs/tabs';
import PageHeading from '@/components/ui/heading/heading';
import { Icon } from '@iconify/react';
import { useParams, useRouter } from 'next/navigation';
import {
    useGetDiscoverAssetsMutation,
    useGetAgenticResultsQuery,
} from '@/store/dashboard/discover-api-slice';
import { ModelLabel } from '@/components/ai-card/ai-card';
import { AiIcon, TrustBadge } from './styled-components';
import { getScoreColor } from './utils';
import { PerformanceTab } from './performance-tab';
import { QualityTab } from './quality-tab';
import { SafetyTab } from './safety-tab';
import { TracesTab } from './traces-tab';
import { NotEvaluated } from './not-evaluated';

const resultTabs: TabItem[] = [
    { label: 'Performance', value: 'performance', icon: 'mdi:speedometer' },
    { label: 'Quality', value: 'quality', icon: 'mdi:check-decagram' },
    { label: 'Safety', value: 'safety', icon: 'mdi:shield-check' },
    { label: 'Traces', value: 'traces', icon: 'mdi:format-list-bulleted' },
];

export const AgenticResults = () => {
    const params = useParams();
    const discoverId = params?.id as string;
    const router = useRouter();

    const [activeTab, setActiveTab] = useState('performance');

    // Fetch asset info
    const [getDiscoverAssets, { data: discoverDataList }] = useGetDiscoverAssetsMutation();

    // Fetch agentic results from DB
    const { data: results, isLoading, error } = useGetAgenticResultsQuery(discoverId);

    const fetchDiscoverAssets = useCallback(() => {
        getDiscoverAssets({ registration_id: discoverId });
    }, [discoverId, getDiscoverAssets]);

    useEffect(() => {
        fetchDiscoverAssets();
    }, [fetchDiscoverAssets]);

    const asset = discoverDataList?.data?.[0];
    const sectionsEvaluated = results?.sections_evaluated || [];

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error || !results) {
        return (
            <Box sx={{ textAlign: 'center', py: 10 }}>
                <Icon icon="mdi:alert-circle-outline" style={{ fontSize: 48, color: '#ef4444' }} />
                <Typography variant="h6" mt={2}>
                    No evaluation results found
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                    Run an evaluation from the configuration page first.
                </Typography>
                <AppButton
                    title="Go to Configuration"
                    onClick={() => router.push(`/dashboard/assess/configuration/${discoverId}?reeval=true`)}
                    customStyles={{ color: '#fff' }}
                />
            </Box>
        );
    }

    return (
        <Box sx={{ overflow: 'hidden', width: '100%' }}>
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mb: '24px',
                    '& .heading-box': {
                        mb: 0,
                    },
                }}
            >
                <PageHeading
                    title="Agentic Evaluation Results"
                    subtitle="View evaluation metrics across Performance, Quality, Safety, and Traces"
                />
                <AppButton
                    title="Back"
                    onClick={() => router.back()}
                    icon="mdi:arrow-left"
                    customStyles={{
                        background: 'transparent',
                        border: '1px solid #7A3FF2',
                        padding: '6px 18px',
                        color: '#7A3FF2',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        '&:hover': {
                            color: '#7A3FF2',
                            border: '1px solid #7A3FF2',
                        },
                    }}
                />
            </Box>

            {/* Asset Info Header */}
            {asset && (
                <AppCard
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        border: '1px solid rgba(122, 63, 242, 0.15)',
                        mb: '24px',
                        background: 'linear-gradient(135deg, #ffffff 0%, #fafbfc 100%)',
                        boxShadow: '0 4px 12px rgba(122, 63, 242, 0.08)',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                            boxShadow: '0 8px 20px rgba(122, 63, 242, 0.12)',
                            borderColor: 'rgba(122, 63, 242, 0.25)',
                        },
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <AiIcon>
                            <Icon icon="mdi:robot-outline" width="24" height="24" />
                        </AiIcon>
                        <Box>
                            <Typography fontWeight={600} fontSize={18} color="#1e293b">
                                {asset.asset_name}
                            </Typography>
                            <Typography fontSize={13} color="text.secondary" sx={{ mt: 0.5 }}>
                                {asset.version} {asset.framework && `• ${asset.framework}`}
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        {/* Trust Score Badge */}
                        {results.trust_score && (
                            <TrustBadge color={getScoreColor(results.trust_score.score / 100)}>
                                <Typography variant="h6" fontWeight={700} color="inherit">
                                    {results.trust_score.score?.toFixed(0)}
                                </Typography>
                                <Typography variant="caption" color="inherit" sx={{ fontSize: 11 }}>
                                    {results.trust_score.label}
                                </Typography>
                            </TrustBadge>
                        )}
                        <ModelLabel modelType={asset.asset_type as string} sx={{ color: '#000 !important' }}>
                            {asset.asset_type}
                        </ModelLabel>
                    </Box>
                </AppCard>
            )}

            {/* Main Content Card */}
            <AppCard sx={{ p: 3 }}>
                {/* Enhanced Tab Navigation with Evaluation Status */}
                <Box
                    sx={{
                        position: 'relative',
                        borderBottom: '2px solid #f1f5f9',
                        mb: 3,
                    }}
                >
                    {/* Status Legend */}
                    <Box
                        sx={{
                            position: 'absolute',
                            top: -12,
                            right: 0,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            background: '#fff',
                            px: 2,
                            py: 1,
                            borderRadius: '8px',
                            border: '1px solid #e2e8f0',
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
                            zIndex: 10,
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                            <Box
                                sx={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                                    boxShadow: '0 0 8px rgba(22, 163, 74, 0.4)',
                                }}
                            />
                            <Typography variant="caption" fontWeight={600} fontSize={11} color="#16a34a">
                                Evaluated
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                            <Box
                                sx={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: '50%',
                                    backgroundColor: '#cbd5e1',
                                }}
                            />
                            <Typography variant="caption" fontWeight={600} fontSize={11} color="#64748b">
                                Pending
                            </Typography>
                        </Box>
                    </Box>

                    {/* Custom Tab Rendering with Status Indicators */}
                    <Box sx={{ display: 'flex', gap: 1 }}>
                        {resultTabs.map((tab) => {
                            const isActive = activeTab === tab.value;
                            const isEvaluated = tab.value === 'traces' || sectionsEvaluated.includes(tab.value);

                            return (
                                <Box
                                    key={tab.value}
                                    onClick={() => setActiveTab(tab.value)}
                                    sx={{
                                        flex: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: 1,
                                        py: 2,
                                        px: 2.5,
                                        cursor: 'pointer',
                                        position: 'relative',
                                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                        borderBottom: isActive ? '3px solid #7A3FF2' : '3px solid transparent',
                                        opacity: isActive ? 1 : 0.7,
                                        '&:hover': {
                                            opacity: 1,
                                            backgroundColor: isActive ? 'transparent' : 'rgba(122, 63, 242, 0.04)',
                                        },
                                    }}
                                >
                                    {/* Status Indicator */}
                                    <Box
                                        sx={{
                                            position: 'absolute',
                                            top: 8,
                                            right: 8,
                                            width: 10,
                                            height: 10,
                                            borderRadius: '50%',
                                            background: isEvaluated
                                                ? 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)'
                                                : '#cbd5e1',
                                            boxShadow: isEvaluated ? '0 0 10px rgba(22, 163, 74, 0.5)' : 'none',
                                            transition: 'all 0.3s ease',
                                        }}
                                    />

                                    <Icon
                                        icon={tab.icon || 'mdi:help-circle'}
                                        width={20}
                                        height={20}
                                        color={isActive ? '#7A3FF2' : '#64748b'}
                                    />
                                    <Typography
                                        variant="body2"
                                        fontWeight={isActive ? 700 : 600}
                                        fontSize={14}
                                        color={isActive ? '#7A3FF2' : '#64748b'}
                                        sx={{ transition: 'all 0.3s ease' }}
                                    >
                                        {tab.label}
                                    </Typography>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>

                {/* Tab Content */}
                <Box sx={{ mt: 4 }}>
                    {/* Performance Tab */}
                    {activeTab === 'performance' &&
                        (sectionsEvaluated.includes('performance') && results.performance_metrics ? (
                            <PerformanceTab performanceMetrics={results.performance_metrics} />
                        ) : (
                            <NotEvaluated section="Performance" discoverId={discoverId} />
                        ))}

                    {/* Quality Tab */}
                    {activeTab === 'quality' &&
                        (sectionsEvaluated.includes('quality') && results.quality_metrics ? (
                            <QualityTab
                                qualityMetrics={results.quality_metrics}
                                perEntryScores={results.per_entry_scores || []}
                            />
                        ) : (
                            <NotEvaluated section="Quality" discoverId={discoverId} />
                        ))}

                    {/* Safety Tab */}
                    {activeTab === 'safety' &&
                        (sectionsEvaluated.includes('safety') && results.safety_metrics ? (
                            <SafetyTab
                                safetyMetrics={results.safety_metrics}
                                perEntryScores={results.per_entry_scores || []}
                            />
                        ) : (
                            <NotEvaluated section="Safety" discoverId={discoverId} />
                        ))}

                    {/* Traces Tab */}
                    {activeTab === 'traces' && <TracesTab perEntryScores={results.per_entry_scores || []} />}
                </Box>

                {/* Sampling Info & Re-run */}
                {results.metadata && (
                    <Box
                        sx={{
                            mt: 4,
                            p: 3,
                            border: '1px solid rgba(122, 63, 242, 0.15)',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #ffffff 0%, #fafbfc 100%)',
                            boxShadow: '0 4px 12px rgba(122, 63, 242, 0.08)',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            '&:hover': {
                                boxShadow: '0 8px 20px rgba(122, 63, 242, 0.12)',
                            },
                        }}
                    >
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box>
                                <Typography variant="subtitle2" fontWeight={700} fontSize={16} color="#1e293b">
                                    Evaluation Coverage
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                    {(() => {
                                        const info = results.metadata.sampling_info || results.metadata;
                                        const rate = info?.sampling_rate;
                                        const total = info?.total_entries;
                                        if (rate != null && total != null) {
                                            const sampled = Math.max(1, Math.round((total * rate) / 100));
                                            return `${total} total entries | ${sampled} sampled for LLM evaluation (${rate}% sampling rate)`;
                                        }
                                        return results.per_entry_scores?.length
                                            ? `${results.per_entry_scores.length} entries evaluated`
                                            : 'Coverage info not available';
                                    })()}
                                </Typography>
                                {(results.metadata.sampling_info?.stakes_level || results.metadata.stakes_level) && (
                                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                                        Stakes level:{' '}
                                        <Box
                                            component="span"
                                            sx={{
                                                fontWeight: 600,
                                                color: (() => {
                                                    const level = (results.metadata.sampling_info?.stakes_level || results.metadata.stakes_level)?.toLowerCase();
                                                    if (level === 'low') return '#ef4444'; // red
                                                    if (level === 'medium') return '#f59e0b'; // orange
                                                    if (level === 'high') return '#16a34a'; // green
                                                    return '#64748b'; // default gray
                                                })()
                                            }}
                                        >
                                            {results.metadata.sampling_info?.stakes_level || results.metadata.stakes_level}
                                        </Box>
                                    </Typography>
                                )}
                            </Box>
                            {((results.metadata.sampling_info?.sampling_rate ??
                                results.metadata.sampling_rate) != null &&
                                (results.metadata.sampling_info?.sampling_rate ?? results.metadata.sampling_rate)
                                < 100) && (
                                    <AppButton
                                        title="Re-evaluate with more samples"
                                        onClick={() =>
                                            router.push(`/dashboard/assess/configuration/${discoverId}?reeval=true`)
                                        }
                                        customStyles={{ color: '#fff' }}
                                    />
                                )}
                        </Box>
                    </Box>
                )}

                {/* Footer */}
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="caption" color="text.secondary">
                        {results.created_at && `Evaluated: ${new Date(results.created_at).toLocaleString()}`}
                    </Typography>
                    <AppButton
                        title="Re-configure"
                        onClick={() => router.push(`/dashboard/assess/configuration/${discoverId}?reeval=true`)}
                        variant="outlined"
                    />
                </Box>
            </AppCard>
        </Box>
    );
};


// Agentic Resuts