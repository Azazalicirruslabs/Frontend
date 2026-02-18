import { useSnackbarContext } from '@/components/ui/snackbar/snackbar-provider';

export const useSnackBar = () => {
  return useSnackbarContext();
};
