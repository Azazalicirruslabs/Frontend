'use client';

import { Box } from '@mui/material';
import { Form, Formik } from 'formik';
import * as Yup from 'yup';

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
import { setCredentials } from '@/store/auth/auth.slice';
import { imagesUrls } from '@/utils/images';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { useLoginMutation } from '../../api-slice/auth-api-slice';

export default function SignInView() {
  const router = useRouter();
  const [loginApi, { isLoading }] = useLoginMutation();
  const { showSnackbar } = useSnackBar();
  const dispatch = useDispatch();
  const handleLogin = async (values: any) => {
    try {
      const res = await loginApi(values).unwrap();
      showSnackbar('Logged in successfully');
      document.cookie = `token=${res.access_token}; path=/`;
      // temporary  data
      localStorage.setItem(
        'access_token',
        res?.access_token,
      );
      localStorage.setItem(
        'user_id',
        res?.user_profile?.user_id,
      );
      localStorage.setItem(
        'tenant_id',
        res.user_profile?.tenant_id,
      );
      dispatch(setCredentials(res));
      router.push('/dashboard');
    } catch (error: any) {
      console.log(error);
      showSnackbar(
        error?.data?.detail || 'Something went wrong',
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
          Sign in to continue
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
          initialValues={{ username: '', password: '' }}
          validationSchema={Yup.object({
            username: Yup.string()
              .email()
              .required('Email required'),
            password: Yup.string()
              .min(6)
              .required('Password required'),
          })}
          onSubmit={(values) => {
            handleLogin(values);
          }}
        >
          <Form>
            <Box sx={{ mb: '16px' }}>
              <FormikInput
                name="username"
                label="Email"
                placeholder="you@example.com"
              />
            </Box>
            <Box sx={{ mb: '16px' }}>
              <FormikInput
                name="password"
                label="Password"
                placeholder="••••••••"
                type="password"
              />
            </Box>
            <AppButton
              title="Sign in"
              type="submit"
              loading={isLoading}
              fullWidth
              customStyles={{
                background: '#8D52FC',
                color: '#fff',

                padding: '9px 15px',
              }}
            />
          </Form>
        </Formik>

        {/* Footer */}
        <FooterLinks>
          <span>Forgot password?</span>
          <span>
            Need an account?{' '}
            <strong
              onClick={() => router.push('/auth/sign-up')}
            >
              Sign up
            </strong>
          </span>
        </FooterLinks>
      </Card>
    </PageWrapper>
  );
}
