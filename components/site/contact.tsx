import { Github, Linkedin, Mail } from "lucide-react";
import ContactForm from "@/components/contact-form";
import { contact } from "@/lib/site-content";

export default function Contact() {
  return (
    <section id="contacto" className="bg-primary text-primary-foreground">
      <div className="shell section grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <h2 className="title">¿Buscas un desarrollador backend?</h2>
          <p className="mt-6 max-w-[52ch] text-lg">
            Actualmente estoy abierto a nuevas oportunidades donde pueda aportar mi experiencia construyendo sistemas backend escalables y APIs. Si necesitas ayuda en un proyecto específico o buscas sumar un especialista backend a tu equipo, ¡hablemos!
          </p>
          <p className="mt-4">No dudes en contactarme a través del formulario o cualquiera de los siguientes canales.</p>
          <ul className="mt-10 divide-y divide-current border-y border-current">
            {[
              { Icon: Mail, href: `mailto:${contact.email}`, label: contact.email },
              { Icon: Linkedin, href: contact.linkedin, label: "linkedin.com/in/benichidev" },
              { Icon: Github, href: contact.github, label: "github.com/IngBenichi" },
            ].map(({ Icon, href, label }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 py-4 font-display text-lg font-semibold hover:underline">
                  <Icon className="size-5 shrink-0" /> <span className="break-all">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
