'use client'
import { ThemeProvider, useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'
import { Toaster } from 'sonner'
import { useEffect, useState, type ReactNode } from 'react'

function Messages(){
  const {theme}=useTheme()
  return <Toaster position="top-center" theme={theme==='dark'?'dark':'light'} richColors />
}
export function PortfolioTheme({children}:{children:ReactNode}){
  return <ThemeProvider attribute="class" storageKey="nkr-theme" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
    <Messages/>{children}
  </ThemeProvider>
}
export function ThemeSwitch(){
  const {theme,setTheme}=useTheme()
  const [ready,setReady]=useState(false)
  useEffect(()=>setReady(true),[])
  const dark=ready && theme==='dark'
  return <button type="button" onClick={()=>setTheme(dark?'light':'dark')}
    aria-label={dark?'Switch to light mode':'Switch to dark mode'}
    className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-tint text-brand text-sm font-semibold">
    {dark?<Sun size={17}/>:<Moon size={17}/>}{dark?'Light':'Dark'}
  </button>
}
