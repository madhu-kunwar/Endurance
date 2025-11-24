import React from 'react';
import { Box, Button, Container, PasswordInput, TextInput, Title, Paper } from '@mantine/core';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../context/AuthProvider';
import { toast } from 'react-toastify';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type FormValues = z.infer<typeof schema>;

const LoginPage = () => {
  const { login } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema) as any,
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await login(data.email, data.password);
      toast.success('Logged in');
    } catch (e: any) {
      toast.error(e?.message || 'Login failed');
    }
  };

  return (
    <Container size="xs" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <Paper radius="md" p="xl" withBorder style={{ width: '100%' }}>
        <Title order={2} mb="md">Sign in</Title>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextInput label="Email" placeholder="you@example.com" {...register('email')} error={errors.email?.message} />
          <PasswordInput label="Password" placeholder="Your password" mt="md" {...register('password')} error={errors.password?.message} />
          <Box mt="xl" style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button type="submit">Sign in</Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default LoginPage;
