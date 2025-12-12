import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, MapPin, Linkedin, Globe, Send } from "lucide-react";
import emailjs from '@emailjs/browser';

const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters long")
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema)
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      const emailJSConfig = {
        serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id',
        templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'your_template_id',
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key'
      };
      
      if (emailJSConfig.serviceId === 'your_service_id' || 
          emailJSConfig.templateId === 'your_template_id' || 
          emailJSConfig.publicKey === 'your_public_key') {
        
        const subject = encodeURIComponent(data.subject);
        const body = encodeURIComponent(
          `Name: ${data.firstName} ${data.lastName}\n` +
          `Email: ${data.email}\n\n` +
          `Message:\n${data.message}`
        );
        const mailtoUrl = `mailto:kishore.kumar.behera@protonmail.com?subject=${subject}&body=${body}`;
        
        window.open(mailtoUrl, '_blank');
        
        toast({
          title: "Email Client Opened",
          description: "Your email client has been opened with the message pre-filled. Please send the email from there.",
        });
        
        reset();
        return;
      }
      
      const templateParams = {
        from_name: `${data.firstName} ${data.lastName}`,
        from_email: data.email,
        subject: data.subject,
        message: data.message,
        to_email: 'kishore.kumar.behera@protonmail.com'
      };
      
      await emailjs.send(
        emailJSConfig.serviceId,
        emailJSConfig.templateId,
        templateParams,
        emailJSConfig.publicKey
      );
      
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. I will get back to you soon.",
      });
      
      reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      
      const subject = encodeURIComponent(data.subject);
      const body = encodeURIComponent(
        `Name: ${data.firstName} ${data.lastName}\n` +
        `Email: ${data.email}\n\n` +
        `Message:\n${data.message}`
      );
      const mailtoUrl = `mailto:kishore.kumar.behera@protonmail.com?subject=${subject}&body=${body}`;
      
      window.open(mailtoUrl, '_blank');
      
      toast({
        title: "Fallback: Email Client Opened",
        description: "There was an issue with the contact form. Your email client has been opened instead.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-contact-title">Get In Touch</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            I'm always interested in discussing new opportunities, innovative projects, or collaboration possibilities in platform engineering and DevOps.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-primary">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center" data-testid="contact-email">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <a href="mailto:kishore.kumar.behera@protonmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                        kishore.kumar.behera@protonmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center" data-testid="contact-phone">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Phone</p>
                      <a href="tel:+918699577638" className="text-muted-foreground hover:text-primary transition-colors">
                        +91-8699577638
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center" data-testid="contact-location">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-muted-foreground">Jajpur, Odisha, India</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-8 border-t border-border">
                  <h4 className="font-semibold mb-4">Connect with me</h4>
                  <div className="flex space-x-4">
                    <a
                      href="https://linkedin.com/in/kishorekumarbehera"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                      data-testid="link-contact-linkedin"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a
                      href="https://kishorekumar.cloud"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-emerald-600 text-white rounded-lg flex items-center justify-center hover:bg-emerald-700 transition-colors"
                      data-testid="link-contact-website"
                    >
                      <Globe className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card className="bg-muted/50">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-primary">Send a Message</h3>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" data-testid="form-contact">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      {...register("firstName")}
                      className="mt-2"
                      data-testid="input-firstname"
                    />
                    {errors.firstName && (
                      <p className="text-sm text-destructive mt-1">{errors.firstName.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      {...register("lastName")}
                      className="mt-2"
                      data-testid="input-lastname"
                    />
                    {errors.lastName && (
                      <p className="text-sm text-destructive mt-1">{errors.lastName.message}</p>
                    )}
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    className="mt-2"
                    data-testid="input-email"
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    {...register("subject")}
                    className="mt-2"
                    data-testid="input-subject"
                  />
                  {errors.subject && (
                    <p className="text-sm text-destructive mt-1">{errors.subject.message}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    {...register("message")}
                    className="mt-2"
                    data-testid="input-message"
                  />
                  {errors.message && (
                    <p className="text-sm text-destructive mt-1">{errors.message.message}</p>
                  )}
                </div>
                
                <Button type="submit" disabled={isSubmitting} className="w-full" data-testid="button-submit">
                  <Send className="mr-2 h-4 w-4" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
