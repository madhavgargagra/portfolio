import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { personalData } from '../data/personalData.js';
import { sendContactMessage } from '../services/contactService.js';

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', min: 2, max: 100 },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', min: 1, max: 254 },
  { name: 'message', label: 'Message', min: 10, max: 3000 },
];

export default function ContactSection() {
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [errors, setErrors] = useState({});

  async function submit(event) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(fields.map(({ name }) => [name, data.get(name).trim()]));
    const invalid = fields.filter(({ name, min }) => values[name].length < min);
    setFeedback(null);
    if (invalid.length > 0) {
      setErrors(Object.fromEntries(invalid.map(({ name, label, min }) => [name, label + ' must be at least ' + min + ' characters.'])));
      form.elements.namedItem(invalid[0].name).focus();
      return;
    }

    setPending(true);
    setErrors({});
    try {
      const result = await sendContactMessage(values);
      if (result.success) {
        form.reset();
        setFeedback({ success: true, message: 'Your message was sent. Thank you.' });
      } else {
        setErrors(result.errors || {});
        setFeedback({ success: false, message: result.status === 400 ? result.message : 'The form is unavailable right now. You can reach me by email.' });
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="folio-body-grid" aria-label="Contact details and form">
      <div>
        <h2 className="folio-subtitle">Email me</h2>
        <a className="folio-text-link folio-email" href={personalData.links.email}>{personalData.email} <ArrowUpRight size={16} aria-hidden="true" /></a>
        <p className="folio-prose">{personalData.location}</p>
        <div className="folio-actions">
          <a className="folio-text-link" href={personalData.links.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a className="folio-text-link" href={personalData.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <form className="folio-form" onSubmit={submit} aria-busy={pending}>
        <h2 className="folio-subtitle">Send a message</h2>
        {fields.map(({ name, label, type, autoComplete, min, max }) => {
          const inputProps = {
            id: 'contact-' + name, name, minLength: min, maxLength: max, required: true,
            'aria-invalid': errors[name] ? true : undefined,
            'aria-describedby': errors[name] ? 'error-' + name : undefined,
            onChange: () => {
              if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
            },
          };
          return (
            <div className="folio-form__field" key={name}>
              <label htmlFor={inputProps.id}>{label}</label>
              {type ? <input type={type} autoComplete={autoComplete} {...inputProps} /> : <textarea rows="6" {...inputProps} />}
              {errors[name] && <p id={'error-' + name}>{errors[name]}</p>}
            </div>
          );
        })}
        <button className="folio-button folio-form__submit" type="submit" disabled={pending}>
          {pending ? 'Sending…' : 'Send message'} <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        {feedback && <p className="folio-form__feedback" role={feedback.success ? 'status' : 'alert'}>{feedback.message}</p>}
      </form>
    </section>
  );
}
