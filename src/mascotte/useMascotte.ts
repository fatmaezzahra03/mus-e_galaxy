import { useContext } from 'react'
import { MascotteContext, type MascotteContextValue } from './MascotteProvider'

export function useMascotte(): MascotteContextValue {
  const ctx = useContext(MascotteContext)
  if (!ctx) throw new Error('useMascotte doit être utilisé dans <MascotteProvider>')
  return ctx
}
