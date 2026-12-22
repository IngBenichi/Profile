"use client"

import type React from "react"

import { useState } from "react"
import { Loader2, Send } from "lucide-react"

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setIsSubmitted(true);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          subject: '',
          message: '',
        });
      } else {
        const data = await res.json();
        setError(data.error || 'Error al enviar el mensaje.');
      }
    } catch (err) {
      setError('Error de red o servidor.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const field = "w-full rounded-xl border border-input bg-background px-4 text-base text-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  const box = "rounded-3xl bg-card p-6 text-card-foreground sm:p-8"

  if (isSubmitted) {
    return (
      <div className={box} role="status">
        <h3 className="font-display text-3xl font-extrabold">¡Mensaje enviado!</h3>
        <p className="mt-3 text-muted-foreground">Gracias por contactarme. Te responderé lo antes posible.</p>
        <button type="button" onClick={() => setIsSubmitted(false)} className="mt-6 h-12 rounded-full border border-border px-6 font-semibold hover:bg-muted">
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  const inputs = [
    { id: "firstName", label: "Nombre", placeholder: "Juan", type: "text", auto: "given-name", half: true },
    { id: "lastName", label: "Apellido", placeholder: "Pérez", type: "text", auto: "family-name", half: true },
    { id: "email", label: "Correo electrónico", placeholder: "juan@ejemplo.com", type: "email", auto: "email", half: false },
    { id: "subject", label: "Asunto", placeholder: "Consulta de Proyecto", type: "text", auto: "off", half: false },
  ] as const

  return (
    <form onSubmit={handleSubmit} className={box}>
      <h3 className="font-display text-2xl font-extrabold">Enviar un mensaje</h3>
      <p className="mt-1 text-muted-foreground">Completa el formulario y te responderé lo antes posible.</p>
      <div className="mt-6 grid grid-cols-2 gap-4">
        {inputs.map((input) => (
          <label key={input.id} htmlFor={input.id} className={`grid gap-2 text-sm font-semibold ${input.half ? "col-span-2 sm:col-span-1" : "col-span-2"}`}>
            {input.label}
            <input id={input.id} type={input.type} autoComplete={input.auto} placeholder={input.placeholder} required value={formData[input.id]} onChange={handleChange} className={`${field} h-12 font-normal`} />
          </label>
        ))}
        <label htmlFor="message" className="col-span-2 grid gap-2 text-sm font-semibold">
          Mensaje
          <textarea id="message" rows={5} required placeholder="Cuéntame sobre tu proyecto u oportunidad laboral..." value={formData.message} onChange={handleChange} className={`${field} py-3 font-normal`} />
        </label>
      </div>
      {error && <p role="alert" className="mt-3 text-sm font-semibold text-destructive">{error}</p>}
      <button type="submit" disabled={isSubmitting} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground font-semibold text-background hover:opacity-85 disabled:opacity-60">
        {isSubmitting ? <><Loader2 className="size-4 animate-spin" /> Enviando...</> : <><Send className="size-4" /> Enviar mensaje</>}
      </button>
    </form>
  )
}

export default ContactForm
