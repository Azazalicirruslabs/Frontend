import { api } from '@/store/services/api';

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<
      { access_token: string; user_profile: any },
      { username: string; password: string }
    >({
      query: ({ username, password }) => {
        const formData = new URLSearchParams();
        formData.append('username', username);
        formData.append('password', password);

        return {
          url: '/api/login',
          method: 'POST',
          body: formData,
          headers: {
            'Content-Type':
              'application/x-www-form-urlencoded',
          },
        };
      },
    }),
    signup: builder.mutation<
      { message: string; user?: any },
      {
        tenant: number;
        email: string;
        password: string;
        name: string;
        username: string;
      }
    >({
      query: (payload) => ({
        url: '/api/users', // ✅ correct endpoint
        method: 'POST',
        body: payload, // ✅ JSON payload
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
  }),
});

export const { useLoginMutation, useSignupMutation } =
  authApi;
