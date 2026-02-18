import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  styled,
  Typography,
  TextField,
  Button,
  IconButton,
  MenuItem,
  Select,
  FormControl,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { roleDefinitions } from '@/mockdata/ai-cards-data';

type InviteUserModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function InviteUserModal({
  open,
  onClose,
}: InviteUserModalProps) {
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] =
    useState('viewer');

  const selectedRoleDetails = useMemo(() => {
    return roleDefinitions.find(
      (role) => role.id === selectedRole,
    );
  }, [selectedRole]);

  const handleSendInvitation = () => {
    // TODO: Implement API call to send invitation
    console.log(
      'Sending invitation to:',
      email,
      'with role:',
      selectedRole,
    );
    // Reset form and close modal
    setEmail('');
    setSelectedRole('viewer');
    onClose();
  };

  const handleCancel = () => {
    // Reset form and close modal
    setEmail('');
    setSelectedRole('viewer');
    onClose();
  };

  return (
    <StyledDialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogContent sx={{ p: 0 }}>
        <ModalHeader>
          <HeaderLeft>
            <IconCircle>
              <Icon
                icon="mdi:account-plus-outline"
                width="24"
                height="24"
                color="#64748b"
              />
            </IconCircle>
            <ModalTitle>Invite New User</ModalTitle>
          </HeaderLeft>
          <IconButton
            onClick={onClose}
            size="small"
            sx={{ color: '#64748b' }}
          >
            <Icon icon="mdi:close" width="20" height="20" />
          </IconButton>
        </ModalHeader>

        <ModalBody>
          <FormField>
            <FieldLabel>Email Address</FieldLabel>
            <StyledTextField
              fullWidth
              placeholder="user@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              variant="outlined"
            />
          </FormField>

          <FormField>
            <FieldLabel>Assign Role</FieldLabel>
            <StyledFormControl fullWidth>
              <StyledSelect
                value={selectedRole}
                onChange={(e) =>
                  setSelectedRole(e.target.value as string)
                }
                displayEmpty
                IconComponent={(props) => (
                  <Icon
                    icon="mdi:chevron-down"
                    width="20"
                    height="20"
                    {...props}
                  />
                )}
              >
                {roleDefinitions.map((role) => (
                  <MenuItem key={role.id} value={role.id}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <Icon
                        icon="mdi:shield-outline"
                        width="16"
                        height="16"
                        color="#64748b"
                      />
                      <span>{role.name}</span>
                    </Box>
                  </MenuItem>
                ))}
              </StyledSelect>
            </StyledFormControl>
            {selectedRoleDetails && (
              <HelperText>
                {selectedRoleDetails.description}
              </HelperText>
            )}
          </FormField>
        </ModalBody>

        <ModalFooter>
          <CancelButton onClick={handleCancel}>
            Cancel
          </CancelButton>
          <SendButton
            onClick={handleSendInvitation}
            disabled={!email}
          >
            Send Invitation
          </SendButton>
        </ModalFooter>
      </DialogContent>
    </StyledDialog>
  );
}

const StyledDialog = styled(Dialog)({
  '& .MuiDialog-paper': {
    borderRadius: '12px',
    maxWidth: '448px',
  },
});

const ModalHeader = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '20px 24px',
  borderBottom: '1px solid #e2e8f0',
});

const HeaderLeft = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
});

const IconCircle = styled(Box)({
  width: '40px',
  height: '40px',
  borderRadius: '8px',
  backgroundColor: '#f1f5f9',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

const ModalTitle = styled(Typography)({
  fontSize: '18px',
  fontWeight: 600,
  color: '#0f172a',
});

const ModalBody = styled(Box)({
  padding: '24px',
});

const FormField = styled(Box)({
  marginBottom: '20px',
  '&:last-child': {
    marginBottom: 0,
  },
});

const FieldLabel = styled(Typography)({
  fontSize: '14px',
  fontWeight: 500,
  color: '#0f172a',
  marginBottom: '8px',
});

const StyledTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    fontSize: '14px',
    '& fieldset': {
      borderColor: '#e2e8f0',
    },
    '&:hover fieldset': {
      borderColor: '#cbd5e1',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#64748b',
    },
  },
  '& .MuiOutlinedInput-input': {
    padding: '10px 14px',
  },
});

const StyledFormControl = styled(FormControl)({
  '& .MuiOutlinedInput-root': {
    fontSize: '14px',
  },
});

const StyledSelect = styled(Select)({
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: '#e2e8f0',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: '#cbd5e1',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#64748b',
  },
  '& .MuiSelect-select': {
    padding: '10px 14px',
    display: 'flex',
    alignItems: 'center',
  },
});

const HelperText = styled(Typography)({
  fontSize: '12px',
  color: '#64748b',
  marginTop: '6px',
});

const ModalFooter = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: '12px',
  padding: '16px 24px',
  borderTop: '1px solid #e2e8f0',
});

const CancelButton = styled(Button)({
  padding: '8px 20px',
  fontSize: '14px',
  fontWeight: 500,
  color: '#64748b',
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '6px',
  textTransform: 'none',
  '&:hover': {
    backgroundColor: '#f8fafc',
    border: '1px solid #cbd5e1',
  },
});

const SendButton = styled(Button)({
  padding: '8px 20px',
  fontSize: '14px',
  fontWeight: 500,
  color: '#ffffff',
  backgroundColor: '#1e3a5f',
  borderRadius: '6px',
  textTransform: 'none',
  '&:hover': {
    backgroundColor: '#152a47',
  },
  '&:disabled': {
    backgroundColor: '#cbd5e1',
    color: '#f1f5f9',
  },
});
