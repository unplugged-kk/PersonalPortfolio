import { Linkedin, Mail, PenLine } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { FadeIn, SectionHeading, TerminalPanel } from "@/components/terminal-ui";

const BlogSection = () => {
  const { blogMeta, contact } = siteContent;

  return (
    <section id="writing" className="py-20 md:py-28">
      <div className="term-container">
        <FadeIn>
          <SectionHeading
            index="06"
            title="writing"
            subtitle={blogMeta.intro}
            command="ls -la ./posts"
          />
        </FadeIn>

        <FadeIn delay={0.05}>
          <TerminalPanel className="max-w-2xl">
            <div className="flex items-start gap-4">
              <PenLine className="h-6 w-6 text-accent shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-1">{blogMeta.cardTitle}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Long-form posts on platform strategy, incidents, and leadership are
                  in progress. In the meantime, you can follow shorter updates on
                  LinkedIn or reach out directly.
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="term-btn term-focus"
                  >
                    <Linkedin className="h-3.5 w-3.5" /> linkedin
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="term-btn term-focus"
                  >
                    <Mail className="h-3.5 w-3.5" /> email
                  </a>
                </div>
              </div>
            </div>
          </TerminalPanel>
        </FadeIn>
      </div>
    </section>
  );
};

export default BlogSection;
