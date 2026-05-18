import { useLocation, useNavigate } from 'react-router-dom'

interface ResultState {
  totalHits?: number
  totalErrors?: number
}

export default function Result() {
  const navigate = useNavigate()
  const { state } = useLocation()
  
  const resultData = state as ResultState | null
  const hitsCount = resultData?.totalHits ?? 0
  const errorsCount = resultData?.totalErrors ?? 0
  const sum = hitsCount + errorsCount
  
  const hitRate = sum === 0 ? 0 : (hitsCount / sum) * 100

  const getFeedbackMessage = () => {
    if (hitRate === 100) return 'Perfeito! Você gabaritou!'
    if (hitRate >= 70) return 'Mandou muito bem! Quase perfeito.'
    if (hitRate >= 40) return 'Foi razoável, mas dá pra melhorar.'
    return 'Eita... Acho melhor revisar o conteúdo!'
  }

  return (
    <div className="min-h-screen bg-quiz-dark flex items-center justify-center p-6">
      <div className="bg-white max-w-sm w-full rounded-[2rem] p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
        {/* Decorative header */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-quiz-yellow"></div>
        
        <h1 className="text-quiz-purple text-3xl font-black mt-2 mb-6">
          Fim de Jogo!
        </h1>

        <div className="flex gap-6 mb-8 w-full justify-center">
          <div className="flex flex-col items-center bg-gray-50 p-4 rounded-xl flex-1 shadow-inner border border-gray-100">
            <span className="text-green-500 text-4xl font-extrabold">{hitsCount}</span>
            <span className="text-gray-500 text-sm font-semibold mt-1 uppercase tracking-wider">Acertos</span>
          </div>
          <div className="flex flex-col items-center bg-gray-50 p-4 rounded-xl flex-1 shadow-inner border border-gray-100">
            <span className="text-red-500 text-4xl font-extrabold">{errorsCount}</span>
            <span className="text-gray-500 text-sm font-semibold mt-1 uppercase tracking-wider">Erros</span>
          </div>
        </div>

        <p className="text-quiz-dark text-xl font-bold mb-8 min-h-[3rem] flex items-center justify-center">
          {getFeedbackMessage()}
        </p>

        <button
          onClick={() => navigate('/')}
          className="w-full bg-quiz-purple text-quiz-yellow py-4 rounded-full font-bold text-lg hover:bg-quiz-dark active:scale-95 transition-all shadow-lg"
        >
          Jogar Novamente
        </button>
      </div>
    </div>
  )
}