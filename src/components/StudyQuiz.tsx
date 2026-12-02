import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import {
  StudyAdminPanel,
  type StudyQuestion,
} from './StudyAdminPanel';

const QUESTION_STORAGE_KEY = 'brunoadv:study-questions';

const INITIAL_QUESTIONS: StudyQuestion[] = [
  {
    prompt:
      'Em uma ação, a parte pede uma medida imediata para impedir que a demora do processo cause um dano grave. Quais elementos, em regra, devem estar presentes para a concessão da tutela de urgência?',
    options: [
      'A probabilidade do direito e o perigo de dano ou risco ao resultado útil do processo.',
      'A certeza definitiva do direito e o trânsito em julgado da decisão.',
      'A concordância da parte contrária e a apresentação de caução em todos os casos.',
      'Apenas a probabilidade do direito, ainda que inexista perigo decorrente da demora.',
    ],
    answer: 0,
    explanation:
      'O art. 300 do Código de Processo Civil exige elementos que evidenciem a probabilidade do direito e o perigo de dano ou risco ao resultado útil do processo.',
  },
  {
    prompt:
      'Em qual modalidade de tutela provisória a lei prevê hipóteses em que a demonstração de perigo de dano pode ser dispensada?',
    options: [
      'Tutela cautelar antecedente, em qualquer situação.',
      'Tutela da evidência, nas hipóteses previstas no CPC.',
      'Tutela antecipada incidental, sempre que houver pedido da parte.',
      'Tutela de urgência, desde que o processo tramite em segredo de justiça.',
    ],
    answer: 1,
    explanation:
      'O art. 311 do CPC disciplina a tutela da evidência e prevê hipóteses em que ela pode ser concedida independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo.',
  },
  {
    prompt:
      'Qual recurso é cabível, em regra, contra decisão interlocutória que concede ou nega tutela provisória?',
    options: [
      'Apelação.',
      'Recurso ordinário constitucional.',
      'Agravo de instrumento.',
      'Embargos de divergência.',
    ],
    answer: 2,
    explanation:
      'O art. 1.015, inciso I, do CPC prevê o agravo de instrumento contra decisões interlocutórias que versarem sobre tutelas provisórias.',
  },
  {
    prompt:
      'Durante o andamento do processo, qual é a regra sobre a eficácia da tutela provisória já concedida?',
    options: [
      'Ela se torna definitiva e não pode mais ser revista pelo juízo.',
      'Ela perde a eficácia automaticamente após 30 dias.',
      'Ela fica suspensa até a apresentação da contestação.',
      'Ela conserva sua eficácia, mas pode ser revogada ou modificada a qualquer tempo.',
    ],
    answer: 3,
    explanation:
      'Conforme o art. 296 do CPC, a tutela provisória conserva sua eficácia na pendência do processo, mas pode ser revogada ou modificada a qualquer tempo.',
  },
  {
    prompt:
      'Após a concessão de tutela antecipada requerida em caráter antecedente, o que deve fazer a parte autora para dar continuidade ao pedido final?',
    options: [
      'Aditar a petição inicial, complementando a argumentação e confirmando o pedido de tutela final, no prazo legal.',
      'Aguardar obrigatoriamente o trânsito em julgado para apresentar o pedido final.',
      'Desistir da ação principal para manter a tutela automaticamente.',
      'Apresentar contestação no lugar da parte ré.',
    ],
    answer: 0,
    explanation:
      'O art. 303, § 1º, inciso I, do CPC prevê o aditamento da petição inicial, com complementação da argumentação e confirmação do pedido de tutela final, no prazo legal.',
  },
];

function isQuestion(value: unknown): value is StudyQuestion {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.prompt === 'string' &&
    item.prompt.trim().length > 0 &&
    Array.isArray(item.options) &&
    item.options.length === 4 &&
    item.options.every(
      (option) => typeof option === 'string' && option.trim().length > 0,
    ) &&
    typeof item.answer === 'number' &&
    Number.isInteger(item.answer) &&
    item.answer >= 0 &&
    item.answer < 4 &&
    typeof item.explanation === 'string' &&
    item.explanation.trim().length > 0
  );
}

