import { useState, type FormEvent } from 'react';

export interface StudyQuestion {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

interface StudyAdminPanelProps {
  questionsCount: number;
  storageError: string | null;
  onAddQuestion: (question: StudyQuestion) => boolean;
  onClose: () => void;
}

const DEMO_PASSWORD_SALT = '319f5a21da2cdd2e7db49e46354463b6';
const DEMO_PASSWORD_HASH =
  'bc42e88765b5491661dd301557fab0fe22da6451bdc543e7bff918b351bb7356';
const PASSWORD_ITERATIONS = 200000;

function fromHex(value: string) {
  const bytes = new Uint8Array(value.length / 2);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(value.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

function toHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function matchesDemoPassword(password: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: fromHex(DEMO_PASSWORD_SALT),
      iterations: PASSWORD_ITERATIONS,
      hash: 'SHA-256',
    },
    key,
    256,
  );
  const candidate = toHex(new Uint8Array(derived));
  let difference = candidate.length ^ DEMO_PASSWORD_HASH.length;
  for (let index = 0; index < candidate.length; index += 1) {
    difference |= candidate.charCodeAt(index) ^ DEMO_PASSWORD_HASH.charCodeAt(index);
  }
  return difference === 0;
}

export function StudyAdminPanel({
  questionsCount,
  storageError,
  onAddQuestion,
  onClose,
}: StudyAdminPanelProps) {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [checkingPassword, setCheckingPassword] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [answer, setAnswer] = useState(0);
  const [explanation, setExplanation] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCheckingPassword(true);
    setLoginError(null);
    try {
      if (await matchesDemoPassword(password)) {
        setAuthenticated(true);
        setPassword('');
      } else {
        setLoginError('Senha incorreta.');
      }
    } catch {
      setLoginError('Não foi possível validar a senha neste navegador.');
    } finally {
      setCheckingPassword(false);
    }
  };

  const addQuestion = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedOptions = options.map((option) => option.trim());
    if (!prompt.trim() || trimmedOptions.some((option) => !option) || !explanation.trim()) {
      setFormError('Preencha o enunciado, as quatro alternativas e o comentário.');
      return;
    }

    const saved = onAddQuestion({
      prompt: prompt.trim(),
      options: trimmedOptions,
      answer,
      explanation: explanation.trim(),
    });

    if (!saved) {
      setFormError('A questão não foi salva. Verifique o armazenamento do navegador.');
      return;
    }

    setPrompt('');
    setOptions(['', '', '', '']);
    setAnswer(0);
    setExplanation('');
    setFormError(null);
    setSuccessMessage('Questão adicionada ao treino neste navegador.');
  };

  return (
    <section className="mb-8 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Área administrativa
          </p>
          <h2 className="mt-1 text-xl font-medium sm:text-2xl">
            {authenticated ? 'Adicionar questão' : 'Acesso do administrador'}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-neutral-300 px-4 py-2 text-sm transition-colors hover:bg-neutral-100"
        >
          Voltar para questões
        </button>
      </div>

      <p className="mb-6 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
        Protótipo local: a senha é verificada no navegador e não oferece
        segurança real. As questões ficam salvas apenas neste dispositivo.
      </p>

      {storageError && (
        <p className="mb-5 rounded-lg border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-900" role="alert">
          {storageError}
        </p>
      )}

      {!authenticated ? (
        <form onSubmit={signIn} className="max-w-md space-y-4">
          <label className="block text-sm font-medium" htmlFor="study-admin-password">
            Senha do administrador
          </label>
          <input
            id="study-admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="min-h-11 w-full rounded-lg border border-neutral-300 bg-white px-3 text-neutral-900 outline-none focus:border-neutral-700"
            required
          />
          {loginError && (
            <p className="text-sm text-rose-700" role="alert">
              {loginError}
            </p>
          )}
          <button
            type="submit"
            disabled={checkingPassword}
            className="min-h-11 rounded-full bg-neutral-900 px-5 text-sm text-white transition-opacity hover:opacity-80 disabled:opacity-50"
          >
            {checkingPassword ? 'Verificando…' : 'Entrar'}
          </button>
        </form>
      ) : (
        <div>
          <p className="mb-5 text-sm text-neutral-600">
            Banco atual: <strong className="text-neutral-900">{questionsCount} questões</strong>
          </p>
          <form onSubmit={addQuestion} className="max-w-3xl space-y-5">
            <label className="block space-y-2 text-sm font-medium">
              Enunciado
              <textarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                rows={3}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 font-normal text-neutral-900 outline-none focus:border-neutral-700"
                required
              />
            </label>

            <fieldset className="space-y-3">
              <legend className="mb-2 text-sm font-medium">
                Alternativas — marque a resposta correta
              </legend>
              {options.map((option, index) => (
                <div key={index} className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="study-correct-answer"
                    aria-label={`Marcar alternativa ${String.fromCharCode(65 + index)} como correta`}
                    checked={answer === index}
                    onChange={() => setAnswer(index)}
                    className="accent-neutral-900"
                  />
                  <span className="w-5 shrink-0 text-sm text-neutral-500">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <input
                    type="text"
                    aria-label={`Alternativa ${String.fromCharCode(65 + index)}`}
                    value={option}
                    onChange={(event) =>
                      setOptions((current) =>
                        current.map((item, itemIndex) =>
                          itemIndex === index ? event.target.value : item,
                        ),
                      )
                    }
                    className="min-h-11 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-700"
                    required
                  />
                </div>
              ))}
            </fieldset>

            <label className="block space-y-2 text-sm font-medium">
              Comentário da resposta
              <textarea
                value={explanation}
                onChange={(event) => setExplanation(event.target.value)}
                rows={3}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 font-normal text-neutral-900 outline-none focus:border-neutral-700"
                required
              />
            </label>

            {formError && (
              <p className="text-sm text-rose-700" role="alert">
                {formError}
              </p>
            )}
            {successMessage && (
              <p className="text-sm text-emerald-800" role="status">
                {successMessage}
              </p>
            )}
            <button
              type="submit"
              className="min-h-11 rounded-full bg-neutral-900 px-5 text-sm text-white transition-opacity hover:opacity-80"
            >
              Salvar questão
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
