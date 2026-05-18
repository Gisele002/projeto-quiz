import { useNavigate } from 'react-router-dom'
import LogoQuiz from '../assets/Logo-Quiz.svg'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-quiz-dark flex flex-col justify-center px-8 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-quiz-purple rounded-full blur-[80px] opacity-40"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-quiz-yellow rounded-full blur-[80px] opacity-20"></div>

      <div className="z-10 flex flex-col items-center text-center">
        <img src={LogoQuiz} alt="Quiz Logo" className="w-48 mb-2 animate-bounce" />
        
        <h1 className="text-quiz-yellow text-6xl font-extrabold mt-6 tracking-widest drop-shadow-lg">
          O GRANDE QUIZ
        </h1>
        
        <p className="text-white mt-6 mb-12 max-w-sm text-xl font-medium leading-relaxed opacity-90">
          Prepare-se para o desafio definitivo! Prove seus conhecimentos gerais agora.
        </p>
        
        <div className="w-full max-w-sm space-y-5">
          <button
            onClick={() => navigate('/quiz')}
            className="w-full bg-quiz-yellow text-quiz-dark py-5 rounded-2xl text-2xl font-black shadow-[0_8px_0_#d4ac0d] hover:translate-y-1 hover:shadow-[0_4px_0_#d4ac0d] transition-all"
          >
            JOGAR AGORA
          </button>
          
          <button
            onClick={() => navigate('/admin')}
            className="w-full bg-quiz-purple text-white py-4 rounded-2xl text-lg font-bold shadow-[0_6px_0_#4a235a] hover:translate-y-1 hover:shadow-[0_3px_0_#4a235a] transition-all"
          >
            Painel do Professor
          </button>
        </div>
      </div>
    </div>
  )
}