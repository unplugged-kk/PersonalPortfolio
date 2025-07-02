import { Linkedin, Github, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-2">Kishore Kumar Behera</h3>
            <p className="text-gray-400">Senior Platform Engineer • DevOps Specialist</p>
          </div>
          
          <div className="flex items-center justify-center space-x-6 mb-8">
            <a
              href="https://linkedin.com/in/kishorekumarbehera"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white text-xl transition-colors"
            >
              <Linkedin />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white text-xl transition-colors"
            >
              <Github />
            </a>
            <a
              href="mailto:kishore.kumar.behera@protonmail.com"
              className="text-gray-400 hover:text-white text-xl transition-colors"
            >
              <Mail />
            </a>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 text-sm">
              © 2024 Kishore Kumar Behera. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
