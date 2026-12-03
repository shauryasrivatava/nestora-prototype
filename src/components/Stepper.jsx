import { Check } from 'lucide-react';
import { STEPS } from '../data/catalog';

export default function Stepper({ current, onStep }) {
  return (
    <ol className="stepper" aria-label="Package builder progress">
      {STEPS.map((step, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={step.id} className={`stepper__item ${done ? 'is-done' : ''} ${active ? 'is-active' : ''}`}>
            <button
              type="button"
              onClick={() => onStep(index)}
              disabled={index > current}
              aria-current={active ? 'step' : undefined}
            >
              <span className="stepper__dot">{done ? <Check size={15} /> : step.number}</span>
              <span className="stepper__text">
                <strong>{step.title}</strong>
                <small>{step.hint}</small>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
