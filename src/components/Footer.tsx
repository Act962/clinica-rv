import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Heart,
  MessageCircle,
} from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { name: "Início", href: "#home" },
    { name: "Sobre Nós", href: "#about" },
    { name: "Serviços", href: "#services" },
    { name: "Resultados", href: "#results" },
    { name: "Contato", href: "#contact" },
  ];

  const services = [
    "Harmonização Facial",
    "Harmonização Íntima Feminina",
    "Harmonização Íntima Masculina",
    "Harmonização Glútea",
    "SPA",
    "Coworking",
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <img
                src={logo}
                alt="Clínica RV"
                className="h-12 w-12 object-contain rounded-lg"
              />
              <div>
                <h3 className="text-2xl font-playfair font-bold">Clínica RV</h3>
                <p className="text-primary-foreground/80 text-sm">
                  Estética Avançada
                </p>
              </div>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed mb-6">
              Transformando vidas através da beleza e autoestima há mais de 15
              anos. Tecnologia avançada e atendimento humanizado.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/clinicarv"
                className="p-2 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-playfair font-semibold mb-6">
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-playfair font-semibold mb-6">
              Nossos Serviços
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-primary-foreground/80">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-playfair font-semibold mb-6">
              Contato
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-1 text-primary-foreground/60" />
                <div>
                  <p className="text-primary-foreground/80">
                    Av. Paulista, 1000
                    <br />
                    São Paulo, SP - 01310-100
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-foreground/60" />
                <a
                  href="tel:+5511999999999"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  (11) 9999-9999
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-foreground/60" />
                <a
                  href="mailto:contato@clinicarv.com.br"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  contato@clinicarv.com.br
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="mt-6">
              <h5 className="font-semibold mb-3">Horário de Funcionamento</h5>
              <div className="text-sm text-primary-foreground/80 space-y-1">
                <p>Seg - Sex: 08:00 - 18:00</p>
                <p>Sábado: 08:00 - 16:00</p>
                <p>Domingo: Fechado</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-primary-foreground/60 text-sm">
              © 2024 Clínica RV. Todos os direitos reservados.
            </div>
            <div className="flex items-center space-x-2 text-primary-foreground/60 text-sm">
              <span>Desenvolvido com</span>
              <Heart className="h-4 w-4 text-red-400 fill-current" />
              <span>para sua beleza</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
