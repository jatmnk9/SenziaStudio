import { Mail, Phone, MapPin, Instagram, MessageCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import ScrollReveal from '@/components/ScrollReveal';

const EMAIL = 'info.senziastudio@gmail.com';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

    const subject = encodeURIComponent(`Consulta de ${name}`);
    const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
  <main className="pt-20">
    <section className="py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground mb-6">Contacto</p>
            <h1 className="font-body font-medium text-4xl md:text-5xl tracking-tight">Hablemos de tu proyecto</h1>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <ScrollReveal>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground block mb-2">Nombre</label>
                <Input name="name" placeholder="Tu nombre" className="bg-background border-border" required />
              </div>
              <div>
                <label className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground block mb-2">Email</label>
                <Input name="email" type="email" placeholder="tu@email.com" className="bg-background border-border" required />
              </div>
              <div>
                <label className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground block mb-2">Mensaje</label>
                <Textarea name="message" placeholder="Cuéntanos sobre tu proyecto..." className="bg-background border-border min-h-[150px]" required />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body font-medium text-xs tracking-overline uppercase py-6">
                Enviar Mensaje
              </Button>
            </form>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-8">
              <div>
                <p className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground mb-4">Información de contacto</p>
                <div className="space-y-4">
                  <a href="mailto:info.senziastudio@gmail.com" className="flex items-center gap-3 font-body font-light text-sm text-foreground/80 hover:text-foreground transition-colors">
                    <Mail size={16} className="text-secondary" /> info.senziastudio@gmail.com
                  </a>
                  <a href="https://wa.me/51992429716" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-body font-light text-sm text-foreground/80 hover:text-foreground transition-colors">
                    <Phone size={16} className="text-secondary" /> 992 429 716
                  </a>
                  <span className="flex items-center gap-3 font-body font-light text-sm text-foreground/80">
                    <MapPin size={16} className="text-secondary" /> Lima, Perú
                  </span>
                </div>
              </div>

              <div>
                <p className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground mb-4">Síguenos</p>
                <div className="flex gap-4">
                  <a href="https://www.instagram.com/senziastudio.pe" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-body font-light text-sm text-foreground/80 hover:text-foreground transition-colors">
                    <Instagram size={16} className="text-secondary" /> @senziastudio.pe
                  </a>
                  <a href="https://wa.me/51992429716" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-body font-light text-sm text-foreground/80 hover:text-foreground transition-colors">
                    <MessageCircle size={16} className="text-secondary" /> WhatsApp
                  </a>
                </div>
              </div>

              {/* Newsletter */}
              <div className="p-8 bg-muted rounded-sm">
                <p className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground mb-2">Newsletter</p>
                <p className="font-display italic text-xl mb-4">Inspírate con nosotras</p>
                <p className="font-body font-light text-sm text-muted-foreground mb-4">Recibe tendencias y tips de diseño.</p>
                <div className="flex gap-2">
                  <Input type="email" placeholder="Tu correo" className="bg-background border-border" />
                  <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 font-body font-medium text-xs px-4">
                    Suscribir
                  </Button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  </main>
  );
};

export default Contact;
