import React, { useEffect, useRef, useState } from 'react'
import BetForm from './components/BetForm'
import GameDisplay from './components/GameDisplay'
import History from './components/History'

export default function App() {
  const [bet, setBet] = useState(10)
  const [target, setTarget] = useState(2.0)

  // Game state
  const [running, setRunning] = useState(false)
  const [multiplier, setMultiplier] = useState(1.0)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])


  const rafRef = useRef(null)
  const lastTimeRef = useRef(null)
  const multiplierRef = useRef(1.0)
  const crashRef = useRef(null)

  const fmt = (n) => Number(n).toFixed(2)

  function generateCrashMultiplier() {
    const r = Math.random()
    const crash = Math.max(1.0, 1 + Math.pow(r, 3) * 12) 
    return Number(crash.toFixed(2))
  }

  function stopRound(outcome, payout = 0, crashAt = null) {
    setRunning(false)
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    lastTimeRef.current = null

    setResult({ outcome, payout: Number(payout.toFixed(2)), crashAt })

    setHistory((h) => [crashAt, ...h].filter(Boolean).slice(0, 5))
  }

  function startRound() {
    if (running) return
    if (!bet || bet <= 0) return alert('Enter a valid bet ( > 0 )')
    if (!target || target <= 1) return alert('Target multiplier should be > 1.0')

    const crash = generateCrashMultiplier()
    crashRef.current = crash
    multiplierRef.current = 1.0
    setMultiplier(1.0)
    setResult(null)
    setRunning(true)
    lastTimeRef.current = null

    const fixedBet = Number(bet)
    const fixedTarget = Number(target)

    const growthRate = 0.9 

    function step(ts) {
      if (!lastTimeRef.current) lastTimeRef.current = ts
      const dt = (ts - lastTimeRef.current) / 1000
      lastTimeRef.current = ts

      const nm = multiplierRef.current * (1 + growthRate * dt * 0.8)
      multiplierRef.current = nm
      setMultiplier(nm)

      if (nm >= fixedTarget && fixedTarget <= crashRef.current) {
        const payout = fixedBet * fixedTarget
        stopRound('win', payout, crashRef.current)
        return
      }

      if (nm >= crashRef.current) {
        stopRound('lose', 0, crashRef.current)
        return
      }

      rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
  }

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-200 p-6">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold mb-4 text-sky-700">Limbo - Mini Game</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <BetForm
            bet={bet}
            setBet={setBet}
            target={target}
            setTarget={setTarget}
            onPlaceBet={startRound}
            running={running}
          />

          <div className="md:col-span-2">
            <GameDisplay multiplier={multiplier} running={running} result={result} />
            <div className="mt-4">
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium mb-2 text-slate-600">Round Info</h3>
                <div className="text-sm text-gray-500">Bet: {bet}</div>
                <div className="text-sm text-gray-500">Target: {target}x</div>
                <div className="text-sm text-gray-500">Running: {running ? 'Yes' : 'No'}</div>
              </div>

              <div className="mt-4">
                <History history={history} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-sm text-gray-600">
          Tip: Crash multiplier is hidden during the round and shown after it finishes.
        </div>
      </div>

    </div>
  )
}