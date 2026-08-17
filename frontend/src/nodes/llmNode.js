// llmNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const LLMNode = ({ id, data }) => {

  return (
    <BaseNode
      title="LLM"
      subtitle="Generate a response"
      icon="✦"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-system`, label: 'system', style: { top: '38%' } },
        { type: 'target', position: Position.Left, id: `${id}-prompt`, label: 'prompt', style: { top: '68%' } },
        { type: 'source', position: Position.Right, id: `${id}-response`, label: 'response', style: { top: '52%' } },
      ]}
      footer="Model: GPT-4o"
    >
      <p className="node-description">Connect a system instruction and a prompt to generate text.</p>
    </BaseNode>
  );
}
