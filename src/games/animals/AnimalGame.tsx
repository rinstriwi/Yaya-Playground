import { useState } from 'react'
import QuizShell from '../../components/QuizShell'
import AnimalQuizImage from './AnimalQuizImage'
import { animalQuizData } from './animalQuizData'

const shuffle = <T,>(items: readonly T[]) => [...items].sort(() => Math.random() - 0.5)
function build() {
  return shuffle(animalQuizData).slice(0, 5).map(item => ({
    item,
    options: shuffle([item, ...shuffle(animalQuizData.filter(animal => animal.id !== item.id)).slice(0, 3)]),
  }))
}

export default function AnimalGame() {
  const [questions, setQuestions] = useState(() => build())
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const done = index >= questions.length
  const question = questions[index]
  const restart = () => { setQuestions(build()); setIndex(0); setScore(0); setSelected(null) }

  if (done) return <QuizShell index={index} total={questions.length} score={score} question="" visual={null} options={[]} selected={null} correctId="" onAnswer={() => {}} onNext={() => {}} finished onRestart={restart}/>
  return <QuizShell index={index} total={questions.length} score={score} question="Ini hewan apa, ya?" visual={<AnimalQuizImage animalId={question.item.id} name={question.item.name} className="animal-quiz-image"/>} options={question.options.map(option => ({ id: option.id, label: option.name, visual: <AnimalQuizImage animalId={option.id} name={option.name} className="animal-answer-image"/> }))} selected={selected} correctId={question.item.id} onAnswer={id => { setSelected(id); if (id === question.item.id) setScore(current => current + 1) }} onNext={() => { setIndex(current => current + 1); setSelected(null) }} finished={false} onRetry={() => setSelected(null)} onRestart={restart}/>
}
