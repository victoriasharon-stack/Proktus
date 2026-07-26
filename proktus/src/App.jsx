import { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Shell from './components/Shell';
import Landing from './pages/Landing';
import Admin from './pages/Admin';
import Variants from './pages/Variants';
import Exam from './pages/Exam';
import Results from './pages/Results';
import Analytics from './pages/Analytics';
import { generatePapers } from './lib/engine';
import { loadState, saveState, resetState } from './lib/store';

const DemoContext = createContext(null);
export const useDemo = () => useContext(DemoContext);

export default function App() {
  const [state, setState] = useState(loadState);

  const papers = useMemo(
    () => generatePapers(state.paperSize, state.variantCount),
    [state.paperSize, state.variantCount]
  );

  const update = useCallback((patch) => setState(saveState(patch)), []);
  const clear = useCallback(() => setState(resetState()), []);

  const value = { state, papers, update, clear, generated: Boolean(state.generatedAt) };

  return (
    <DemoContext.Provider value={value}>
      <Shell>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/variants" element={<Variants />} />
          <Route path="/exam" element={<Exam />} />
          <Route path="/results" element={<Results />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Shell>
    </DemoContext.Provider>
  );
}
