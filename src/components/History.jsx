import React from 'react'

export default function History({ history }) {
  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-medium mb-2 text-slate-600">Last Crash History (latest first)</h3>
      {history.length === 0 ? (
        <div className="text-sm text-gray-500">No history yet </div>) :
        (<ul className="list-disc pl-5 text-sm text-blue-600">
          {history.map((h, i) => (<li key={i}>{h}x</li>))}
        </ul>)}
    </div>)
}
