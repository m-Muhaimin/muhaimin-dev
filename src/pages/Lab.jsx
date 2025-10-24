import React from 'react'
export default function Lab(){
  return (
    <div className="bg-gray-900 p-6 rounded border border-green-500/20">
      <h1 className="font-mono text-2xl text-green-200 mb-2">Lab — Experimental</h1>
      <p className="text-sm text-green-300 mb-4">This page hosts sandboxed demos, build artifacts, and quick tools for testing.</p>

      <section className="mb-4">
        <div className="p-4 border border-green-600/10 rounded">
          <div className="font-bold">Advanced Crawler (Sandbox)</div>
          <div className="text-xs italic">Simulated crawling runs and logs. (Demo only)</div>
          <div className="mt-2"><button className="text-xs px-2 py-1 border rounded border-green-600/30">Run simulation</button></div>
        </div>
      </section>

      <section className="mb-4">
        <div className="p-4 border border-green-600/10 rounded">
          <div className="font-bold">Trending Tech Stacks</div>
          <ul className="ml-4 list-disc text-xs mt-2">
            <li>LLM Agents + Vector DBs</li>
            <li>Serverless + Edge inference</li>
            <li>Self-hosted AI tooling (Ollama / Kasm)</li>
          </ul>
        </div>
      </section>

      <section>
        <div className="p-4 border border-green-600/10 rounded">
          <div className="font-bold">Build Artifacts</div>
          <div className="text-xs mt-2">Link your CI to show artifacts here. (Placeholder)</div>
        </div>
      </section>
    </div>
  )
}
