import { Handle } from 'reactflow';

const renderHandles = (handles = []) => handles.map(({ id, type, position, label, style }) => (
  <div className={`node-handle node-handle--${type}`} key={id} style={style}>
    {label && <span>{label}</span>}
    <Handle id={id} type={type} position={position} />
  </div>
));

/** Shared visual shell for every workflow node. */
export const BaseNode = ({
  title,
  subtitle,
  icon,
  handles,
  children,
  footer,
  className = '',
  style,
}) => (
  <article className={`workflow-node ${className}`} style={style}>
    {renderHandles(handles)}
    <header className="workflow-node__header">
      {icon && <span className="workflow-node__icon" aria-hidden="true">{icon}</span>}
      <div>
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </header>
    <div className="workflow-node__content">{children}</div>
    {footer && <footer className="workflow-node__footer">{footer}</footer>}
  </article>
);
