'use client';

import { useState, useEffect } from 'react';

export default function PremiumHighContrastPlayground() {
    // --- Application State Definitions ---
    const [url, setUrl] = useState('');
    const [method, setMethod] = useState('GET');
    const [headers, setHeaders] = useState('{\n  "Content-Type": "application/json"\n}');
    const [reqBody, setReqBody] = useState('{\n  \n}');
    const [response, setResponse] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);

    // --- Synchronize and Hydrate History from Local Storage ---
    useEffect(() => {
        const savedData = localStorage.getItem('devlynix_api_history');
        if (savedData) {
            setHistory(JSON.parse(savedData));
        }
    }, []);

    // --- Core API Request Dispatch Handler ---
    const handleSendRequest = async (e) => {
        e.preventDefault();
        if (!url) return;
        setLoading(true);

        try {
            // Forward network payloads via internal proxy server layer to resolve CORS restrictions
            const res = await fetch('/api/proxy', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    url,
                    method,
                    headers: JSON.parse(headers || '{}'),
                    body: method !== 'GET' ? JSON.parse(reqBody || '{}') : null
                })
            });

            const result = await res.json();
            setResponse(result);

            // Structure transaction log profile
            const newLog = { 
                url, 
                method, 
                timestamp: new Date().toLocaleTimeString(), 
                status: result.status || 500 
            };
            
            // Limit volatile storage optimization array bounds to maximum 10 elements
            const updatedHistory = [newLog, ...history.slice(0, 9)];
            setHistory(updatedHistory);
            localStorage.setItem('devlynix_api_history', JSON.stringify(updatedHistory));

        } catch (err) {
            setResponse({ error: 'Client-side payload parsing or network lifecycle exception', details: err.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        // High-contrast clean dark-mode base scaffold layout (#0f172a slate background)
        <main className="min-h-screen bg-[#0f172a] text-slate-100 p-8 antialiased selection:bg-indigo-600 selection:text-white">
            
            {/* Global Interface Navigation Branding Header */}
            <header className="mb-8 max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-700/80 pb-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                        <span>DevLynix</span> 
                        <span className="text-xs px-2.5 py-1 rounded-md bg-indigo-500/20 border border-indigo-400 text-indigo-200 font-mono font-bold">API Studio</span>
                    </h1>
                    <p className="text-slate-300 text-xs mt-1.5 font-medium tracking-wide">High-visibility client testing infrastructure for system network interfaces.</p>
                </div>
                <div className="text-xs font-mono mt-2 md:mt-0 bg-[#1e293b] border border-slate-600 px-4 py-1.5 rounded-lg text-white font-semibold">
                    System State: <span className="text-emerald-400 font-bold">● Active Gateway Connection</span>
                </div>
            </header>

            {/* Structured Flexible Multi-Column Bento Panel Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                
                {/* Section Module 1: Request Transmission Configuration Panel */}
                <section className="lg:col-span-2 bg-[#1e293b] border border-slate-600 rounded-xl p-6 shadow-2xl flex flex-col justify-between">
                    <form onSubmit={handleSendRequest} className="space-y-5">
                        
                        {/* URL Target Segment Component Layout */}
                        <div className="flex flex-col sm:flex-row gap-3 bg-[#0f172a] p-2.5 border border-slate-500 rounded-xl">
                            <select 
                                value={method} 
                                onChange={(e) => setMethod(e.target.value)}
                                className="bg-[#334155] border border-slate-500 rounded-lg px-4 py-2 text-sm font-mono font-bold text-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="GET">GET</option>
                                <option value="POST">POST</option>
                                <option value="PUT">PUT</option>
                                <option value="DELETE">DELETE</option>
                            </select>
                            
                            <input 
                                type="text" 
                                placeholder="Enter structural target endpoint absolute URL URL (https://...)"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                className="flex-1 bg-transparent px-3 py-2 text-sm font-mono text-white placeholder-slate-400 font-bold focus:outline-none"
                            />
                            
                            <button 
                                type="submit" 
                                disabled={loading}
                                className="bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold text-xs px-6 py-2.5 rounded-lg transition duration-150 tracking-wider font-mono shadow-lg shadow-indigo-900/40"
                            >
                                {loading ? 'EXECUTING...' : 'DISPATCH'}
                            </button>
                        </div>

                        {/* Interactive Key Value Code Editor Panels */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                            <div>
                                <label className="block text-xs font-mono font-bold text-white mb-2 uppercase tracking-widest">HTTP Headers (JSON Data Context)</label>
                                <textarea 
                                    rows="6"
                                    value={headers}
                                    onChange={(e) => setHeaders(e.target.value)}
                                    className="w-full bg-[#0f172a] border border-slate-500 rounded-xl p-4 text-xs font-mono text-cyan-400 font-bold tracking-wide focus:outline-none focus:border-indigo-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-mono font-bold text-white mb-2 uppercase tracking-widest">Payload Data Body (JSON Object Format)</label>
                                <textarea 
                                    rows="6"
                                    value={reqBody}
                                    disabled={method === 'GET'}
                                    onChange={(e) => setReqBody(e.target.value)}
                                    className="w-full bg-[#0f172a] border border-slate-500 rounded-xl p-4 text-xs font-mono text-cyan-400 font-bold tracking-wide focus:outline-none focus:border-indigo-500 disabled:opacity-20 disabled:cursor-not-allowed"
                                />
                            </div>
                        </div>
                    </form>
                </section>

                {/* Section Module 2: High Visibility Transaction Log Vault */}
                <section className="bg-[#1e293b] border border-slate-600 rounded-xl p-6 shadow-2xl flex flex-col">
                    <h2 className="text-xs font-mono font-bold text-white tracking-widest uppercase mb-4">Request Transaction Ledger</h2>
                    <div className="flex-1 overflow-y-auto max-h-[260px] space-y-3 pr-1">
                        {history.length === 0 ? (
                            <div className="flex items-center justify-center h-32 border border-dashed border-slate-500 rounded-xl">
                                <p className="text-slate-400 text-xs font-mono font-medium tracking-wide">No local workspace transaction cache records found</p>
                            </div>
                        ) : (
                            history.map((item, index) => (
                                <div 
                                    key={index} 
                                    onClick={() => { setUrl(item.url); setMethod(item.method); }} 
                                    className="bg-[#0f172a] hover:bg-[#334155] border border-slate-500 rounded-xl p-3 flex items-center justify-between text-xs font-mono cursor-pointer transition duration-150 group"
                                >
                                    <div className="flex items-center gap-3 truncate">
                                        <span className="text-indigo-300 font-extrabold text-xs">{item.method}</span>
                                        <span className="text-white truncate text-xs font-bold tracking-wide">{item.url}</span>
                                    </div>
                                    <span className={`text-xs font-extrabold px-2 py-0.5 rounded border ${item.status === 200 ? 'bg-emerald-950 text-emerald-400 border-emerald-500/50' : 'bg-rose-950 text-rose-300 border-rose-500/50'}`}>
                                        {item.status}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </section>

                {/* Section Module 3: Structural Response Analysis Interface */}
                <section className="lg:col-span-3 bg-[#1e293b] border border-slate-600 rounded-xl p-6 shadow-2xl flex flex-col min-h-[380px]">
                    <div className="flex items-center justify-between border-b border-slate-600/80 pb-3 mb-4">
                        <h2 className="text-xs font-mono font-bold text-white tracking-widest uppercase">Target Stream Response Spectrum</h2>
                        {response && (
                            <div className="text-sm font-mono bg-[#0f172a] border border-slate-500 px-3 py-1 rounded-md">
                                <span className="text-slate-200">Network Code Status: <strong className={response.status === 200 ? 'text-emerald-400 font-extrabold' : 'text-rose-400 font-extrabold'}>{response.status || '500'}</strong></span>
                            </div>
                        )}
                    </div>
                    {/* Visual terminal container for mapping raw network evaluation strings */}
                    <div className="flex-1 bg-[#090d16] border border-slate-700 rounded-xl p-5 font-mono text-sm overflow-auto max-h-[420px] text-white leading-relaxed shadow-inner">
                        {response ? (
                            <pre className="text-white font-bold"><code>{JSON.stringify(response, null, 2)}</code></pre>
                        ) : (
                            <span className="text-slate-400 font-semibold italic">// Platform idling. Dispatch request schema telemetry payload to view metrics.</span>
                        )}
                    </div>
                </section>

            </div>
        </main>
    );
}