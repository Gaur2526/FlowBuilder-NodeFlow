// inputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { Field } from './nodeFields';
import { useStore } from '../store';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, 'inputName', e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
    updateNodeField(id, 'inputType', e.target.value);
  };

  return (
    <BaseNode title="Input" subtitle="Pipeline entry" icon="↳" handles={[{ type: 'source', position: Position.Right, id: `${id}-value`, label: 'value' }]}>
        <Field label="Name">
          <input 
            type="text" 
            value={currName} 
            onChange={handleNameChange} 
          />
        </Field>
        <Field label="Type">
          <select value={inputType} onChange={handleTypeChange}>
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </Field>
    </BaseNode>
  );
}
