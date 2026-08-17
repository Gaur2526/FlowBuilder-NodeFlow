import { useState } from 'react';
import { useStore } from './store';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const SubmitButton = () => {
    const { nodes, edges, deleteSelectedNodes } = useStore((state) => ({
      nodes: state.nodes,
      edges: state.edges,
      deleteSelectedNodes: state.deleteSelectedNodes,
    }));
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const submitPipeline = async () => {
      setIsSubmitting(true);
      setError(null);
      try {
        const response = await fetch(`${API_URL}/pipelines/parse`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nodes, edges }),
        });
        if (!response.ok) throw new Error('The pipeline could not be analyzed.');
        setResult(await response.json());
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
        <>
          <div className="submit-bar"><div><strong>Ready to validate?</strong><span>Select a node, then delete it here or press Backspace.</span></div><div className="submit-actions"><button className="delete-button" type="button" onClick={deleteSelectedNodes} disabled={!nodes.some((node) => node.selected)}>Delete selected</button><button className="submit-button" type="button" onClick={submitPipeline} disabled={isSubmitting}>{isSubmitting ? 'Analyzing…' : 'Analyze pipeline'} <span>→</span></button></div></div>
          {(result || error) && <div className="modal-backdrop" role="presentation" onMouseDown={() => { setResult(null); setError(null); }}><section className="result-modal" role="dialog" aria-modal="true" aria-labelledby="result-title" onMouseDown={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => { setResult(null); setError(null); }} aria-label="Close results">×</button>{error ? <><div className="result-icon result-icon--error">!</div><h2 id="result-title">Analysis unavailable</h2><p>{error}</p></> : <><div className={`result-icon ${result.is_dag ? '' : 'result-icon--error'}`}>{result.is_dag ? '✓' : '!'}</div><h2 id="result-title">{result.is_dag ? 'Pipeline is ready' : 'Cycle detected'}</h2><p>{result.is_dag ? 'Your workflow is a valid directed acyclic graph.' : 'Remove the circular connection before running this workflow.'}</p><div className="result-stats"><div><strong>{result.num_nodes}</strong><span>Nodes</span></div><div><strong>{result.num_edges}</strong><span>Connections</span></div><div><strong>{result.is_dag ? 'Valid' : 'Invalid'}</strong><span>Structure</span></div></div></>}</section></div>}
        </>
    );
}
