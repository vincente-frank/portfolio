'use client';

import { useState, type FormEvent } from 'react';

/**
 * The contact form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint (Formspree, a Next.js route handler on a server build,
 * your own API) inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct-form" action="#contact" method="post" onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">What does your business do?</span>
        <input className="m-field__input" name="business" type="text" />
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Anything we should know</span>
        <textarea className="m-field__input" name="message" rows={3} />
      </label>
      {" "}
      <div className="ct-send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Book the call</span>
        </button>
        {" "}
        <p className="m-text-3 ct-thanks" role="status" hidden={!sent}>Thank you — we will call you within one working day.</p>
      </div>
    </form>
  );
}
