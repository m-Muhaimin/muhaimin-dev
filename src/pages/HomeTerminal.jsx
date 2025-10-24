import React, { useState, useEffect, useRef } from 'react'
import { Terminal as TerminalIcon } from 'lucide-react'
import TerminalOutput from '../components/terminal/TerminalOutput'
import CommandPrompt from '../components/terminal/CommandPrompt'
import ASCIIBanner from '../components/terminal/ASCIIBanner'
import LabModal from '../components/LabModal'

const COMMANDS = {
  help: 'Display available commands',
  about: 'Learn about me',
  skills: 'View my technical skills',
  projects: 'Explore my portfolio',
  contact: 'Get in touch',
  clear: 'Clear terminal',
  github: 'Open GitHub profile',
  linkedin: 'Open LinkedIn profile',
  email: 'Copy email address',
  lab: 'Open Lab modal (experimental)'
};

const DEVELOPER_INFO = {
  name: 'M. Muhaimin',
  title: 'AI & Full-Stack Developer',
  email: 'hello@muhaimin.dev',
  github: 'https://github.com/M-Muhaimin',
  linkedin: 'https://linkedin.com/in/m-muhaimin',
  bio: [
    'Hey there 👋 I’m Muhaimin — an AI enthusiast and full-stack developer',
    'passionate about building intelligent applications and scalable systems.',
    '',
    'I build AI-driven SaaS tools, automation workflows, and developer utilities.'
  ],
  skills: {
    'Languages': ['Python', 'JavaScript/TypeScript', 'C++', 'Go'],
    'AI/ML': ['PyTorch', 'Hugging Face', 'LangChain', 'OpenAI API'],
    'Backend': ['FastAPI', 'Django', 'Node.js'],
    'Frontend': ['React', 'Vite', 'Tailwind CSS'],
    'Cloud': ['Docker', 'Kubernetes', 'AWS'],
  },
  projects: [
    {
      name: 'Aikeedo',
      description: 'AI podcast learning assistant',
      tech: ['Python','FastAPI','React','OpenAI API']
    },
    {
      name: 'VoyageComplete',
      description: 'Travel affiliate blog platform',
      tech: ['Django','JavaScript']
    }
  ]
};

export default function HomeTerminal(){
  const [outputs, setOutputs] = useState([])
  const [showBanner, setShowBanner] = useState(true)
  const [commandHistory, setCommandHistory] = useState([])
  const [isLabOpen, setLabOpen] = useState(false)
  const terminalRef = useRef(null)

  useEffect(()=>{
    const timer = setTimeout(()=>{
      setShowBanner(false)
      setOutputs([{
        type:'system',
        content:'Welcome to muhaimin.dev — type "help" to begin.'
      }])
    }, 1200)
    return ()=> clearTimeout(timer)
  },[])

  const executeCommand = (command) => {
    const cmd = command.trim().toLowerCase()
    setCommandHistory(prev=> [...prev, command])
    setOutputs(prev => [...prev, { type:'command', content:`$ ${command}` }])
    if(!cmd) return

    switch(cmd){
      case 'help':
        setOutputs(prev => [...prev, { type:'help', content: COMMANDS }])
        break
      case 'about':
        setOutputs(prev => [...prev, { type:'about', content: DEVELOPER_INFO }])
        break
      case 'skills':
        setOutputs(prev => [...prev, { type:'skills', content: DEVELOPER_INFO.skills }])
        break
      case 'projects':
        setOutputs(prev => [...prev, { type:'projects', content: DEVELOPER_INFO.projects }])
        break
      case 'contact':
        setOutputs(prev => [...prev, { type:'contact', content: { email: DEVELOPER_INFO.email, github: DEVELOPER_INFO.github } }])
        break
      case 'clear':
        setOutputs([])
        break
      case 'github':
        window.open(DEVELOPER_INFO.github, '_blank')
        setOutputs(prev=> [...prev, { type:'system', content:'Opening GitHub...' }])
        break
      case 'linkedin':
        window.open(DEVELOPER_INFO.linkedin, '_blank')
        setOutputs(prev=> [...prev, { type:'system', content:'Opening LinkedIn...' }])
        break
      case 'email':
        navigator.clipboard.writeText(DEVELOPER_INFO.email)
        setOutputs(prev => [...prev, { type:'system', content: `Email copied to clipboard: ${DEVELOPER_INFO.email}` }])
        break
      case 'lab':
        // open lab modal
        setLabOpen(true)
        setOutputs(prev=> [...prev, { type:'system', content:'Opening Lab modal...' }])
        break
      default:
        setOutputs(prev=> [...prev, { type:'error', content:`Command not found: ${cmd}. Type "help".` }])
    }

    setTimeout(()=>{
      terminalRef.current?.scrollTo({ top: terminalRef.current.scrollHeight, behavior:'smooth' })
    },120)
  }

  return (
    <div className="relative">
      <div className="max-w-4xl mx-auto bg-gray-900/95 rounded-lg border border-green-500/30 shadow p-4">
        <div className="flex items-center gap-2 px-3 py-2 bg-gray-800/80 rounded-t">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <div className="flex-1 text-center font-mono text-green-300"><TerminalIcon className='inline w-4 h-4' /> muhaimin@portfolio:~</div>
        </div>

        <div ref={terminalRef} className="p-4 min-h-[360px] max-h-[60vh] overflow-y-auto font-mono text-sm">
          { showBanner ? <ASCIIBanner /> : (
            <>
              {outputs.map((o,i)=>(<TerminalOutput key={i} output={o} />))}
              <CommandPrompt onExecute={executeCommand} commands={Object.keys(COMMANDS)} history={commandHistory} />
            </>
          ) }
        </div>
      </div>

      <div className="text-center mt-4 text-xs text-green-400">Type <span className="font-bold">lab</span> to open experimental Lab • Or use the top nav</div>

      <LabModal open={isLabOpen} onClose={()=>setLabOpen(false)} />
    </div>
  )
}
