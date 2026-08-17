// textNode.js

import { useMemo, useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useStore } from '../store';

const VARIABLE_PATTERN = /{{\s*([A-Za-z_$][\w$]*)\s*}}/g;

const getVariables = (text) => [...new Set([...text.matchAll(VARIABLE_PATTERN)].map((match) => match[1]))];

const getTextDimensions = (text) => {
  const longestLine = Math.max(...text.split('\n').map((line) => line.length), 0);
  const width = Math.min(420, Math.max(230, 142 + (longestLine * 7)));
  const charactersPerRow = Math.floor((width - 32) / 7);
  const rows = text.split('\n').reduce((total, line) => total + Math.max(1, Math.ceil(line.length / charactersPerRow)), 0);
  return { width, rows: Math.min(10, Math.max(2, rows)) };
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const updateNodeField = useStore((state) => state.updateNodeField);
  const variables = useMemo(() => getVariables(currText), [currText]);
  const dimensions = useMemo(() => getTextDimensions(currText), [currText]);

  const handleTextChange = (e) => {
    const text = e.target.value;
    setCurrText(text);
    updateNodeField(id, 'text', text);
  };

  return (
    <BaseNode
      title="Text"
      subtitle="Template content"
      icon="¶"
      className="workflow-node--text"
      style={{ width: dimensions.width }}
      handles={[
        ...variables.map((variable, index) => ({
          type: 'target',
          position: Position.Left,
          id: `${id}-${variable}`,
          label: variable,
          style: { top: `${36 + ((index + 1) * 56) / (variables.length + 1)}%` },
        })),
        { type: 'source', position: Position.Right, id: `${id}-output`, label: 'text', style: { top: '52%' } },
      ]}
      footer={variables.length ? `${variables.length} variable${variables.length === 1 ? '' : 's'} detected` : 'No variables detected'}
    >
      <label className="node-field">
        <span>Content</span>
        <textarea
          value={currText}
          onChange={handleTextChange}
          placeholder="Use {{variable}} to add an input"
          rows={dimensions.rows}
        />
      </label>
    </BaseNode>
  );
}
