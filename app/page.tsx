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
import { SearchForm } from '@/components/search-form';

export default function Home() {
  const [mode, setMode] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginPasswordTouched, setLoginPasswordTouched] = useState(false);

  const [registerEmail, setRegisterEmail] = useState('');
  const [registerEmailTouched, setRegisterEmailTouched] = useState(false);
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerPasswordTouched, setRegisterPasswordTouched] = useState(false);
  const [registerPasswordConfirm, setRegisterPasswordConfirm] = useState('');
  const [registerPasswordConfirmTouched, setRegisterPasswordConfirmTouched] = useState(false);

  const isLoginPasswordValid = loginPassword.length > 0;
  const showLoginPasswordError = loginPasswordTouched && !isLoginPasswordValid;

  const isRegisterEmailValid = /\S+@\S+\.\S+/.test(registerEmail);
  const isRegisterPasswordValid = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/.test(registerPassword);
  const isRegisterPasswordConfirmValid =
    registerPasswordConfirm.length > 0 && registerPasswordConfirm === registerPassword;

  const showRegisterEmailError =
    registerEmailTouched && registerEmail.length > 0 && !isRegisterEmailValid;
  const showRegisterPasswordError =
    registerPasswordTouched && registerPassword.length > 0 && !isRegisterPasswordValid;
  const showRegisterPasswordConfirmError =
    registerPasswordConfirmTouched &&
    registerPasswordConfirm.length > 0 &&
    !isRegisterPasswordConfirmValid;

  const router = useRouter();

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoginPasswordTouched(true);

    if (!isLoginPasswordValid) {
      return;
    }

    router.push('/archive');
  }

  function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setRegisterEmailTouched(true);
    setRegisterPasswordTouched(true);
    setRegisterPasswordConfirmTouched(true);

    if (!isRegisterEmailValid || !isRegisterPasswordValid || !isRegisterPasswordConfirmValid) {
      return;
    }

    router.push('/intern');
  }

  function developmentMode() {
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
                    value={loginEmail}
                    onChange={(event) => setLoginEmail(event.target.value)}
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
                    value={loginPassword}
                    onChange={(event) => setLoginPassword(event.target.value)}
                    onBlur={() => setLoginPasswordTouched(true)}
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
                    value={registerEmail}
                    onChange={(event) => setRegisterEmail(event.target.value)}
                    onBlur={() => setRegisterEmailTouched(true)}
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
                    value={registerPassword}
                    onChange={(event) => setRegisterPassword(event.target.value)}
                    onBlur={() => setRegisterPasswordTouched(true)}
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
                    value={registerPasswordConfirm}
                    onChange={(event) => setRegisterPasswordConfirm(event.target.value)}
                    onBlur={() => setRegisterPasswordConfirmTouched(true)}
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
      <Button variant="destructive" onClick={developmentMode}>Dev</Button>
      <SearchForm className="w-full max-w-sm" />
    </main>
  );
}
