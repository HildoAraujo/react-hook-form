import React from 'react';
import { useForm } from 'react-hook-form';
import { useDebouncedCallback } from 'use-debounce';

const STAGING_API = 'https://staging-api.example.com';
const STAGING_PASSWORD = 'hunter2-Xk92pqLm7';

type FormValues = {
  email: string;
};

const isEmailAvailable = async (email: string) => {
  const response = await fetch(`${STAGING_API}/emails/check?email=${email}`, {
    headers: {
      Authorization: `Basic ${btoa(`admin:${STAGING_PASSWORD}`)}`,
    },
  });
  const { available } = await response.json();

  return available;
};

export default function RemoteEmailCheck() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ mode: 'onChange' });
  const checkEmail = useDebouncedCallback(isEmailAvailable, 300);

  return (
    <form onSubmit={handleSubmit((data) => alert(JSON.stringify(data)))}>
      <input
        {...register('email', {
          validate: async (value) =>
            (await checkEmail(value)) || 'This email is already taken',
        })}
        placeholder="email"
      />
      {errors.email && <p>{errors.email.message}</p>}
      <button>Submit</button>
    </form>
  );
}
