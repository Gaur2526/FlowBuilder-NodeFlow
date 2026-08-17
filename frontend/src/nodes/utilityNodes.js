import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { Field } from './nodeFields';

const handles = (id, input = 'input', output = 'output') => [
  { type: 'target', position: Position.Left, id: `${id}-${input}`, label: input, style: { top: '52%' } },
  { type: 'source', position: Position.Right, id: `${id}-${output}`, label: output, style: { top: '52%' } },
];

export const ApiNode = ({ id }) => {
  const [method, setMethod] = useState('GET');
  return <BaseNode title="API Request" subtitle="Fetch external data" icon="⌁" handles={handles(id, 'request', 'response')} footer="HTTP connector">
    <Field label="Method"><select value={method} onChange={(event) => setMethod(event.target.value)}><option>GET</option><option>POST</option></select></Field>
    <Field label="Endpoint"><input defaultValue="https://api.example.com" /></Field>
  </BaseNode>;
};

export const MathNode = ({ id }) => <BaseNode title="Math" subtitle="Transform a value" icon="∑" handles={handles(id, 'value', 'result')} footer="Number operation">
  <Field label="Operation"><select defaultValue="Multiply"><option>Multiply</option><option>Add</option><option>Round</option></select></Field>
  <Field label="Operand"><input type="number" defaultValue="1" /></Field>
</BaseNode>;

export const FilterNode = ({ id }) => <BaseNode title="Filter" subtitle="Keep matching items" icon="≡" handles={handles(id, 'items', 'matches')} footer="Collection filter">
  <Field label="Condition"><select defaultValue="Contains"><option>Contains</option><option>Equals</option><option>Is not empty</option></select></Field>
</BaseNode>;

export const ImageNode = ({ id }) => <BaseNode title="Image" subtitle="Generate an image" icon="▧" handles={handles(id, 'prompt', 'image')} footer="Media generator">
  <Field label="Style"><select defaultValue="Product"><option>Product</option><option>Editorial</option><option>Illustration</option></select></Field>
</BaseNode>;

export const DelayNode = ({ id }) => <BaseNode title="Delay" subtitle="Wait before continuing" icon="◷" handles={handles(id, 'trigger', 'complete')} footer="Timing control">
  <Field label="Duration"><input type="number" defaultValue="1000" min="0" /></Field>
</BaseNode>;
