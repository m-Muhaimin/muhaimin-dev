import React from 'react'

export default function LabModal({ open, onClose }){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative bg-gray-900 border border-green-500/30 rounded-md w-[90%] max-w-4xl p-4">
        <div className="flex justify-between items-center mb-2">
          <div className="font-mono text-green-300">Lab — Experimental Builds</div>
          <div className="flex gap-2">
            <button onClick={onClose} className="text-xs px-2 py-1 border rounded border-green-600/30">Close</button>
          </div>
        </div>

        <div className="h-[60vh] overflow-auto bg-black/60 p-3 rounded">
          <div className="font-mono text-sm text-green-200 mb-2">Live Demos</div>
          <div className="space-y-3">
            <div className="p-3 border border-green-600/10 rounded">
              <div className="font-bold">Advanced Crawler (demo)</div>
              <div className="text-xs italic">A sandboxed interface for crawling simulation and logs.</div>
              <div className="mt-2 font-mono text-xs">Status: <span className="text-yellow-300">sandboxed</span></div>
            </div>

            <div className="p-3 border border-green-600/10 rounded">
              <div className="font-bold">Trending Tech Stacks</div>
              <div className="text-xs">Quick list of stacks and notes for experimentation.</div>
              <ul className="ml-4 list-disc text-xs mt-2">
                <li>LLM Agents + Retrieval (LangChain / LlamaIndex)</li>
                <li>Vector DBs + FAISS / Milvus / Pinecone</li>
                <li>Edge inference (ONNX / TensorRT)</li>
              </ul>
            </div>

            <div className="p-3 border border-green-600/10 rounded">
              <div className="font-bold">Update Builds</div>
              <div className="text-xs">Trigger CI hooks or view latest build artifacts (placeholder).</div>
              <div className="mt-2"><button className="text-xs px-2 py-1 border rounded border-green-600/30">Fetch latest</button></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
