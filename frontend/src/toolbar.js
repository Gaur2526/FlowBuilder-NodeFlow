// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <aside className="pipeline-toolbar">
            <div className="brand"><span className="brand__mark">◈</span><span>NodeFlow</span></div>
            <div className="toolbar__intro"><p>Components</p><span>Drag a node onto your canvas</span></div>
            <div className="toolbar__nodes">
                <DraggableNode type='customInput' label='Input' icon="↳" />
                <DraggableNode type='llm' label='LLM' icon="✦" />
                <DraggableNode type='customOutput' label='Output' icon="↱" />
                <DraggableNode type='text' label='Text' icon="¶" />
                <DraggableNode type='api' label='API Request' icon="⌁" />
                <DraggableNode type='math' label='Math' icon="∑" />
                <DraggableNode type='filter' label='Filter' icon="≡" />
                <DraggableNode type='image' label='Image' icon="▧" />
                <DraggableNode type='delay' label='Delay' icon="◷" />
            </div>
            <div className="toolbar__tip"><span>⌘</span><p><strong>Quick tip</strong>Select a node to reveal deletion controls.</p></div>
        </aside>
    );
};
