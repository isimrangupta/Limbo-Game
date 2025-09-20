import React from 'react'

export default function BetForm({ bet, setBet, target, setTarget, onPlaceBet, running }) {
  return (
    <form onSubmit={(e) => {
      e.preventDefault()
      onPlaceBet()
    }} className="space-y-3" >

      <div>
        <label className="block text-sm text-slate-700">Bet Amount</label>
        <input className="mt-1 block w-full rounded-md border px-3 py-2 text-blue-400" type="number" min="1" value={bet} onChange={(e) => setBet(Number(e.target.value))} disabled={running} />
      </div>

      <div>
        <label className="block text-sm text-slate-700">Target Multiplier (e.g. 1.5)</label>
        <input
          className="mt-1 block w-full rounded-md border px-3 py-2 text-blue-400"
          type="number"
          step="0.1"
          min="1.1"
          value={target}
          onChange={(e) => setTarget(Number(e.target.value))}
          disabled={running}
        />
      </div>

      <div>
        <button
          type="submit"
          disabled={running}
          className={`w-full py-2 rounded-md font-medium cursor-pointer ${running ? 'opacity-60 cursor-not-allowed' : 'bg-indigo-600 text-white'}`}
        >
          {running ? 'Running...' : 'Place Bet'}
        </button>
      </div>
    </form>

  )
}
