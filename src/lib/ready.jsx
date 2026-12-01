import { createContext, useContext } from 'react'

// true once the intro preloader has finished
export const ReadyContext = createContext(true)
export const useReady = () => useContext(ReadyContext)
