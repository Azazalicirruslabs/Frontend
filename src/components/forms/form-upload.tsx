'use client';

import { useField } from 'formik';
import AppFileUpload from '../upload/upload';

type Props = {
  name: string;
  accept?: string;
  placeholder?: string;
  supportedFile?: string;
};

export default function FormikFileUpload({
  name,
  accept,
  placeholder,
  supportedFile,
}: Props) {
  const [field, , helpers] = useField<File | null>(name);

  return (
    <AppFileUpload
      value={field.value}
      onChange={(file) => helpers.setValue(file)}
      accept={accept}
      placeholder={placeholder}
      supportedFile={supportedFile}
    />
  );
}
