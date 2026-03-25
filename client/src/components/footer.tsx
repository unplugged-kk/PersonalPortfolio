import { Linkedin, Github, Mail } from "lucide-react";
import { siteContent } from "@/data/siteContent";

const Footer = () => {
  const { profile, contact } = siteContent;

  return (
    <footer className="bg-gray-900 text-white py-12 dark:bg-black/90">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-2">{profile.footerName}</h3>
            <p className="text-gray-400">{profile.footerTagline}</p>
          </div>

          <div className="flex items-center justify-center space-x-6 mb-8">
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white text-xl transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white text-xl transition-colors"
              aria-label="GitHub"
            >
              <Github />
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="text-gray-400 hover:text-white text-xl transition-colors"
              aria-label="Email"
            >
              <Mail />
            </a>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} {profile.footerName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
