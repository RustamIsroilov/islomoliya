'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { localize, type ScriptMode } from '@/lib/transliterate'

const STORAGE_KEY = 'islomoliya-script'

const ScriptContext = createContext<{
  script: ScriptMode
  toggle: () => void
}>({ script: 'lotin', toggle: () => {} })

export function ScriptProvider({ children }: { children: React.ReactNode }) {
  const [script, setScript] = useState<ScriptMode>('lotin')

  useEffect(() => {
    Promise.resolve().then(() => {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'lotin' || saved === 'kirill') setScript(saved)
    })
  }, [])

  function toggle() {
    setScript((prev) => {
      const next = prev === 'lotin' ? 'kirill' : 'lotin'
      localStorage.setItem(STORAGE_KEY, next)
      return next
    })
  }

  return <ScriptContext.Provider value={{ script, toggle }}>{children}</ScriptContext.Provider>
}

export function useScript() {
  return useContext(ScriptContext)
}

/** Matnni joriy skriptga (lotin/kirill) qarab qaytaruvchi qulay hook. */
export function useLocalize() {
  const { script } = useScript()
  return (text: string | null | undefined) => localize(text, script)
}
