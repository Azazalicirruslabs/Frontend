/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Box } from '@mui/material';
import { Form, Formik } from 'formik';
import AppTabs, {
  TabItem,
} from '@/components/ui/tabs/tabs';
import { AppButton } from '@/components/ui/button/app-button';
import FormikFileUpload from '@/components/forms/form-upload';
import { FairnessAnalyzeRequest } from '@/types/api-types';
import { useSelector } from 'react-redux';
type UploadFilesFormProps = {
  assetName: string;
  tabs: TabItem[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onClose: () => void;
  uploadFiles: any;
  showSnackbar: (
    msg: string,
    type?: 'success' | 'error',
  ) => void;
  loading?: boolean;
  setMetricsPayload: React.Dispatch<
    React.SetStateAction<FairnessAnalyzeRequest>
  >;
  analyzer: string;
};

export default function UploadFilesForm({
  assetName,
  tabs,
  activeTab,
  setActiveTab,
  onClose,
  uploadFiles,
  showSnackbar,
  loading,
  analyzer,
}: UploadFilesFormProps) {
  const { user } = useSelector((state: any) => state.auth);
  return (
    <Formik
      enableReinitialize
      initialValues={{
        analysis_type: analyzer,
        reffile: null,
        currFile: null,
        modelFile: null,
      }}
      onSubmit={async (values) => {
        try {
          /* ===== STEP 1: MODEL ACCESS ===== */
          if (activeTab === 'model_access') {
            if (!values.modelFile) {
              showSnackbar(
                'Please upload the model file to continue.',
                'error',
              );
              return;
            }

            // Move to next tab only if model file exists
            setActiveTab('detaset_access');
            return;
          }

          /* ===== STEP 2: DATASET ACCESS ===== */
          if (!values.reffile || !values.currFile) {
            showSnackbar(
              'Please upload both reference and current dataset files to continue.',
              'error',
            );
            return;
          }

          const files: File[] = [
            values.modelFile!,
            values.reffile,
            values.currFile,
          ];

          await uploadFiles({
            user_id: user.user_id,
            tenant_id: user.tenant_id,
            analysis_type: values.analysis_type,
            project_name: assetName,
            files,
          }).unwrap();

          showSnackbar(
            'Files uploaded successfully.',
            'success',
          );

          onClose();
          setActiveTab('model_access');
        } catch (err: any) {
          showSnackbar(
            err?.data?.detail?.msg ||
              err?.data?.detail ||
              'Upload failed. Please try again.',
            'error',
          );
        }
      }}
    >
      {() => (
        <Form>
          {/* TABS */}
          <Box mb="20px">
            <AppTabs
              tabs={tabs}
              activeTab={activeTab}
              onChange={setActiveTab}
            />
          </Box>

          {/* MODEL ACCESS */}
          {activeTab === 'model_access' && (
            <>
              <FormikFileUpload
                name="modelFile"
                accept=".pkl,.joblib,.onnx,.xml"
                supportedFile="Supported: JobLib, PKL"
                placeholder="Drag and drop Model dataset or click to browse"
              />
            </>
          )}

          {/* DATASET ACCESS */}
          {activeTab === 'detaset_access' && (
            <>
              <Box mb="16px">
                <FormikFileUpload
                  name="reffile"
                  placeholder="Drag and drop or click to browse Reference File"
                  accept=".zip,.pt,.csv,.json"
                  supportedFile="Supported: CSV, JSON (max 500MB)"
                />
              </Box>

              <FormikFileUpload
                name="currFile"
                accept=".zip,.pt,.csv,.json"
                supportedFile="Supported: CSV, JSON (max 500MB)"
                placeholder="Drag and drop or click to browse Current File"
              />
            </>
          )}

          {/* FOOTER */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
              borderTop: '1px solid #e5e7eb',
              pt: 3,
              mt: 3,
            }}
          >
            <AppButton
              title="Cancel"
              variant="outlined"
              onClick={onClose}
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
              title="Continue"
              type="submit"
              loading={loading}
              customStyles={{ color: '#fff' }}
            />
          </Box>
        </Form>
      )}
    </Formik>
  );
}
