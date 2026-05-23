import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { Mail, Phone, Linkedin, Send, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { siteContent } from "@/data/siteContent";
import { FadeIn, SectionHeading, TerminalPanel } from "@/components/terminal-ui";

const contactFormSchema = z.object({
  firstName: z.string().min(1, "required"),
  lastName: z.string().min(1, "required"),
  email: z.string().email("invalid email"),
  subject: z.string().min(1, "required"),
  message: z.string().min(10, "min 10 chars"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const ContactSection = () => {
  const { contact } = siteContent;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactFormSchema) });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const cfg = {
        serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
        templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
      };
      const useMailto = !cfg.serviceId || !cfg.templateId || !cfg.publicKey;

      if (useMailto) {
        const body = encodeURIComponent(
          `Name: ${data.firstName} ${data.lastName}\nEmail: ${data.email}\n\nMessage:\n${data.message}`,
        );
        const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(data.subject)}&body=${body}`;
        window.open(mailto, "_blank");
        toast({
          title: "✓ mailto opened",
          description: "Your mail client should be open with the message pre-filled.",
        });
      } else {
        await emailjs.send(
          cfg.serviceId,
          cfg.templateId,
          {
            from_name: `${data.firstName} ${data.lastName}`,
            from_email: data.email,
            subject: data.subject,
            message: data.message,
            to_email: contact.emailJsToEmail,
          },
          cfg.publicKey,
        );
        toast({
          title: "✓ message sent",
          description: "Thanks — I'll get back to you shortly.",
        });
      }
      reset();
    } catch (err) {
      console.error("contact send failed", err);
      toast({
        title: "send failed",
        description: "Try again, or email me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputCls =
    "w-full bg-background border border-border focus:border-accent focus:outline-none px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground/60 transition-colors";

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="term-container">
        <FadeIn>
          <SectionHeading
            index="08"
            title="contact"
            subtitle={contact.sectionIntro}
            command="./contact --interactive"
          />
        </FadeIn>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6">
          <FadeIn>
            <TerminalPanel>
              <p className="text-xs text-muted-foreground mb-4">
                <span className="text-accent">$</span> cat ./contact/methods
              </p>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-start gap-3 group term-focus"
                  >
                    <Mail className="h-4 w-4 text-accent mt-0.5" />
                    <div>
                      <p className="text-muted-foreground text-xs uppercase tracking-wider">
                        email
                      </p>
                      <p className="text-foreground group-hover:text-accent transition-colors break-all">
                        {contact.emailDisplay}
                      </p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${contact.phoneTel}`}
                    className="flex items-start gap-3 group term-focus"
                  >
                    <Phone className="h-4 w-4 text-accent mt-0.5" />
                    <div>
                      <p className="text-muted-foreground text-xs uppercase tracking-wider">
                        phone
                      </p>
                      <p className="text-foreground group-hover:text-accent transition-colors">
                        {contact.phoneDisplay}
                      </p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 group term-focus"
                  >
                    <Linkedin className="h-4 w-4 text-accent mt-0.5" />
                    <div>
                      <p className="text-muted-foreground text-xs uppercase tracking-wider">
                        linkedin
                      </p>
                      <p className="text-foreground group-hover:text-accent transition-colors">
                        /in/kishorekumarbehera
                      </p>
                    </div>
                  </a>
                </li>
              </ul>
            </TerminalPanel>
          </FadeIn>

          <FadeIn delay={0.05}>
            <TerminalPanel accent>
              <p className="text-xs text-muted-foreground mb-4">
                <span className="text-accent">$</span> ./compose-message
              </p>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" data-testid="form-contact">
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field label="first_name" error={errors.firstName?.message}>
                    <input
                      {...register("firstName")}
                      className={inputCls}
                      placeholder="ada"
                      data-testid="input-firstname"
                    />
                  </Field>
                  <Field label="last_name" error={errors.lastName?.message}>
                    <input
                      {...register("lastName")}
                      className={inputCls}
                      placeholder="lovelace"
                      data-testid="input-lastname"
                    />
                  </Field>
                </div>

                <Field label="email" error={errors.email?.message}>
                  <input
                    type="email"
                    {...register("email")}
                    className={inputCls}
                    placeholder="you@example.com"
                    data-testid="input-email"
                  />
                </Field>

                <Field label="subject" error={errors.subject?.message}>
                  <input
                    {...register("subject")}
                    className={inputCls}
                    placeholder="re: platform engineering opportunity"
                    data-testid="input-subject"
                  />
                </Field>

                <Field label="message" error={errors.message?.message}>
                  <textarea
                    rows={5}
                    {...register("message")}
                    className={`${inputCls} resize-y min-h-[7rem]`}
                    placeholder="tell me what you're working on…"
                    data-testid="input-message"
                  />
                </Field>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="term-btn term-btn-primary term-focus w-full sm:w-auto justify-center"
                  data-testid="button-submit"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" /> ./send --message
                    </>
                  )}
                </button>
              </form>
            </TerminalPanel>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="block text-[0.7rem] text-muted-foreground uppercase tracking-wider mb-1">
        <span className="text-accent mr-1">›</span>
        {label}
      </span>
      {children}
      {error && <span className="block text-xs text-destructive mt-1">! {error}</span>}
    </label>
  );
}

export default ContactSection;
