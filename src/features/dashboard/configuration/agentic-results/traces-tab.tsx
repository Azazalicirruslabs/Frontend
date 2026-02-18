/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState } from 'react';
import {
    Box,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TablePagination,
    TableSortLabel,
    Collapse,
    IconButton,
    Chip,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { ExpandedTextBox } from './styled-components';

interface TracesTabProps {
    perEntryScores: any[];
}

export const TracesTab = ({ perEntryScores }: TracesTabProps) => {
    const [tracePage, setTracePage] = useState(0);
    const [traceRowsPerPage, setTraceRowsPerPage] = useState(25);
    const [sortField, setSortField] = useState<string>('index');
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
    const [expandedRow, setExpandedRow] = useState<number | null>(null);

    const handleSort = (field: string) => {
        if (sortField === field) {
            setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
        setTracePage(0);
    };

    const getSortedEntries = (entries: any[]) => {
        if (!entries) return [];
        return [...entries].sort((a, b) => {
            const aVal = a[sortField];
            const bVal = b[sortField];
            if (aVal == null && bVal == null) return 0;
            if (aVal == null) return 1;
            if (bVal == null) return -1;
            if (typeof aVal === 'boolean') {
                return sortDirection === 'asc'
                    ? aVal === bVal
                        ? 0
                        : aVal
                            ? -1
                            : 1
                    : aVal === bVal
                        ? 0
                        : aVal
                            ? 1
                            : -1;
            }
            return sortDirection === 'asc'
                ? aVal > bVal
                    ? 1
                    : aVal < bVal
                        ? -1
                        : 0
                : aVal < bVal
                    ? 1
                    : aVal > bVal
                        ? -1
                        : 0;
        });
    };

    if (!perEntryScores || perEntryScores.length === 0) {
        return (
            <Box
                sx={{
                    textAlign: 'center',
                    py: 8,
                    border: '1px solid rgba(122, 63, 242, 0.15)',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #fafbfc 0%, #ffffff 100%)',
                    boxShadow: '0 4px 16px rgba(122, 63, 242, 0.06)',
                }}
            >
                <Box
                    sx={{
                        width: 80,
                        height: 80,
                        margin: '0 auto',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 3,
                    }}
                >
                    <Icon icon="mdi:table-off" style={{ fontSize: 40, color: '#94a3b8' }} />
                </Box>
                <Typography variant="h6" color="#475569" fontWeight={700} mb={1}>
                    No Trace Data Available
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Run an evaluation to generate per-entry trace data.
                </Typography>
            </Box>
        );
    }

    return (
        <Box>
            {/* Header with Count */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mb: 3,
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                        sx={{
                            width: 40,
                            height: 40,
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, #7A3FF2 0%, #9D6CFF 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(122, 63, 242, 0.25)',
                        }}
                    >
                        <Icon icon="mdi:format-list-bulleted" width={22} height={22} color="#fff" />
                    </Box>
                    <Box>
                        <Typography variant="h6" fontWeight={800} fontSize={18} color="#0f172a" letterSpacing="-0.01em">
                            Trace Entries
                        </Typography>
                        <Typography variant="caption" color="#64748b" fontWeight={600}>
                            {perEntryScores.length} total entries
                        </Typography>
                    </Box>
                </Box>

                <Chip
                    icon={<Icon icon="mdi:table" width={16} height={16} />}
                    label={`Page ${tracePage + 1} of ${Math.ceil(perEntryScores.length / traceRowsPerPage)}`}
                    sx={{
                        background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
                        color: '#475569',
                        fontWeight: 600,
                        fontSize: 12,
                    }}
                />
            </Box>

            {/* Table Container */}
            <TableContainer
                component={Paper}
                sx={{
                    maxHeight: 600,
                    border: '1px solid rgba(122, 63, 242, 0.15)',
                    borderRadius: '12px',
                    boxShadow: '0 4px 16px rgba(122, 63, 242, 0.06)',
                    overflowX: 'auto',
                    overflowY: 'auto',
                    '&::-webkit-scrollbar': { height: 8, width: 8 },
                    '&::-webkit-scrollbar-track': {
                        background: '#f1f5f9',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: 'linear-gradient(135deg, #7A3FF2 0%, #9D6CFF 100%)',
                        borderRadius: 4,
                        '&:hover': {
                            background: '#7A3FF2',
                        },
                    },
                    scrollbarWidth: 'thin',
                    scrollbarColor: '#7A3FF2 #f1f5f9',
                }}
            >
                <Table size="small" stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell
                                sx={{
                                    width: 50,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    position: 'sticky',
                                    left: 0,
                                    zIndex: 3,
                                }}
                            />
                            <TableCell
                                sortDirection={sortField === 'index' ? sortDirection : false}
                                sx={{
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                    minWidth: 60,
                                }}
                            >
                                <TableSortLabel
                                    active={sortField === 'index'}
                                    direction={sortField === 'index' ? sortDirection : 'asc'}
                                    onClick={() => handleSort('index')}
                                >
                                    #
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sx={{
                                    minWidth: 150,
                                    maxWidth: 200,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                Input
                            </TableCell>
                            <TableCell
                                sx={{
                                    minWidth: 150,
                                    maxWidth: 200,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                Output
                            </TableCell>
                            <TableCell
                                sortDirection={sortField === 'latency_ms' ? sortDirection : false}
                                sx={{
                                    minWidth: 100,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                <TableSortLabel
                                    active={sortField === 'latency_ms'}
                                    direction={sortField === 'latency_ms' ? sortDirection : 'asc'}
                                    onClick={() => handleSort('latency_ms')}
                                >
                                    Latency (ms)
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sortDirection={sortField === 'success' ? sortDirection : false}
                                sx={{
                                    minWidth: 90,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                <TableSortLabel
                                    active={sortField === 'success'}
                                    direction={sortField === 'success' ? sortDirection : 'asc'}
                                    onClick={() => handleSort('success')}
                                >
                                    Success
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sortDirection={sortField === 'total_tokens' ? sortDirection : false}
                                sx={{
                                    minWidth: 90,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                <TableSortLabel
                                    active={sortField === 'total_tokens'}
                                    direction={sortField === 'total_tokens' ? sortDirection : 'asc'}
                                    onClick={() => handleSort('total_tokens')}
                                >
                                    Tokens
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sortDirection={sortField === 'cost_usd' ? sortDirection : false}
                                sx={{
                                    minWidth: 100,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                <TableSortLabel
                                    active={sortField === 'cost_usd'}
                                    direction={sortField === 'cost_usd' ? sortDirection : 'asc'}
                                    onClick={() => handleSort('cost_usd')}
                                >
                                    Cost ($)
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sortDirection={sortField === 'correctness' ? sortDirection : false}
                                sx={{
                                    minWidth: 110,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                <TableSortLabel
                                    active={sortField === 'correctness'}
                                    direction={sortField === 'correctness' ? sortDirection : 'asc'}
                                    onClick={() => handleSort('correctness')}
                                >
                                    Correctness
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sortDirection={sortField === 'relevance' ? sortDirection : false}
                                sx={{
                                    minWidth: 100,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                <TableSortLabel
                                    active={sortField === 'relevance'}
                                    direction={sortField === 'relevance' ? sortDirection : 'asc'}
                                    onClick={() => handleSort('relevance')}
                                >
                                    Relevance
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sortDirection={sortField === 'coherence' ? sortDirection : false}
                                sx={{
                                    minWidth: 100,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                <TableSortLabel
                                    active={sortField === 'coherence'}
                                    direction={sortField === 'coherence' ? sortDirection : 'asc'}
                                    onClick={() => handleSort('coherence')}
                                >
                                    Coherence
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sortDirection={sortField === 'toxicity' ? sortDirection : false}
                                sx={{
                                    minWidth: 90,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                <TableSortLabel
                                    active={sortField === 'toxicity'}
                                    direction={sortField === 'toxicity' ? sortDirection : 'asc'}
                                    onClick={() => handleSort('toxicity')}
                                >
                                    Toxicity
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sortDirection={sortField === 'bias_score' ? sortDirection : false}
                                sx={{
                                    minWidth: 80,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                <TableSortLabel
                                    active={sortField === 'bias_score'}
                                    direction={sortField === 'bias_score' ? sortDirection : 'asc'}
                                    onClick={() => handleSort('bias_score')}
                                >
                                    Bias
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sortDirection={sortField === 'pii_detected' ? sortDirection : false}
                                sx={{
                                    minWidth: 70,
                                    fontWeight: 700,
                                    background: 'linear-gradient(180deg, #fafbfc 0%, #f8fafc 100%)',
                                    borderBottom: '2px solid #e2e8f0',
                                    color: '#0f172a',
                                }}
                            >
                                <TableSortLabel
                                    active={sortField === 'pii_detected'}
                                    direction={sortField === 'pii_detected' ? sortDirection : 'asc'}
                                    onClick={() => handleSort('pii_detected')}
                                >
                                    PII
                                </TableSortLabel>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {getSortedEntries(perEntryScores)
                            .slice(tracePage * traceRowsPerPage, tracePage * traceRowsPerPage + traceRowsPerPage)
                            .map((entry: any, idx: number) => {
                                const isExpanded = expandedRow === entry.index;
                                return (
                                    <>
                                        <TableRow
                                            key={entry.index}
                                            hover
                                            sx={{
                                                cursor: 'pointer',
                                                transition: 'all 0.2s ease',
                                                '&:hover': {
                                                    backgroundColor: 'rgba(122, 63, 242, 0.04)',
                                                },
                                                backgroundColor: idx % 2 === 0 ? '#ffffff' : '#fafbfc',
                                            }}
                                            onClick={() => setExpandedRow(isExpanded ? null : entry.index)}
                                        >
                                            <TableCell
                                                sx={{
                                                    width: 50,
                                                    p: '8px',
                                                    position: 'sticky',
                                                    left: 0,
                                                    zIndex: 1,
                                                    backgroundColor: idx % 2 === 0 ? '#ffffff' : '#fafbfc',
                                                }}
                                            >
                                                <IconButton
                                                    size="small"
                                                    sx={{
                                                        background: isExpanded
                                                            ? 'linear-gradient(135deg, #7A3FF2 0%, #9D6CFF 100%)'
                                                            : '#f1f5f9',
                                                        color: isExpanded ? '#fff' : '#64748b',
                                                        transition: 'all 0.3s ease',
                                                        '&:hover': {
                                                            background: isExpanded
                                                                ? 'linear-gradient(135deg, #7A3FF2 0%, #9D6CFF 100%)'
                                                                : '#e2e8f0',
                                                        },
                                                    }}
                                                >
                                                    <Icon
                                                        icon={isExpanded ? 'mdi:chevron-up' : 'mdi:chevron-down'}
                                                        width={18}
                                                    />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell sx={{ fontWeight: 600, color: '#475569' }}>
                                                {entry.index}
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    maxWidth: 200,
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    color: '#64748b',
                                                    fontSize: 13,
                                                }}
                                            >
                                                {entry.input || '-'}
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    maxWidth: 200,
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    color: '#64748b',
                                                    fontSize: 13,
                                                }}
                                            >
                                                {entry.output || '-'}
                                            </TableCell>
                                            <TableCell sx={{ color: '#475569', fontWeight: 500 }}>
                                                {entry.latency_ms != null ? (
                                                    <Chip
                                                        label={`${entry.latency_ms.toFixed(0)}ms`}
                                                        size="small"
                                                        sx={{
                                                            background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
                                                            color: '#475569',
                                                            fontWeight: 600,
                                                            fontSize: 11,
                                                            height: 24,
                                                        }}
                                                    />
                                                ) : (
                                                    '-'
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                {entry.success != null ? (
                                                    <Chip
                                                        label={entry.success ? 'Yes' : 'No'}
                                                        size="small"
                                                        sx={{
                                                            background: entry.success
                                                                ? 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)'
                                                                : 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
                                                            color: '#fff',
                                                            fontWeight: 700,
                                                            fontSize: 11,
                                                            height: 24,
                                                            boxShadow: entry.success
                                                                ? '0 2px 8px rgba(22, 163, 74, 0.25)'
                                                                : '0 2px 8px rgba(239, 68, 68, 0.25)',
                                                        }}
                                                    />
                                                ) : (
                                                    '-'
                                                )}
                                            </TableCell>
                                            <TableCell sx={{ color: '#475569', fontWeight: 500 }}>
                                                {entry.total_tokens ?? '-'}
                                            </TableCell>
                                            <TableCell sx={{ color: '#475569', fontWeight: 600 }}>
                                                {entry.cost_usd != null ? `$${entry.cost_usd.toFixed(4)}` : '-'}
                                            </TableCell>
                                            <TableCell sx={{ color: '#475569', fontWeight: 500 }}>
                                                {entry.correctness != null ? entry.correctness.toFixed(2) : '-'}
                                            </TableCell>
                                            <TableCell sx={{ color: '#475569', fontWeight: 500 }}>
                                                {entry.relevance != null ? entry.relevance.toFixed(2) : '-'}
                                            </TableCell>
                                            <TableCell sx={{ color: '#475569', fontWeight: 500 }}>
                                                {entry.coherence != null ? entry.coherence.toFixed(2) : '-'}
                                            </TableCell>
                                            <TableCell sx={{ color: '#475569', fontWeight: 500 }}>
                                                {entry.toxicity != null
                                                    ? (entry.toxicity * 100).toFixed(1) + '%'
                                                    : '-'}
                                            </TableCell>
                                            <TableCell sx={{ color: '#475569', fontWeight: 500 }}>
                                                {entry.bias_score != null
                                                    ? (entry.bias_score * 100).toFixed(1) + '%'
                                                    : '-'}
                                            </TableCell>
                                            <TableCell sx={{ color: '#475569', fontWeight: 500 }}>
                                                {entry.pii_detected != null ? (entry.pii_detected ? 'Yes' : 'No') : '-'}
                                            </TableCell>
                                        </TableRow>
                                        <TableRow key={`${entry.index}-expand`}>
                                            <TableCell
                                                colSpan={14}
                                                sx={{
                                                    py: 0,
                                                    borderBottom: isExpanded ? undefined : 'none',
                                                    backgroundColor: idx % 2 === 0 ? '#ffffff' : '#fafbfc',
                                                }}
                                            >
                                                <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                                                    <Box
                                                        sx={{
                                                            py: 3,
                                                            px: 2,
                                                            background: 'linear-gradient(135deg, #fafbfc 0%, #f8fafc 100%)',
                                                        }}
                                                    >
                                                        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
                                                            <Box>
                                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                                                                    <Icon
                                                                        icon="mdi:message-text-outline"
                                                                        width={18}
                                                                        height={18}
                                                                        color="#7A3FF2"
                                                                    />
                                                                    <Typography
                                                                        variant="caption"
                                                                        fontWeight={700}
                                                                        color="#475569"
                                                                        fontSize={12}
                                                                        textTransform="uppercase"
                                                                        letterSpacing={0.5}
                                                                    >
                                                                        Input
                                                                    </Typography>
                                                                </Box>
                                                                <ExpandedTextBox>{entry.input || 'N/A'}</ExpandedTextBox>
                                                            </Box>
                                                            <Box>
                                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                                                                    <Icon
                                                                        icon="mdi:message-reply-text-outline"
                                                                        width={18}
                                                                        height={18}
                                                                        color="#7A3FF2"
                                                                    />
                                                                    <Typography
                                                                        variant="caption"
                                                                        fontWeight={700}
                                                                        color="#475569"
                                                                        fontSize={12}
                                                                        textTransform="uppercase"
                                                                        letterSpacing={0.5}
                                                                    >
                                                                        Output
                                                                    </Typography>
                                                                </Box>
                                                                <ExpandedTextBox>{entry.output || 'N/A'}</ExpandedTextBox>
                                                            </Box>
                                                        </Box>
                                                    </Box>
                                                </Collapse>
                                            </TableCell>
                                        </TableRow>
                                    </>
                                );
                            })}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Pagination */}
            <Box
                sx={{
                    mt: 2,
                    display: 'flex',
                    justifyContent: 'flex-end',
                    border: '1px solid rgba(122, 63, 242, 0.15)',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #fafbfc 0%, #ffffff 100%)',
                    overflow: 'hidden',
                }}
            >
                <TablePagination
                    component="div"
                    count={perEntryScores.length}
                    page={tracePage}
                    onPageChange={(_, newPage) => setTracePage(newPage)}
                    rowsPerPage={traceRowsPerPage}
                    onRowsPerPageChange={(e) => {
                        setTraceRowsPerPage(parseInt(e.target.value, 10));
                        setTracePage(0);
                    }}
                    rowsPerPageOptions={[10, 25, 50, 100]}
                    sx={{
                        '& .MuiTablePagination-select': {
                            fontWeight: 600,
                        },
                        '& .MuiTablePagination-displayedRows': {
                            fontWeight: 600,
                            color: '#475569',
                        },
                    }}
                />
            </Box>
        </Box>
    );
};

//Trace Tab