import { createFileRoute } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, type RegisterFormData } from '../../types/register';
import { useState } from 'react';

export const Route = createFileRoute('/register/')({
  component: RegisterComponent,
});

function RegisterComponent() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
  });

  const password = watch('password');

  const onSubmit = (data: RegisterFormData) => {
    console.log('Registro:', data);
    setSubmitted(true);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">Registro</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* USERNAME */}
        <div>
          <input
            {...register('username')}
            placeholder="Usuario"
            className="w-full border rounded-lg px-3 py-2"
          />
          {errors.username && (
            <p className="text-red-500 text-sm">{errors.username.message}</p>
          )}
        </div>

        {/* EMAIL */}
        <div>
          <input
            {...register('email')}
            placeholder="Email"
            className="w-full border rounded-lg px-3 py-2"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* PASSWORD */}
        <div>
          <input
            type="password"
            {...register('password')}
            placeholder="Contraseña"
            className="w-full border rounded-lg px-3 py-2"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}

          {/* BONUS: fuerza de contraseña */}
          {password && (
            <div className="mt-1 text-sm">
              Fuerza:{' '}
              <span
                className={
                  password.length >= 8 ? 'text-green-600' : 'text-red-600'
                }
              >
                {password.length >= 8 ? 'Buena' : 'Débil'}
              </span>
            </div>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div>
          <input
            type="password"
            {...register('confirmPassword')}
            placeholder="Confirmar contraseña"
            className="w-full border rounded-lg px-3 py-2"
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* CHECKBOX */}
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register('newsletter')} />
          Acepto recibir novedades
        </label>

        {/* SUBMIT */}
        <button
          disabled={!isValid}
          className="w-full bg-blue-600 text-white py-2 rounded-lg disabled:opacity-50 transition-all hover:bg-blue-700"
        >
          Registrarme
        </button>

        {/* BONUS confirmación */}
        {submitted && (
          <p className="text-green-600 text-center mt-4">
            ¡Registro enviado con éxito!
          </p>
        )}
      </form>
    </div>
  );
}
