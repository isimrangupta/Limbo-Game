import React from 'react'

const fmt = (n) => Number(n).toFixed(2)

export default function GameDisplay({ multiplier, running, result }) { 
  return ( 
  <div className="rounded-xl border p-6 text-center">
     <div className="text-sm text-gray-500">Current Multiplier</div> 
     <div className="text-4xl font-bold mt-2 text-blue-500">{fmt(multiplier)}x</div>

{result ? (
    <div className="mt-4">
      {result.outcome === 'win' ? (
        <div className="text-green-600 font-semibold">You Win! Payout: {result.payout}</div>
      ) : (
        <div className="text-red-600 font-semibold">Crashed at {result.crashAt}x — You Lose</div>
      )}
    </div>
  ) : (
    <div className="mt-4 text-sm text-gray-600">{running ? 'Round in progress...' : 'Place a bet to start the round'}</div>
  )}
</div>

) }
