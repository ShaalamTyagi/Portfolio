import { Fragment, useState } from 'react';
import { layers } from '../data/skills.js';

const flow = [
  { title: 'React', note: 'Screen in the browser', layers: ['React'] },
  { title: 'Node.js + Express', note: 'Server and API', layers: ['Node.js', 'Express', 'EJS'] },
  { title: 'MongoDB', note: 'Database', layers: ['MongoDB'] },
];

export default function Stack() {
  const [current, setCurrent] = useState(layers[0]);

  return (
    <section id="stack" className="stack">
      <h2>Explore my stack</h2>
      <p>Select a layer to see what it does in my apps.</p>
      <div className="flow" aria-label="How a MERN app connects">
        {flow.map((step, i) => (
          <Fragment key={step.title}>
            {i > 0 && <span aria-hidden="true">⇄</span>}
            <div className={step.layers.includes(current.name) ? 'step on' : 'step'}>
              <strong>{step.title}</strong>
              <small>{step.note}</small>
            </div>
          </Fragment>
        ))}
      </div>
      <div className="row">
        {layers.map((layer) => (
          <button key={layer.name} type="button" className="layer lift" aria-pressed={layer === current} onClick={() => setCurrent(layer)}>
            {layer.name}
          </button>
        ))}
      </div>
      <div className="panel">
        <div>
          <h3>{current.role}</h3>
          <p>{current.text}</p>
        </div>
        <pre><code>{current.code}</code></pre>
      </div>
    </section>
  );
}
