import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Question } from '../data/quizData'

export default function AdminQuestions() {
  const navigate = useNavigate()
  const [quizList, setQuizList] = useState<Question[]>([])
  const [statement, setStatement] = useState('')
  const [choices, setChoices] = useState(['', '', '', ''])
  const [correctChoice, setCorrectChoice] = useState('')

  useEffect(() => {
    const data = localStorage.getItem('@quiz_questions')
    if (data) setQuizList(JSON.parse(data))
  }, [])

  const registerQuestion = () => {
    if (!statement.trim()) return alert('Por favor, insira o enunciado.')
    if (choices.some(c => !c.trim())) return alert('Todas as 4 alternativas devem ser preenchidas.')
    if (!correctChoice.trim()) return alert('A resposta correta não pode ficar em branco.')

    const nova: Question = {
      id: Math.random(),
      question: statement,
      options: choices,
      answer: correctChoice,
    }

    const newList = [...quizList, nova]
    setQuizList(newList)
    localStorage.setItem('@quiz_questions', JSON.stringify(newList))

    setStatement('')
    setChoices(['', '', '', ''])
    setCorrectChoice('')
    alert('Prontinho! Pergunta registrada.')
  }

  return (
    <div className="min-h-screen bg-quiz-dark p-6 pb-20">
      <nav className="flex items-center justify-between mb-10 max-w-4xl mx-auto">
        <button onClick={() => navigate('/')} className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all">
          <span className="text-2xl">🔙</span>
        </button>
        <h1 className="text-white text-xl font-bold tracking-widest bg-quiz-purple px-6 py-2 rounded-full border border-white/20">
          PAINEL DE CONTROLE
        </h1>
        <div className="w-12"></div>
      </nav>

      <div className="max-w-2xl mx-auto space-y-8">
        <div className="bg-white p-6 rounded-3xl shadow-xl border-b-4 border-quiz-purple">
          <label className="block text-quiz-dark font-black text-lg mb-2 uppercase">1. Enunciado da Pergunta</label>
          <textarea
            rows={3}
            className="w-full bg-gray-100 p-4 rounded-xl text-quiz-dark font-medium outline-none border-2 border-transparent focus:border-quiz-purple resize-none"
            placeholder="Ex: Qual é a capital do Brasil?"
            value={statement}
            onChange={e => setStatement(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {choices.map((c, i) => (
            <div key={i} className="bg-quiz-purple p-5 rounded-3xl flex flex-col shadow-lg border border-white/10">
              <label className="text-white/70 text-sm font-bold mb-2 uppercase tracking-wide">Alternativa {i + 1}</label>
              <input
                className="bg-white/20 text-white placeholder-white/40 p-3 rounded-lg outline-none focus:ring-2 focus:ring-quiz-yellow font-medium"
                placeholder="..."
                value={c}
                onChange={e => {
                  const arr = [...choices]
                  arr[i] = e.target.value
                  setChoices(arr)
                }}
              />
            </div>
          ))}
        </div>

        <div className="bg-quiz-yellow p-6 rounded-3xl shadow-xl flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1 w-full">
            <label className="block text-quiz-dark font-black text-lg mb-2 uppercase">Resposta Correta</label>
            <input
              className="w-full bg-white/50 text-quiz-dark font-bold p-4 rounded-xl outline-none focus:bg-white"
              placeholder="Cole aqui a alternativa exata"
              value={correctChoice}
              onChange={e => setCorrectChoice(e.target.value)}
            />
          </div>
          <button
            onClick={registerQuestion}
            className="w-full md:w-auto bg-quiz-dark text-quiz-yellow px-8 py-4 mt-6 md:mt-8 rounded-2xl font-black text-xl hover:scale-105 transition-transform"
          >
            ADICIONAR
          </button>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-8 border-t border-white/10">
          <span className="bg-white/10 text-quiz-yellow px-4 py-2 rounded-full font-bold">
            Total de Questões: {quizList.length}
          </span>
          {quizList.length > 0 && (
            <button
              onClick={() => {
                if(confirm('Tem certeza que deseja apagar todas as perguntas?')) {
                  localStorage.removeItem('@quiz_questions')
                  setQuizList([])
                }
              }}
              className="bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500 hover:text-white px-4 py-2 rounded-full font-bold transition-all"
            >
              Limpar Tudo
            </button>
          )}
        </div>
      </div>
    </div>
  )
}