/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Box, Typography, CircularProgress } from '@mui/material';
import { AppButton } from '@/components/ui/button/app-button';
import { Icon } from '@iconify/react';
import AppModal from '@/components/custom-model/custom-model';

interface AgenticUploadModalProps {
    open: boolean;
    onClose: () => void;
    selectedFile: File | null;
    setSelectedFile: (file: File | null) => void;
    onUpload: () => void;
    isUploading: boolean;
    uploadStatus?: string;
    existingS3File?: { file_name: string; url: string } | null;
    onUseExistingFile?: () => void;
    isReusingFile?: boolean;
}

export function AgenticUploadModal({
    open,
    onClose,
    selectedFile,
    setSelectedFile,
    onUpload,
    isUploading,
    uploadStatus,
    existingS3File,
    onUseExistingFile,
    isReusingFile = false,
}: AgenticUploadModalProps) {
    return (
        <AppModal open={open} onClose={onClose} title="Upload Files">
            <Typography variant="body2" color="text.secondary" mb={3}>
                Upload your agent trace log file for evaluation
            </Typography>

            {/* Existing file option */}
            {existingS3File && onUseExistingFile && (
                <>
                    <Box
                        sx={{
                            border: '2px solid #10b981',
                            borderRadius: '12px',
                            p: 2,
                            mb: 2,
                            backgroundColor: 'rgba(16, 185, 129, 0.04)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                            <Icon icon="mdi:file-document-check-outline" width={36} height={36} color="#10b981" />
                            <Box>
                                <Typography fontSize={14} fontWeight={600}>
                                    {existingS3File.file_name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Previously uploaded file available
                                </Typography>
                            </Box>
                        </Box>
                        <AppButton
                            title="Use This File"
                            onClick={onUseExistingFile}
                            loading={isReusingFile}
                            disabled={isUploading || isReusingFile}
                            customStyles={{
                                color: '#fff',
                                background: '#10b981',
                                '&:hover': {
                                    background: '#059669',
                                },
                            }}
                        />
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, my: 2 }}>
                        <Box sx={{ flex: 1, height: '1px', bgcolor: '#e2e8f0' }} />
                        <Typography variant="caption" color="text.secondary">OR</Typography>
                        <Box sx={{ flex: 1, height: '1px', bgcolor: '#e2e8f0' }} />
                    </Box>
                </>
            )}

            {selectedFile ? (
                <Box
                    sx={{
                        border: '2px dashed #cbd5e1',
                        borderRadius: '12px',
                        p: 3,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 2,
                        backgroundColor: '#f8fafc',
                    }}
                >
                    <Icon icon="proicons:document" width="48" height="48" color="#64748b" />
                    <Typography fontSize={14} fontWeight={600} textAlign="center">
                        {selectedFile.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {(selectedFile.size / 1024).toFixed(1)} KB
                    </Typography>
                    {!isUploading && (
                        <AppButton
                            title="REMOVE"
                            onClick={() => {
                                setSelectedFile(null);
                                // Reset file input
                                const fileInput = document.getElementById('file-input') as HTMLInputElement;
                                if (fileInput) fileInput.value = '';
                            }}
                            customStyles={{
                                background: 'transparent',
                                color: '#000',
                                fontSize: '12px',
                                fontWeight: 600,
                                padding: '6px 16px',
                                border: 'none',
                                '&:hover': {
                                    color: '#ef4444',
                                },
                            }}
                        />
                    )}
                </Box>
            ) : (
                <Box
                    sx={{
                        border: '2px dashed #e5e7eb',
                        borderRadius: '8px',
                        padding: '32px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        '&:hover': {
                            borderColor: '#7A3FF2',
                            backgroundColor: '#f3e8ff',
                        },
                    }}
                    onClick={() => !isUploading && document.getElementById('file-input')?.click()}
                >
                    <input
                        id="file-input"
                        type="file"
                        accept=".json,.ndjson,.jsonl,.csv,.log,.txt"
                        style={{ display: 'none' }}
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) setSelectedFile(file);
                        }}
                        disabled={isUploading}
                    />
                    <Icon
                        icon="mdi:cloud-upload"
                        width={48}
                        height={48}
                        color="#7A3FF2"
                    />
                    <Typography variant="h6" mt={2}>
                        Choose a file
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Supported formats: JSON, NDJSON, JSONL, CSV, LOG, TXT
                    </Typography>
                </Box>
            )}

            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    {isUploading && uploadStatus && (
                        <Typography variant="caption" color="primary" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 600 }}>
                            <CircularProgress size={16} color="primary" />
                            {uploadStatus}
                        </Typography>
                    )}
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <AppButton
                        title="Cancel"
                        variant="outlined"
                        onClick={onClose}
                        disabled={isUploading}
                        customStyles={{
                            background: 'transparent',
                            color: '#212121',
                            '&:hover': {
                                color: '#7A3FF2',
                                border: '1px solid #7A3FF2',
                            },
                        }}
                    />
                    <AppButton
                        title="Upload"
                        onClick={onUpload}
                        disabled={!selectedFile || isUploading}
                        loading={isUploading}
                        customStyles={{
                            color: '#fff',
                        }}
                    />
                </Box>
            </Box>
        </AppModal>
    );
}