function loadQuestionBank() {
  try {
    const savedQuestions = window.localStorage.getItem(QUESTION_STORAGE_KEY);
    if (savedQuestions === null) {
      return { questions: INITIAL_QUESTIONS, error: null };
    }

    const parsed: unknown = JSON.parse(savedQuestions);
    if (
      !Array.isArray(parsed) ||
      parsed.length === 0 ||
      !parsed.every(isQuestion)
    ) {
      return {
        questions: INITIAL_QUESTIONS,
        error: 'O banco salvo está inválido; o treino está usando as questões iniciais.',
      };
    }
    return { questions: parsed, error: null };
  } catch {
    return {
      questions: INITIAL_QUESTIONS,
      error: 'Não foi possível ler o banco de questões deste navegador.',
    };
  }
}

function shuffledOrder(questionCount: number) {
  const order = Array.from({ length: questionCount }, (_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  return order;
}

export function StudyQuiz() {
  const [storedBank] = useState(loadQuestionBank);
  const [questions, setQuestions] = useState(storedBank.questions);
  const [storageError, setStorageError] = useState<string | null>(storedBank.error);
  const [adminOpen, setAdminOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [order, setOrder] = useState(() =>
    Array.from({ length: storedBank.questions.length }, (_, index) => index),
  );
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const question = questions[order[questionIndex]];
  const hasAnswered = Object.prototype.hasOwnProperty.call(answers, questionIndex);
  const correctCount = Object.entries(answers).filter(
    ([index, answer]) => questions[order[Number(index)]].answer === answer,
  ).length;

  const addQuestion = (newQuestion: StudyQuestion) => {
    const updatedQuestions = [...questions, newQuestion];
    try {
      window.localStorage.setItem(
        QUESTION_STORAGE_KEY,
        JSON.stringify(updatedQuestions),
      );
      setQuestions(updatedQuestions);
      setOrder(shuffledOrder(updatedQuestions.length));
      setQuestionIndex(0);
      setSelectedAnswer(null);
      setAnswers({});
      setStarted(false);
      setFinished(false);
      setStorageError(null);
      return true;
    } catch {
      setStorageError(
        'Não foi possível salvar. Verifique o espaço e as permissões do navegador.',
      );
      return false;
    }
  };

  const startTraining = () => {
    setOrder(shuffledOrder(questions.length));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers({});
    setFinished(false);
    setStarted(true);
  };

  if (adminOpen) {
    return (
      <StudyAdminPanel
        questionsCount={questions.length}
        storageError={storageError}
        onAddQuestion={addQuestion}
        onClose={() => setAdminOpen(false)}
      />
    );
  }

  const submitAnswer = () => {
    if (selectedAnswer === null || hasAnswered) return;
    setAnswers((current) => ({ ...current, [questionIndex]: selectedAnswer }));
  };

  const moveToQuestion = (nextIndex: number) => {
    setQuestionIndex(nextIndex);
    setSelectedAnswer(answers[nextIndex] ?? null);
  };

  if (!started) {
    return (
      <section className="mb-8 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-7">
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-neutral-500">
          Pratique seus conhecimentos
        </p>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-medium sm:text-2xl">Treino de questões</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600">
              {questions.length} questões de Processo Civil, com alternativas,
              comentários e resultado ao final.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-neutral-300 px-5 text-sm transition-colors hover:bg-neutral-100"
            >
              Área do ADM
            </button>
            <button
              type="button"
              onClick={startTraining}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-neutral-800 px-5 text-sm transition-colors hover:bg-neutral-900 hover:text-white"
            >
              Iniciar treino
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        {storageError && (
          <p className="mt-4 text-sm text-rose-700" role="alert">
            {storageError}
          </p>
        )}
      </section>
    );
  }

  if (finished) {
    return (
      <section
        className="mb-8 rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm sm:p-9"
        aria-live="polite"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-neutral-300 text-neutral-800">
          <Check size={22} aria-hidden="true" />
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
          Treino concluído
        </p>
        <h2 className="mt-2 text-2xl font-medium">
          {correctCount} de {questions.length} acertos
        </h2>
        <p className="mt-2 text-sm text-neutral-600">
          Revise os comentários ou embaralhe as questões para tentar novamente.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-neutral-300 px-5 text-sm transition-colors hover:bg-neutral-100"
          >
            Área do ADM
          </button>
          <button
            type="button"
            onClick={() => {
              setFinished(false);
              moveToQuestion(0);
            }}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-neutral-300 px-5 text-sm transition-colors hover:bg-neutral-100"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Rever questões
          </button>
          <button
            type="button"
            onClick={startTraining}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-neutral-900 px-5 text-sm text-white transition-opacity hover:opacity-80"
          >
            <RotateCcw size={16} aria-hidden="true" />
            Refazer treino
          </button>
        </div>
      </section>
    );
  }

  const answeredCount = Object.keys(answers).length;

  return (
    <section className="mb-8 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Processo Civil · Questão {questionIndex + 1} de {questions.length}
          </p>
          <p className="mt-1 text-sm text-neutral-600">
            {answeredCount} de {questions.length} respondidas
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            className="text-xs text-neutral-600 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950"
          >
            Área do ADM
          </button>
          <button
            type="button"
            onClick={startTraining}
            className="text-xs text-neutral-600 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950"
          >
            Reiniciar treino
          </button>
        </div>
      </div>

      <div
        className="mt-4 h-0.5 overflow-hidden bg-neutral-200"
        role="progressbar"
        aria-label="Progresso do treino"
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuenow={answeredCount}
      >
        <span
          className="block h-full bg-neutral-900 transition-[width] duration-300"
          style={{ width: `${(answeredCount / questions.length) * 100}%` }}
        />
      </div>

      <h2 className="mt-6 text-base font-medium leading-relaxed sm:text-lg">
        {question.prompt}
      </h2>

      <div className="mt-5 space-y-2.5">
        {question.options.map((option, index) => {
          const isCorrect = index === question.answer;
          const isSelected = selectedAnswer === index;
          const resultStyle = hasAnswered
            ? isCorrect
                ? 'border-emerald-600/50 bg-emerald-50 text-emerald-950'
              : isSelected
                  ? 'border-rose-600/50 bg-rose-50 text-rose-950'
                : ''
            : '';

          return (
            <button
              key={option}
              type="button"
              onClick={() => !hasAnswered && setSelectedAnswer(index)}
              disabled={hasAnswered}
              aria-pressed={isSelected}
              className={`flex w-full items-start gap-3 rounded-lg border border-neutral-200 bg-white p-3 text-left text-sm leading-relaxed text-neutral-800 transition-colors hover:border-neutral-400 disabled:cursor-default sm:p-4 ${isSelected && !hasAnswered ? 'border-neutral-900 bg-neutral-50 text-neutral-950' : ''} ${resultStyle}`}
            >
              <span
                className={`relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${isSelected && !hasAnswered ? 'border-blue-500' : 'border-neutral-300'}`}
              >
                <span className={isSelected && !hasAnswered ? 'text-blue-200' : ''}>
                  {String.fromCharCode(65 + index)}
                </span>
                {isSelected && !hasAnswered && (
                  <X
                    className="absolute text-blue-600"
                    size={15}
                    aria-hidden="true"
                  />
                )}
              </span>
              <span className="flex-1">{option}</span>
              {hasAnswered && isCorrect && (
                <Check className="mt-1 shrink-0" size={17} aria-hidden="true" />
              )}
              {hasAnswered && isSelected && !isCorrect && (
                <X className="mt-1 shrink-0" size={17} aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <div
          className="mt-4 rounded-lg border-l-2 border-neutral-800 bg-neutral-50 px-4 py-3 text-sm leading-relaxed text-neutral-700"
          role="status"
        >
          <p className="font-medium text-neutral-950">
            {answers[questionIndex] === question.answer
              ? 'Resposta correta'
              : 'Resposta incorreta'}
          </p>
          <p className="mt-1">{question.explanation}</p>
        </div>
      )}

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-neutral-200 pt-4">
        <button
          type="button"
          onClick={() => moveToQuestion(Math.max(0, questionIndex - 1))}
          disabled={questionIndex === 0}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-neutral-300 px-4 text-sm transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Anterior
        </button>

        {!hasAnswered ? (
          <button
            type="button"
            onClick={submitAnswer}
            disabled={selectedAnswer === null}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-neutral-900 px-4 text-sm text-white transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Responder
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (questionIndex === questions.length - 1) {
                setFinished(true);
              } else {
                moveToQuestion(questionIndex + 1);
              }
            }}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-neutral-900 px-4 text-sm text-white transition-opacity hover:opacity-80"
          >
            {questionIndex === questions.length - 1
              ? 'Ver resultado'
              : 'Próxima questão'}
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
