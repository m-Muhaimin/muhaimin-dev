import React from 'react'

export default function TerminalOutput({ output }){
  const { type, content } = output

  if(type === 'command') return <div className="text-green-200">{content}</div>
  if(type === 'system') return <div className="text-sm text-green-400">{content}</div>
  if(type === 'error') return <div className="text-red-400">{content}</div>
  if(type === 'help') {
    return (
      <div className="text-xs text-green-200">
        {Object.entries(content).map(([k,v])=> (
          <div key={k}><span className="font-bold">{k}</span>: {v}</div>
        ))}
      </div>
    )
  }
  if(type === 'about') {
    return (
      <div className="text-sm text-green-200">
        <div className="font-bold">{content.name} — {content.title}</div>
        {content.bio.map((line, idx)=>(<div key={idx}>{line}</div>))}
      </div>
    )
  }
  if(type === 'skills'){
    return (
      <div className="text-sm text-green-200">
        {Object.entries(content).map(([cat, arr])=>(
          <div key={cat}><span className="font-bold">{cat}:</span> {arr.join(', ')}</div>
        ))}
      </div>
    )
  }
  if(type === 'projects'){
    return (
      <div className="text-sm text-green-200 space-y-2">
        {content.map((p,i)=>(
          <div key={i}>
            <div className="font-bold">{p.name}</div>
            <div className="text-xs">{p.description}</div>
            <div className="text-xs italic">Tech: {p.tech.join(', ')}</div>
          </div>
        ))}
      </div>
    )
  }
  if(type === 'contact'){
    return (
      <div className="text-sm text-green-200">
        <div>Email: {content.email}</div>
        <div>GitHub: {content.github}</div>
      </div>
    )
  }

  return null
}
