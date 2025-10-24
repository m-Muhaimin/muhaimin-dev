import React from 'react'

export default function ASCIIBanner(){
  return (
    <pre className="text-green-400 font-mono text-xs md:text-sm leading-tight">
{` __  __       __  __            _       _            
|  \/  | __ _|  \/  | ___ _ __ (_)_ __ (_)_ __ ___  
| |\/| |/ _` + "`" + ` | |\/| |/ _ \ '_ \| | '_ \| | '_ \` + "`" + ` _ \ 
| |  | | (_| | |  | |  __/ | | | | | | | | | | | | |
|_|  |_|\__,_|_|  |_|\___|_| |_|_|_| |_|_|_| |_| |_|
       M. MUHAIMIN  //  muhaimin.dev`}
    </pre>
  )
}
