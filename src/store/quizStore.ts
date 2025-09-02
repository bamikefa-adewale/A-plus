import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Question {
  question: string
  options: string[]
  correct: number
  explanation: string
}

export interface QuizResults {
  score: number
  correctAnswers: number
  totalQuestions: number
  timeSpent: number
  questions: Question[]
  answers: number[]
  examType?: string
  exam?: string
  domain?: string
  completedAt: string
}

export interface QuizStore {
  // Current quiz state
  currentQuestions: Question[]
  currentAnswers: number[]
  currentExamType: string
  
  // Results history
  resultsHistory: QuizResults[]
  
  // Actions
  setCurrentQuestions: (questions: Question[]) => void
  setCurrentAnswers: (answers: number[]) => void
  setCurrentExamType: (examType: string) => void
  saveResults: (results: Omit<QuizResults, 'completedAt'>) => void
  clearCurrentQuiz: () => void
  clearHistory: () => void
}

export const useQuizStore = create<QuizStore>()(
  persist(
    (set) => ({
      // Initial state
      currentQuestions: [],
      currentAnswers: [],
      currentExamType: '',
      resultsHistory: [],
      
      // Actions
      setCurrentQuestions: (questions: Question[]) => 
        set({ currentQuestions: questions }),
      
      setCurrentAnswers: (answers: number[]) => 
        set({ currentAnswers: answers }),
      
      setCurrentExamType: (examType: string) => 
        set({ currentExamType: examType }),
      
      saveResults: (results: Omit<QuizResults, 'completedAt'>) => {
        const newResult: QuizResults = {
          ...results,
          exam: results.exam,
          domain: results.domain,
          completedAt: new Date().toISOString()
        }
        set((state) => ({
          resultsHistory: [newResult, ...state.resultsHistory]
        }))
      },
      
      clearCurrentQuiz: () => 
        set({ 
          currentQuestions: [], 
          currentAnswers: [], 
          currentExamType: '' 
        }),
      
      clearHistory: () => 
        set({ resultsHistory: [] })
    }),
    {
      name: 'quiz-storage', // localStorage key
      partialize: (state) => ({
        resultsHistory: state.resultsHistory
      }) // Only persist results history, not current quiz state
    }
  )
)
