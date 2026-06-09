'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Separator } from '@/components/ui/separator';

type LoginForm = {
  email: string
  password: string
  passwordTouched: boolean
}

type RegisterForm = {
  email: string
  emailTouched: boolean
  password: string
  passwordTouched: boolean
  passwordConfirm: string
  passwordConfirmTouched: boolean
}

export default function Home() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [login, setLogin] = useState<LoginForm>({ email: '', password: '', passwordTouched: false });
  const [register, setRegister] = useState<RegisterForm>({
    email: '',
    emailTouched: false,
    password: '',
    passwordTouched: false,
    passwordConfirm: '',
    passwordConfirmTouched: false,
  });

  const isLoginPasswordValid = login.password.length > 0;
  const showLoginPasswordError = login.passwordTouched && !isLoginPasswordValid;

  const isRegisterEmailValid = /\S+@\S+\.\S+/.test(register.email);
  const isRegisterPasswordValid = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/.test(register.password);
  const isRegisterPasswordConfirmValid =
    register.passwordConfirm.length > 0 && register.passwordConfirm === register.password;

  const showRegisterEmailError =
    register.emailTouched && register.email.length > 0 && !isRegisterEmailValid;
  const showRegisterPasswordError =
    register.passwordTouched && register.password.length > 0 && !isRegisterPasswordValid;
  const showRegisterPasswordConfirmError =
    register.passwordConfirmTouched &&
    register.passwordConfirm.length > 0 &&
    !isRegisterPasswordConfirmValid;

  const router = useRouter();

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLogin((prev) => ({ ...prev, passwordTouched: true }));

    if (!isLoginPasswordValid) {
      return;
    }

    router.push('/archive');
  }

  function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setRegister((prev) => ({
      ...prev,
      emailTouched: true,
      passwordTouched: true,
      passwordConfirmTouched: true,
    }));

    if (!isRegisterEmailValid || !isRegisterPasswordValid || !isRegisterPasswordConfirmValid) {
      return;
    }

    router.push('/intern');
  }

  return (
    <main className="flex h-screen flex-col items-center justify-center gap-8">
      <h1 className="text-4xl font-semibold text-[var(--darkBlue)]">ADV Laetitia Intern</h1>

      <Card className="w-full max-w-sm">
        <CardHeader className="opt-wrap flex w-full max-w-md gap-3">
          <Button
            type="button"
            variant={mode === 'login' ? 'default' : 'outline'}
            size="lg"
            onClick={() => setMode('login')}
            aria-pressed={mode === 'login'}
            className={mode === 'login' ? 'flex-1 ring-2 ring-primary/30' : 'flex-1'}
          >
            Login
          </Button>
          <Button
            type="button"
            variant={mode === 'register' ? 'default' : 'outline'}
            size="lg"
            onClick={() => setMode('register')}
            aria-pressed={mode === 'register'}
            className={mode === 'register' ? 'flex-1 ring-2 ring-primary/30' : 'flex-1'}
          >
            Registrieren
          </Button>
        </CardHeader>
        <Separator />
        <CardContent>
          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <Field>
                <FieldLabel htmlFor="login-email">Email</FieldLabel>
                <FieldContent>
                  <Input
                    id="login-email"
                    name="email"
                    type="email"
                    value={login.email}
                    onChange={(event) => setLogin((prev) => ({ ...prev, email: event.target.value }))}
                  />
                </FieldContent>
              </Field>

              <Field>
                <FieldLabel htmlFor="login-password">Password</FieldLabel>
                <FieldContent>
                  <Input
                    id="login-password"
                    name="password"
                    type="password"
                    value={login.password}
                    onChange={(event) => setLogin((prev) => ({ ...prev, password: event.target.value }))}
                    onBlur={() => setLogin((prev) => ({ ...prev, passwordTouched: true }))}
                  />
                </FieldContent>
                {showLoginPasswordError && (
                  <FieldError>Bitte gib ein Passwort ein.</FieldError>
                )}
              </Field>

              <a
                href="#"
                className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
              >
                Passwort vergessen?
              </a>
              <Button type="submit">Login</Button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="flex flex-col gap-4">
              <Field>
                <FieldLabel htmlFor="register-email">E-Mail</FieldLabel>
                <FieldContent>
                  <Input
                    type="email"
                    id="register-email"
                    name="email"
                    value={register.email}
                    onChange={(event) => setRegister((prev) => ({ ...prev, email: event.target.value }))}
                    onBlur={() => setRegister((prev) => ({ ...prev, emailTouched: true }))}
                  />
                </FieldContent>
                {showRegisterEmailError && <FieldError>Ungültige E-Mail-Adresse.</FieldError>}
              </Field>

              <Field>
                <FieldLabel htmlFor="register-password">Passwort</FieldLabel>
                <FieldContent>
                  <Input
                    type="password"
                    id="register-password"
                    name="password"
                    value={register.password}
                    onChange={(event) => setRegister((prev) => ({ ...prev, password: event.target.value }))}
                    onBlur={() => setRegister((prev) => ({ ...prev, passwordTouched: true }))}
                  />
                </FieldContent>
                {showRegisterPasswordError && (
                  <FieldError>
                    Passwort muss mindestens 8 Zeichen, einen Großbuchstaben und ein Sonderzeichen enthalten.
                  </FieldError>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="register-password-confirm">Passwort wiederholen</FieldLabel>
                <FieldContent>
                  <Input
                    type="password"
                    id="register-password-confirm"
                    name="password_confirm"
                    value={register.passwordConfirm}
                    onChange={(event) => setRegister((prev) => ({ ...prev, passwordConfirm: event.target.value }))}
                    onBlur={() => setRegister((prev) => ({ ...prev, passwordConfirmTouched: true }))}
                  />
                </FieldContent>
                {showRegisterPasswordConfirmError && (
                  <FieldError>Passwörter stimmen nicht überein.</FieldError>
                )}
              </Field>
              <Button type="submit">Registrieren</Button>
            </form>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
