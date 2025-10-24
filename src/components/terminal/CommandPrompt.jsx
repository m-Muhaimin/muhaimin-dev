import React, { useState, useEffect, useRef } from 'react'

export default function CommandPrompt({ onExecute, commands = [], history = [] }){
  const [value, setValue] = useState('')
  const inputRef = useRef(null)
  const [hIndex, setHIndex] = useState(null)

  useEffect(()=>{
    inputRef.current?.focus()
  },[])

  const submit = (e) => {
    e.preventDefault()
    if(!value) return
    onExecute(value)
    setValue('')
    setHIndex(null)
  }

  const onKeyDown = (e) => {
    if(e.key === 'ArrowUp'){
      e.preventDefault()
      setHIndex(i => {
        const next = (i === null ? history.length-1 : Math.max(0, i-1))
        setValue(history[next] || '')
        return next
      })
    } else if(e.key === 'ArrowDown'){
      e.preventDefault()
      setHIndex(i => {
        if(i === null) return null
        const next = Math.min(history.length-1, i+1)
        setValue(history[next] || '')
        return next
      })
    } else if(e.key === 'Tab'){
      e.preventDefault()
      // simple suggestion: match commands by prefix
      const match = commands.find(c=> c.startsWith(value.trim()))
      if(match) setValue(match)
    }
  }

  return (
    <form onSubmit={submit} className="mt-2">
      <label className="sr-only">Terminal input</label>
      <div className="flex items-center gap-2">
        <div className="font-mono text-green-300">$</div>
        <input
          ref={inputRef}
          value={value}
          onChange={e=>setValue(e.target.value)}
          onKeyDown={onKeyDown}
          className="flex-1 bg-transparent outline-none placeholder:italic"
          placeholder="type a command (help)"
          autoComplete="off"
        />
        <button className="text-xs px-2 py-1 border rounded border-green-600/30 text-green-200">run</button>
      </div>
    </form>
  )
}
