'use client';

import { Box } from '@mui/material';
import { Form, Formik } from 'formik';

import {
  Card,
  FooterLinks,
  LogoCircle,
  PageWrapper,
  Subtitle,
  Title,
} from '@/styles/auth/auth-styles';

import FormikInput from '@/components/forms/form-text-field';
import { AppButton } from '@/components/ui/button/app-button';
import { useSnackBar } from '@/hooks/useSnackBar';
import { imagesUrls } from '@/utils/images';
import { SignupvalidationSchema } from '@/validations/auth-validations';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useSignupMutation } from '../../api-slice/auth-api-slice';

export default function SignUpView() {
  const router = useRouter();
  const { showSnackbar } = useSnackBar();
  const [signup, { isLoading }] = useSignupMutation();
  const handleSignup = async (values: any) => {
    try {
      const res = await signup(values).unwrap();
      showSnackbar('Account created successfully');
      router.push('/auth/sign-in');
    } catch (err: any) {
      showSnackbar(
        err?.data?.detail || 'Signup failed',
        'error',
      );
    }
  };
  return (
    <PageWrapper>
      <Card>
        {/* Header */}
        <LogoCircle>
          <Image src={imagesUrls.navLogo} alt="Logo" />
        </LogoCircle>

        <Title>Welcome to Responsible AI Platform</Title>
        <Subtitle sx={{ mb: 3 }}>
          Sign Up to continue
        </Subtitle>

        {/* Google */}
        {/* <AppButton
          title="Continue with Google"
          icon="logos:google-icon"
          variant="outlined"
          fullWidth
          customStyles={{
            marginBottom: '16px',
            background: 'transparent',
            color: '#8D52FC',
            borderColor: '#8D52FC',
            padding: '9px 15px',
            '&:hover': {
              background: 'transparent',
              color: '#8D52FC',
            },
          }}
        /> */}

        {/* <Divider
          sx={{ my: 2, fontSize: '12px', color: '#94a3b8' }}
        >
          OR
        </Divider> */}

        {/* Form */}
        <Formik
          initialValues={{
            name: '',
            username: '',
            email: '',
            password: '',
            tenant_id: 1,
          }}
          validationSchema={SignupvalidationSchema}
          onSubmit={(values) => {
            handleSignup(values);
          }}
        >
          <Form>
            <Box sx={{ mb: '16px' }}>
              <FormikInput
                name="name"
                label="Full Name"
                placeholder="Full Name"
              />
            </Box>

            <Box sx={{ mb: '16px' }}>
              <FormikInput
                name="username"
                label="Username"
                placeholder="Username"
              />
            </Box>

            <Box sx={{ mb: '16px' }}>
              <FormikInput
                name="email"
                label="Email"
                placeholder="you@example.com"
              />
            </Box>
            <Box sx={{ mb: '16px' }}>
              <FormikInput
                name="password"
                label="New Password"
                placeholder="••••••••"
                type="password"
              />
            </Box>

            <AppButton
              title="Sign Up"
              type="submit"
              fullWidth
              loading={isLoading}
              customStyles={{
                background: '#8D52FC',
                color: '#fff',

                padding: '9px 15px',
              }}
            />
          </Form>
        </Formik>

        {/* Footer */}
        <FooterLinks sx={{ justifyContent: 'flex-end' }}>
          <span>
            Need an account?{' '}
            <strong
              onClick={() => router.push('/auth/sign-in')}
            >
              Sign In
            </strong>
          </span>
        </FooterLinks>
      </Card>
    </PageWrapper>
  );
}
