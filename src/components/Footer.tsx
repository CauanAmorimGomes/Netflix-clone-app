import { FaGithub, FaLinkedin, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black/50 backdrop-blur-sm border-t border-gray-800 px-4 md:px-8 lg:px-12 py-12 mt-16">
      <div className="max-w-7xl mx-auto">
        {/* Social Icons */}
        <div className="flex space-x-6 mb-8">
          <a href="#" className="text-gray-400 hover:text-red-500 transition-colors transform hover:scale-110">
            <FaGithub className="text-2xl" />
          </a>
          <a href="#" className="text-gray-400 hover:text-red-500 transition-colors transform hover:scale-110">
            <FaLinkedin className="text-2xl" />
          </a>
          <a href="#" className="text-gray-400 hover:text-red-500 transition-colors transform hover:scale-110">
            <FaTwitter className="text-2xl" />
          </a>
          <a href="#" className="text-gray-400 hover:text-red-500 transition-colors transform hover:scale-110">
            <FaYoutube className="text-2xl" />
          </a>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm text-gray-400 mb-8">
          <div className="space-y-3">
            <a href="#" className="block hover:text-white transition-colors">Áudio e Legendas</a>
            <a href="#" className="block hover:text-white transition-colors">Central de Ajuda</a>
            <a href="#" className="block hover:text-white transition-colors">Cartão Presente</a>
            <a href="#" className="block hover:text-white transition-colors">Imprensa</a>
          </div>
          <div className="space-y-3">
            <a href="#" className="block hover:text-white transition-colors">Relações com Investidores</a>
            <a href="#" className="block hover:text-white transition-colors">Carreiras</a>
            <a href="#" className="block hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="block hover:text-white transition-colors">Privacidade</a>
          </div>
          <div className="space-y-3">
            <a href="#" className="block hover:text-white transition-colors">Avisos Legais</a>
            <a href="#" className="block hover:text-white transition-colors">Preferências de Cookies</a>
            <a href="#" className="block hover:text-white transition-colors">Informações Corporativas</a>
            <a href="#" className="block hover:text-white transition-colors">Entre em Contato</a>
          </div>
          <div className="space-y-3">
            <a href="#" className="block hover:text-white transition-colors">Teste de Velocidade</a>
            <a href="#" className="block hover:text-white transition-colors">Garantia Legal</a>
            <a href="#" className="block hover:text-white transition-colors">Conta</a>
            <a href="#" className="block hover:text-white transition-colors">Resgatar Cartão Presente</a>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-800">
          <p className="text-xs text-gray-500 text-center">
            © 2024 ActionFlix. Este é um projeto de portfólio criado com React, TypeScript e TMDB API.
            <br />
            Desenvolvido para demonstrar habilidades em desenvolvimento web moderno.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
