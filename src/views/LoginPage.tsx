'use client';

import { motion } from 'motion/react';
import { Calendar, Mail, Lock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { loginUser } from '@/lib/api';
import { Feature } from './shared';

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
});

type LoginValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    document.title = 'Entrar | EventHub';
  }, []);

  const goDashboard = useCallback(() => {
    router.push('/dashboard');
  }, [router]);

  const featureItems = useMemo(
    () => [
      'Mais de 1.000 eventos ativos',
      '45.000+ participantes ativos',
      'Avaliação 4.8 ⭐',
      '100% gratuito para participantes',
    ],
    [],
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-secondary/5 to-background p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:block"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              EventHub
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-4">
            Bem-vindo à maior plataforma de eventos do Brasil
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Descubra, participe e organize eventos incríveis na sua cidade.
          </p>
          <div className="space-y-4">
            {featureItems.map((text) => (
              <Feature key={text} text={text} />
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <Card className="p-8">
            <LoginCredentialsForm
              onSuccess={() => {
                toast.success('Login realizado com sucesso!');
                goDashboard();
              }}
            />
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

function LoginCredentialsForm({ onSuccess }: { onSuccess: () => void }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginValues) => {
    setIsLoading(true);
    try {
      await loginUser({ email: data.email, password: data.password });
      onSuccess();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Falha ao fazer login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Entrar na sua conta</h2>
        <p className="text-muted-foreground">Acesse sua conta para continuar</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="seu@email.com"
          icon={<Mail className="w-4 h-4" />}
          {...register('email')}
          error={errors.email?.message}
        />
        <Input
          label="Senha"
          type="password"
          placeholder="••••••••"
          icon={<Lock className="w-4 h-4" />}
          {...register('password')}
          error={errors.password?.message}
        />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="rounded border-border" />
            <span>Lembrar de mim</span>
          </label>
          <span className="text-primary">Esqueceu a senha?</span>
        </div>
        <Button type="submit" className="w-full" isLoading={isLoading}>
          Entrar
        </Button>
        <p className="text-xs text-center text-muted-foreground pt-1">
          Demo: maria@example.com / demo123
        </p>
      </form>
      <div className="text-center mt-6 text-sm">
        <span className="text-muted-foreground">Não tem uma conta?</span>
        <button
          type="button"
          onClick={() => router.push('/register')}
          className="ml-1 text-primary font-medium hover:underline"
        >
          Cadastre-se
        </button>
      </div>
    </>
  );
}
