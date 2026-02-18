import * as Yup from 'yup';

export const SignupvalidationSchema = Yup.object({
  name: Yup.string().required('Full name is required'),

  username: Yup.string()
    .required('Username is required')
    .matches(
      /^[a-zA-Z0-9._]+$/,
      'Username can contain only letters, numbers, dot and underscore',
    )
    .test(
      'not-email',
      'Username must not be an email address',
      (value) =>
        value
          ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          : true,
    ),

  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),

  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});
