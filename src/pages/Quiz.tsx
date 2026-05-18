import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Question } from '../data/quizData'

export default function Quiz() {
  const navigate = useNavigate()
  const [data, setData] = useState<Question[]>([])
  const [step, setStep] = useState(0)
  const [acertos, setAcertos] = useState(0)

  const [escolha, setEscolha] = useState<string | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem('@quiz_questions')
    if (raw) setData(JSON.parse(raw))
  }, [])

  const handleOpcao = (op: string) => {
    if (escolha) return
    setEscolha(op)

    const isCorrect = op.trim() === data[step].answer.trim()
    if (isCorrect) setAcertos(prev => prev + 1)

    setTimeout(() => {
      if (step + 1 < data.length) {
        setStep(step + 1)
        setEscolha(null)
      } else {
        const erros = data.length - (isCorrect ? acertos + 1 : acertos)
        navigate('/resultado', { 
          state: { 
            totalHits: isCorrect ? acertos + 1 : acertos, 
            totalErrors: erros 
          } 
        })
      }
    }, 1500)
  }

  if (data.length === 0) {
    return (
      <div className="min-h-screen bg-quiz-dark flex items-center justify-center p-6 text-center">
        <p className="text-quiz-yellow text-xl font-bold">Nenhuma pergunta encontrada.</p>
      </div>
    )
  }

  const q = data[step]

  return (
    <div className="min-h-screen bg-quiz-dark p-6 flex flex-col pt-12">
      <div className="flex justify-between items-center mb-10 max-w-2xl mx-auto w-full">
        <div className="bg-white/10 px-6 py-2 rounded-full text-white font-bold tracking-widest border border-white/20">
          {step + 1} DE {data.length}
        </div>
        <div className="text-quiz-yellow font-black italic text-2xl uppercase">Quiz!</div>
      </div>

      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full">
        {/* Question Bubble */}
        <div className="bg-white p-8 rounded-3xl rounded-tl-none shadow-[10px_10px_0px_#f4d03f] mb-12 relative">
          <p className="text-quiz-dark text-2xl font-extrabold leading-relaxed">
            {q.question}
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {q.options.map((op, i) => {
            let cx = "p-6 rounded-3xl flex items-center justify-center text-center font-bold text-lg min-h-[110px] transition-all transform shadow-xl border-2 "
            
            if (!escolha) {
              cx += "bg-quiz-purple text-white border-transparent hover:-translate-y-2 hover:bg-[#7d4eb8] cursor-pointer"
            } else {
              if (op === q.answer) {
                cx += "bg-green-500 text-white border-green-300 scale-[1.03] z-10"
              } else if (op === escolha) {
                cx += "bg-red-500 text-white border-red-300 opacity-90"
              } else {
                cx += "bg-quiz-purple/30 text-white/50 border-transparent grayscale"
              }
            }

            return (
              <button key={i} onClick={() => handleOpcao(op)} disabled={!!escolha} className={cx}>
                {op}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}