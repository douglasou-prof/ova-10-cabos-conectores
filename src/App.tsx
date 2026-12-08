import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Cable,
  Check,
  CheckCircle2,
  ListChecks,
  Table,
  Trophy,
  XCircle,
} from 'lucide-react'
import { ConnectorArt } from './ConnectorArt'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
  StatBox,
} from './components/ui'
import { ovaConfig } from './ova.config'
import {
  CONNECTORS,
  POINTS_PER_QUESTION,
  TOTAL_QUESTIONS,
  buildQuestion,
  type QuestionKind,
} from './connectors'

const KINDS: QuestionKind[] = ['name', 'function', 'speed']
const STEP_LABELS: Record<QuestionKind, string> = {
  name: 'Nome',
  function: 'Função',
  speed: 'Velocidade ou uso',
}

const answerKey = (connector: number, step: number) => `${connector}-${step}`

export default function App() {
  const [connectorIndex, setConnectorIndex] = useState(0)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const connector = CONNECTORS[connectorIndex]
  const kind = KINDS[step]
  const question = useMemo(() => buildQuestion(connectorIndex, kind), [connectorIndex, kind])
  const key = answerKey(connectorIndex, step)
  const answer = answers[key]
  const answered = answer !== undefined
  const isCorrect = answered && answer === question.correctIndex
  const nameRevealed = answers[answerKey(connectorIndex, 0)] !== undefined

  const answeredCount = Object.keys(answers).length
  const correctCount = useMemo(() => {
    let total = 0
    CONNECTORS.forEach((_, ci) => {
      KINDS.forEach((k, si) => {
        const value = answers[answerKey(ci, si)]
        if (value !== undefined && value === buildQuestion(ci, k).correctIndex) total += 1
      })
    })
    return total
  }, [answers])

  const choose = (optionIndex: number) => {
    if (answered) return
    setAnswers((current) => ({ ...current, [key]: optionIndex }))
    if (optionIndex === question.correctIndex) {
      setScore((value) => value + POINTS_PER_QUESTION)
    }
  }

  const advance = () => {
    if (!answered) return
    if (step < 2) {
      setStep(step + 1)
      return
    }
    if (connectorIndex < CONNECTORS.length - 1) {
      setConnectorIndex(connectorIndex + 1)
      setStep(0)
      return
    }
    setFinished(true)
  }

  const restart = () => {
    setConnectorIndex(0)
    setStep(0)
    setAnswers({})
    setScore(0)
    setFinished(false)
  }

  const nextLabel =
    step < 2
      ? 'Próxima pergunta'
      : connectorIndex < CONNECTORS.length - 1
        ? 'Próximo conector'
        : 'Ver tabela-resumo'

  const percent = Math.round((correctCount / TOTAL_QUESTIONS) * 100)

  return (
    <Layout>
      <div className="mb-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">Hardware · Cabos e conectores</span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.tituloCurto}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={score} total={TOTAL_QUESTIONS * POINTS_PER_QUESTION} />
          <span className="chip bg-slate-100 text-slate-700">
            Acertos: {correctCount}/{TOTAL_QUESTIONS}
          </span>
        </div>
      </div>

      <Card className="mb-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <Progress value={answeredCount} max={TOTAL_QUESTIONS} label="Perguntas respondidas" />
          </div>
          <ol className="flex flex-wrap gap-1.5" aria-label="Progresso nos 8 cartões de conectores">
            {CONNECTORS.map((item, index) => {
              const done = index < connectorIndex || finished
              const current = index === connectorIndex && !finished
              return (
                <li key={item.id}>
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-lg text-[11px] font-black sm:h-8 sm:w-8 sm:text-xs ${
                      done
                        ? 'bg-emerald-100 text-emerald-700'
                        : current
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-100 text-slate-500'
                    }`}
                    aria-label={`Cartão ${index + 1} de 8: ${done ? 'concluído' : current ? 'em andamento' : 'pendente'}`}
                  >
                    {done ? <Check size={14} aria-hidden="true" /> : index + 1}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </Card>

      {finished ? (
        <div className="space-y-4">
          <Card className="border-emerald-200 bg-emerald-50">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white">
                <Trophy size={26} aria-hidden="true" />
              </span>
              <div className="flex-1">
                <p className="text-lg font-black text-emerald-900">
                  Você concluiu os 8 cartões com {score} de {TOTAL_QUESTIONS * POINTS_PER_QUESTION} pontos!
                </p>
                <p className="text-sm text-emerald-800">
                  {percent === 100
                    ? 'Desempenho perfeito: você reconhece forma, função e velocidade de todos os conectores.'
                    : percent >= 70
                      ? `Você acertou ${percent}% das perguntas. Revise a tabela abaixo e tente novamente para chegar aos 100%.`
                      : `Você acertou ${percent}% das perguntas. Use a tabela abaixo para estudar cada conector e refaça o desafio.`}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:w-56">
                <StatBox label="Acertos" value={`${correctCount}/${TOTAL_QUESTIONS}`} tone="good" />
                <StatBox label="Pontos" value={`${score}/${TOTAL_QUESTIONS * POINTS_PER_QUESTION}`} />
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <RestartButton onClick={restart} />
            </div>
          </Card>

          <Card>
            <SectionTitle
              icon={<Table size={18} />}
              title="Tabela-resumo dos conectores"
              hint="Consulte nome, função, velocidade e onde cada conector é usado"
            />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                    <th scope="col" className="border-b border-slate-200 px-2 py-2 font-extrabold">
                      Conector
                    </th>
                    <th scope="col" className="border-b border-slate-200 px-2 py-2 font-extrabold">
                      Função
                    </th>
                    <th scope="col" className="border-b border-slate-200 px-2 py-2 font-extrabold">
                      Velocidade / característica
                    </th>
                    <th scope="col" className="border-b border-slate-200 px-2 py-2 font-extrabold">
                      Onde é usado
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CONNECTORS.map((item) => (
                    <tr key={item.id} className="align-middle hover:bg-slate-50">
                      <th scope="row" className="border-b border-slate-100 px-2 py-2 text-left">
                        <span className="flex items-center gap-2">
                          <span className="grid h-12 w-20 shrink-0 place-items-center rounded-lg bg-slate-100">
                            <ConnectorArt
                              id={item.id}
                              label={`Ilustração do conector ${item.name}`}
                              className="h-10 w-16"
                            />
                          </span>
                          <span>
                            <span className="block text-sm font-black text-slate-900">{item.name}</span>
                            <span className="block text-[11px] font-semibold text-slate-500">{item.full}</span>
                          </span>
                        </span>
                      </th>
                      <td className="border-b border-slate-100 px-2 py-2 text-slate-700">{item.function}</td>
                      <td className="border-b border-slate-100 px-2 py-2 text-slate-700">{item.speed}</td>
                      <td className="border-b border-slate-100 px-2 py-2 text-slate-600">{item.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-1 text-[11px] font-semibold text-slate-500 sm:hidden">
              Deslize a tabela para o lado para ver todas as colunas.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Dica de manutenção: antes de comprar um cabo, confira o padrão do conector (HDMI, DP, USB-C), a versão do
              cabo e a velocidade suportada pelo equipamento — um cabo de versão antiga limita a imagem ou a velocidade
              mesmo em portas modernas.
            </p>
          </Card>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="lg:sticky lg:top-24 lg:self-start">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <SectionTitle icon={<Cable size={18} />} title={`Cartão ${connectorIndex + 1} de ${CONNECTORS.length}`} hint="Observe a forma e os contatos" />
              <span className="chip bg-slate-100 text-slate-700">
                <ListChecks size={13} aria-hidden="true" /> {answeredCount}/{TOTAL_QUESTIONS} respondidas
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[radial-gradient(circle_at_center,#e2e8f0_1px,transparent_1px)] bg-[length:18px_18px] p-4">
              <ConnectorArt
                id={connector.id}
                label={`Ilustração do conector ${connectorIndex + 1} de 8, ainda não identificado`}
                className="mx-auto h-auto w-full max-w-xs"
              />
            </div>

            <div className="mt-3">
              {nameRevealed ? (
                <Feedback status="info" title={`Conector identificado: ${connector.name}`}>
                  {connector.full}
                </Feedback>
              ) : (
                <Hint>
                  Repare no formato do corpo, no número de contatos e se existe uma trava. Cada pergunta vale{' '}
                  {POINTS_PER_QUESTION} pontos.
                </Hint>
              )}
            </div>
          </Card>

          <Card>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <SectionTitle
                icon={<ListChecks size={18} />}
                title={`Pergunta ${step + 1} de 3 · ${STEP_LABELS[kind]}`}
                hint="Escolha uma alternativa para ver o feedback"
              />
              <RestartButton onClick={restart} />
            </div>

            <p className="text-base font-extrabold text-slate-900">{question.prompt}</p>

            <div role="radiogroup" aria-label={question.prompt} className="mt-3 space-y-2">
              {question.options.map((option, index) => {
                const chosen = answered && answer === index
                const showCorrect = answered && index === question.correctIndex
                const showWrong = answered && chosen && index !== question.correctIndex
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={chosen}
                    disabled={answered}
                    onClick={() => choose(index)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm font-semibold transition ${
                      showCorrect
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                        : showWrong
                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                          : answered
                            ? 'border-slate-200 bg-white text-slate-500 opacity-70'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50'
                    }`}
                  >
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-black ${
                        showCorrect
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : showWrong
                            ? 'border-rose-500 bg-rose-500 text-white'
                            : 'border-slate-300 bg-white text-slate-600'
                      }`}
                      aria-hidden="true"
                    >
                      {showCorrect ? (
                        <CheckCircle2 size={14} />
                      ) : showWrong ? (
                        <XCircle size={14} />
                      ) : (
                        String.fromCharCode(65 + index)
                      )}
                    </span>
                    <span className="leading-snug">{option}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-3" aria-live="polite">
              {answered ? (
                isCorrect ? (
                  <Feedback status="correct" title="Resposta correta!">
                    {question.explanation}
                  </Feedback>
                ) : (
                  <Feedback status="wrong" title={`Quase! A resposta certa é: ${question.options[question.correctIndex]}`}>
                    {question.explanation}
                  </Feedback>
                )
              ) : (
                <Hint>Leia as quatro alternativas com calma: só uma descreve este conector.</Hint>
              )}
            </div>

            <div className="mt-3">
              <PrimaryButton onClick={advance} disabled={!answered} className="w-full" aria-label={nextLabel}>
                {nextLabel} <ArrowRight size={16} aria-hidden="true" />
              </PrimaryButton>
            </div>
          </Card>
        </div>
      )}
    </Layout>
  )
}
