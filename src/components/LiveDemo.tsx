'use client';

import React, { useState } from 'react';
import { Plus, X, Bolt, Flag, PlayCircle } from 'lucide-react';

interface Transition {
  u: number;
  s: string;
  v: number;
}

const LiveDemo = () => {
  const [nStates, setNStates] = useState<number>(3);
  const [symbolsStr, setSymbolsStr] = useState<string>('a b');
  const [initialState, setInitialState] = useState<number>(0);
  const [finalsStr, setFinalsStr] = useState<string>('2');

  const [transitions, setTransitions] = useState<Transition[]>([
    { u: 0, s: 'ε', v: 1 },
    { u: 1, s: 'a', v: 2 },
    { u: 2, s: 'b', v: 0 },
    { u: 0, s: 'b', v: 1 }
  ]);

  const [results, setResults] = useState<{
    closures: number[][];
    newTransitions: Transition[];
    newFinals: number[];
  } | null>(null);

  const [error, setError] = useState<string | null>(null);

  const addTransition = () => {
    setTransitions([...transitions, { u: 0, s: '', v: 0 }]);
  };

  const updateTransition = (index: number, field: keyof Transition, value: string | number) => {
    const newTransitions = [...transitions];
    newTransitions[index] = { ...newTransitions[index], [field]: value };
    setTransitions(newTransitions);
  };

  const removeTransition = (index: number) => {
    setTransitions(transitions.filter((_, i) => i !== index));
  };

  const runAlgorithm = () => {
    try {
      setError(null);
      const symbols = symbolsStr.trim() === '' ? [] : symbolsStr.trim().split(/\\s+/);
      const finalStates = finalsStr.trim() === '' ? [] : finalsStr.trim().split(/\\s+/).map(Number);

      if (isNaN(nStates) || nStates < 1) throw new Error("Invalid number of states.");

      const adj = Array.from({ length: nStates }, () =>
        Array.from({ length: symbols.length }, () => [] as number[])
      );
      const epsAdj = Array.from({ length: nStates }, () => [] as number[]);

      transitions.forEach(({ u, s, v }) => {
        if (s.trim() === '') return;
        const sTrimmed = s.trim();

        if (isNaN(u) || u < 0 || u >= nStates) return;
        if (isNaN(v) || v < 0 || v >= nStates) return;

        if (sTrimmed === 'e' || sTrimmed === 'ε' || sTrimmed === 'epsilon') {
          epsAdj[u].push(v);
        } else {
          const sIdx = symbols.indexOf(sTrimmed);
          if (sIdx !== -1) {
            adj[u][sIdx].push(v);
          }
        }
      });

      // 1. Closures (BFS)
      const getClosure = (state: number) => {
        const closure = new Set([state]);
        const queue = [state];
        while (queue.length > 0) {
          const curr = queue.shift()!;
          for (const nextNode of epsAdj[curr]) {
            if (!closure.has(nextNode)) {
              closure.add(nextNode);
              queue.push(nextNode);
            }
          }
        }
        return Array.from(closure).sort((a, b) => a - b);
      };

      const closures = Array.from({ length: nStates }, (_, i) => getClosure(i));

      // 2. New Transitions
      const newTransitions: Transition[] = [];
      for (let q = 0; q < nStates; q++) {
        for (let sIdx = 0; sIdx < symbols.length; sIdx++) {
          const symbol = symbols[sIdx];
          const startClosure = closures[q];

          const intermediate = new Set<number>();
          for (const startNode of startClosure) {
            for (const target of adj[startNode][sIdx]) {
              intermediate.add(target);
            }
          }

          const finalTargets = new Set<number>();
          Array.from(intermediate).forEach(interNode => {
            const interClosure = closures[interNode];
            for (const node of interClosure) {
              finalTargets.add(node);
            }
          });

          Array.from(finalTargets).sort((a, b) => a - b).forEach(t => {
            newTransitions.push({ u: q, s: symbol, v: t });
          });
        }
      }

      // 3. New Final States
      const newFinal = new Set<number>();
      for (let q = 0; q < nStates; q++) {
        const c = closures[q];
        for (const node of c) {
          if (finalStates.includes(node)) {
            newFinal.add(q);
            break;
          }
        }
      }

      setResults({
        closures,
        newTransitions,
        newFinals: Array.from(newFinal).sort((a, b) => a - b)
      });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An error occurred during execution.');
      }
    }
  };

  return (
    <div id="demo-container" className="bg-white border-2 border-slate-100 rounded-3xl p-8 my-12 shadow-sehatak">
      <h2 className="text-3xl font-black text-slate-800 mb-4 mt-0 border-none">Live Web Demo</h2>
      <p className="text-slate-600 mb-8">Test the algorithm directly in your browser using this structured input form.</p>

      <div className="bg-slate-50 border-l-4 border-sehatak-teal p-6 mb-8 rounded-r-xl">
        <h3 className="text-lg font-bold text-slate-800 m-0 mb-2 flex items-center gap-2">
          <PlayCircle className="text-sehatak-teal w-5 h-5" /> Video Tutorial
        </h3>
        <p className="m-0">
          <a href="https://drive.google.com/file/d/1vMmx7df3bqQtU3jUvelpq7Y8Vgts8ZWI/view?usp=sharing" target="_blank" rel="noreferrer" className="text-sehatak-teal font-bold hover:underline">
            Click here to watch the project demonstration on Google Drive ↗
          </a>
        </p>
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-4 border-none mt-0">1. NFA Configuration</h3>
          <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-left bg-white m-0 border-collapse">
              <thead className="bg-sehatak-teal text-white">
                <tr>
                  <th className="p-4 font-semibold border-b-0 w-2/5">Parameter</th>
                  <th className="p-4 font-semibold border-b-0">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-4 font-medium text-slate-700 border-none">Number of States</td>
                  <td className="p-4 border-none">
                    <input
                      type="number"
                      value={nStates}
                      onChange={(e) => setNStates(parseInt(e.target.value))}
                      min={1}
                      className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sehatak-teal focus:border-sehatak-teal outline-none transition-all"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-700 border-none">Symbols (space separated)</td>
                  <td className="p-4 border-none">
                    <input
                      type="text"
                      value={symbolsStr}
                      onChange={(e) => setSymbolsStr(e.target.value)}
                      className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sehatak-teal focus:border-sehatak-teal outline-none transition-all"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-700 border-none">Initial State ID</td>
                  <td className="p-4 border-none">
                    <input
                      type="number"
                      value={initialState}
                      onChange={(e) => setInitialState(parseInt(e.target.value))}
                      min={0}
                      className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sehatak-teal focus:border-sehatak-teal outline-none transition-all"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-700 border-none">Final State IDs (space separated)</td>
                  <td className="p-4 border-none">
                    <input
                      type="text"
                      value={finalsStr}
                      onChange={(e) => setFinalsStr(e.target.value)}
                      className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sehatak-teal focus:border-sehatak-teal outline-none transition-all"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-4 border-none mt-0">2. Transitions Table</h3>
          <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-left bg-white m-0 border-collapse">
              <thead className="bg-sehatak-teal text-white">
                <tr>
                  <th className="p-4 font-semibold border-b-0 text-center">From State</th>
                  <th className="p-4 font-semibold border-b-0 text-center">Symbol (&apos;ε&apos; or &apos;e&apos;)</th>
                  <th className="p-4 font-semibold border-b-0 text-center">To State</th>
                  <th className="p-4 font-semibold border-b-0 text-center w-24">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transitions.map((t, index) => (
                  <tr key={index}>
                    <td className="p-3 border-none">
                      <input
                        type="number"
                        value={t.u}
                        onChange={(e) => updateTransition(index, 'u', parseInt(e.target.value))}
                        className="w-full p-2 border border-slate-200 rounded-lg text-center focus:ring-2 focus:ring-sehatak-teal focus:border-sehatak-teal outline-none"
                      />
                    </td>
                    <td className="p-3 border-none">
                      <input
                        type="text"
                        value={t.s}
                        onChange={(e) => updateTransition(index, 's', e.target.value)}
                        placeholder="ε"
                        className="w-full p-2 border border-slate-200 rounded-lg text-center focus:ring-2 focus:ring-sehatak-teal focus:border-sehatak-teal outline-none"
                      />
                    </td>
                    <td className="p-3 border-none">
                      <input
                        type="number"
                        value={t.v}
                        onChange={(e) => updateTransition(index, 'v', parseInt(e.target.value))}
                        className="w-full p-2 border border-slate-200 rounded-lg text-center focus:ring-2 focus:ring-sehatak-teal focus:border-sehatak-teal outline-none"
                      />
                    </td>
                    <td className="p-3 text-center border-none">
                      <button
                        onClick={() => removeTransition(index)}
                        className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-colors inline-flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={addTransition}
            className="mt-4 bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-sehatak-teal font-bold py-3 px-6 rounded-xl transition-all inline-flex items-center gap-2 border border-slate-200"
          >
            <Plus className="w-5 h-5" /> Add Transition
          </button>
        </div>

        <div className="pt-8 border-t-2 border-slate-100">
          <button
            onClick={runAlgorithm}
            className="w-full bg-sehatak-gradient text-white text-xl font-bold py-4 rounded-2xl shadow-sehatak hover:shadow-sehatak-hover transition-all flex items-center justify-center gap-3"
          >
            <Bolt className="w-6 h-6" /> Run Elimination
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-r-xl font-medium">
            {error}
          </div>
        )}

        {results && !error && (
          <div className="bg-slate-50 border-l-4 border-sehatak-green rounded-r-xl p-8 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-2xl font-black text-slate-800 m-0 mb-8 border-none flex items-center gap-3">
              📊 Transformation Results
            </h3>

            <div className="space-y-8">
              <div>
                <h4 className="text-lg font-bold text-slate-700 mb-3 border-none mt-0">1. Epsilon Closures</h4>
                <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm bg-white">
                  <table className="w-full text-left m-0 border-collapse">
                    <thead className="bg-slate-100">
                      <tr>
                        <th className="p-3 font-semibold text-slate-600 border-b-0 w-1/4">State</th>
                        <th className="p-3 font-semibold text-slate-600 border-b-0">Closure Set (Reachable via ε)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {results.closures.map((c, i) => (
                        <tr key={i}>
                          <td className="p-3 font-bold text-sehatak-teal border-none">q{i}</td>
                          <td className="p-3 font-mono text-sm border-none">{'{'} {c.join(', ')} {'}'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold text-slate-700 mb-3 border-none mt-0">2. New Transitions (No Epsilon)</h4>
                <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm bg-white">
                  <table className="w-full text-left m-0 border-collapse">
                    <thead className="bg-slate-100">
                      <tr>
                        <th className="p-3 font-semibold text-slate-600 border-b-0 text-center">From State</th>
                        <th className="p-3 font-semibold text-slate-600 border-b-0 text-center">Input Symbol</th>
                        <th className="p-3 font-semibold text-slate-600 border-b-0 text-center">To State</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {results.newTransitions.length === 0 ? (
                        <tr>
                          <td colSpan={3} className="p-6 text-center text-slate-400 italic border-none">
                            No transitions generated
                          </td>
                        </tr>
                      ) : (
                        results.newTransitions.map((t, i) => (
                          <tr key={i}>
                            <td className="p-3 text-center border-none font-medium">q{t.u}</td>
                            <td className="p-3 text-center border-none">
                              <span className="bg-slate-100 text-sehatak-teal font-mono px-2 py-1 rounded-md text-sm">{t.s}</span>
                            </td>
                            <td className="p-3 text-center border-none font-medium">q{t.v}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold text-slate-700 mb-3 border-none mt-0">3. New Final States</h4>
                <div className="bg-sehatak-green/10 border-2 border-sehatak-green/30 rounded-2xl p-6 text-center shadow-sm">
                  <div className="flex items-center justify-center gap-3 text-2xl font-black text-sehatak-green">
                    <Flag className="w-6 h-6" />
                    <span>F&apos; = {'{'} {results.newFinals.join(', ')} {'}'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveDemo;
